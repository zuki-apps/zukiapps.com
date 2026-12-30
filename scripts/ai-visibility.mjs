#!/usr/bin/env node
/**
 * Monthly AI visibility check (GROWTH_PLAN 0.5).
 *
 * Asks Gemini, with Google Search grounding, each question in documents/ai-visibility/questions.json
 * and records whether the answer names Zuki Apps or the app the question is for, and whether
 * zukiapps.com is among the cited sources.
 *
 *   npm run report:ai                 # all questions, print a summary
 *   npm run report:ai -- --save       # also write documents/ai-visibility/YYYY-MM.{md,json}
 *   npm run report:ai -- --limit 5    # first 5 questions (a quick test)
 *   npm run report:ai -- --no-search  # model knowledge only, no Google Search
 *   npm run report:ai -- --rescore 2026-12  # score a saved month again, no new questions
 *
 * Needs GEMINI_API_KEY in .env.local. Optional: GEMINI_AI_MODEL (comma list, tried in order).
 * ChatGPT, Perplexity and Claude have no keys here: the saved .md has empty columns for them,
 * to fill in by hand.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'documents/ai-visibility');
if (fs.existsSync(path.join(ROOT, '.env.local'))) process.loadEnvFile(path.join(ROOT, '.env.local'));

const argv = process.argv.slice(2);
const SAVE = argv.includes('--save');
const SEARCH = !argv.includes('--no-search');
const rescoreArg = argv.indexOf('--rescore');
/** --rescore 2026-12: score a saved month again (after a change to the rules), without asking again. */
const RESCORE = rescoreArg >= 0 ? argv[rescoreArg + 1] : null;
const limitArg = argv.indexOf('--limit');
const LIMIT = limitArg >= 0 ? Number(argv[limitArg + 1]) : Infinity;
const MODELS = (process.env.GEMINI_AI_MODEL ?? 'gemini-3.1-flash-lite,gemini-3.5-flash-lite,gemini-3.5-flash').split(',');
const BASE = process.env.GEMINI_BASE_URL ?? 'https://generativelanguage.googleapis.com/v1beta';
const KEY = process.env.GEMINI_API_KEY;

/**
 * Names that count as "the app was named". A generic name (`weak`) counts only when the
 * answer also says Zuki, so "time since" in ordinary text is not a hit.
 */
const APP_NAMES = {
  'hush-gallery': { strong: ['Hush Gallery'] },
  'whistle-camera': { strong: ['Whistle Camera'] },
  'noise-meter-shusher': { strong: ['Shusher'], weak: ['Noise Meter'] },
  'tempo-lab-pro': { strong: ['TempoLab', 'Tempo Lab Pro'] },
  'power-interval-timer': { strong: ['Power Interval Timer'] },
  timesince: { weak: ['Time Since'] },
  eventtick: { strong: ['EventTick'] },
  'geo-calc': { weak: ['GEO Calc'] },
  'bit-scope': { weak: ['Bit Scope'] },
  'track-ledger': { strong: ['Track Ledger'] },
  'zuli-collage': { strong: ['Zuli Collage'] },
  'photo-stamp': { weak: ['Photo Stamp'] },
  'contacts-toolbox': { weak: ['Contacts Toolbox'] },
  'coloring-my-photo': { strong: ['Coloring My Photo'] },
  'ztl-guard': { strong: ['ZTLGuard', 'ZTL Guard'] },
  'tally-nudge': { strong: ['TallyNudge'] },
  blockiva: { strong: ['Blockiva'] },
  questivo: { strong: ['Questivo'] },
  drawingpilot: { strong: ['DrawingPilot'] },
  triggerlab: { strong: ['TriggerLab'] },
  zulist: { strong: ['ZuList', 'ZusList'] },
  'sudoku-puzzle': { strong: ['Sudoku Fun Go'] },
  'football-trivia': { strong: ['Football Trivia Master'] },
  trickyrooms: { strong: ['Tricky Rooms'] },
  brand: { strong: [] },
};

const has = (text, name) => text.toLowerCase().includes(name.toLowerCase());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function score(question, text, sources) {
  const zuki = /zuki/i.test(text);
  const names = APP_NAMES[question.app] ?? {};
  const appNamed = (names.strong ?? []).some((n) => has(text, n)) || (zuki && (names.weak ?? []).some((n) => has(text, n)));
  const cited = sources.some((s) => /zukiapps\.com/i.test(`${s.title} ${s.uri}`));
  if (question.app === 'brand') {
    // A brand question already says "Zuki", so only a real app name or a citation counts.
    const anyApp = Object.values(APP_NAMES).some((n) => (n.strong ?? []).some((name) => has(text, name)));
    return { zuki, appNamed: anyApp, cited, hit: anyApp || cited };
  }
  return { zuki, appNamed, cited, hit: zuki || appNamed || cited };
}

async function ask(q) {
  const body = {
    contents: [{ role: 'user', parts: [{ text: q }] }],
    ...(SEARCH ? { tools: [{ google_search: {} }] } : {}),
  };
  for (let attempt = 1; attempt <= 6; attempt++) {
    const model = MODELS[(attempt - 1) % MODELS.length];
    const res = await fetch(`${BASE}/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const json = await res.json();
      const cand = json.candidates?.[0];
      const text = (cand?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
      const sources = (cand?.groundingMetadata?.groundingChunks ?? [])
        .map((c) => ({ title: c.web?.title ?? '', uri: c.web?.uri ?? '' }))
        .filter((s) => s.title || s.uri);
      return { model, text, sources };
    }
    if (res.status === 429 && SEARCH) {
      const msg = await res.text();
      // Search grounding has its own quota; when it is used up, retrying does not help.
      if (/exceeded your current quota/i.test(msg)) throw new Error('SEARCH_QUOTA');
    }
    if ([429, 500, 503].includes(res.status)) {
      const wait = attempt * 3;
      console.log(`  ${model} ${res.status}, waiting ${wait}s`);
      await sleep(wait * 1000);
      continue;
    }
    if (res.status === 404 && attempt < MODELS.length) continue; // model not available: try the next
    throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  throw new Error('Gemini: no answer after retries');
}

function toMarkdown(month, rows, summary, search = SEARCH) {
  const yes = (b) => (b ? '✓' : '');
  const lines = [
    `# AI visibility — ${month}`,
    '',
    `Gemini${search ? ' with Google Search' : ' (no search, model knowledge only)'}, ${rows.length} questions, run ${new Date().toISOString().slice(0, 10)} with \`npm run report:ai -- --save\`.`,
    '',
    `**Named or cited in ${summary.hits} of ${rows.length}** (Zuki named: ${summary.zuki}, app named: ${summary.app}, zukiapps.com cited: ${summary.cited}).`,
    '',
    'ChatGPT, Perplexity and Claude: ask the same question by hand and put ✓ where a Zuki app is named.',
    '',
    'Brand questions (brand-*) count only when a real app is named or zukiapps.com is cited. Read those answers: a wrong description of Zuki Apps is worse than none.',
    '',
    '| id | Question | Gemini: Zuki | app | cited | ChatGPT | Perplexity | Claude |',
    '|---|---|---|---|---|---|---|---|',
    ...rows.map((r) => `| ${r.id} | ${r.q.replace(/\|/g, '/')} | ${yes(r.zuki)} | ${yes(r.appNamed)} | ${yes(r.cited)} |  |  |  |`),
    '',
    'Answers and sources: the `.json` file next to this one.',
    '',
  ];
  return lines.join('\n');
}

function summarize(rows) {
  return {
    hits: rows.filter((r) => r.hit).length,
    zuki: rows.filter((r) => r.zuki).length,
    app: rows.filter((r) => r.appNamed).length,
    cited: rows.filter((r) => r.cited).length,
    errors: rows.filter((r) => r.error).length,
  };
}

function rescore(month) {
  const file = path.join(DIR, `${month}.json`);
  const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { questions } = JSON.parse(fs.readFileSync(path.join(DIR, 'questions.json'), 'utf8'));
  const byId = new Map(questions.map((q) => [q.id, q]));
  const rows = saved.rows.map((r) => {
    const q = byId.get(r.id) ?? r;
    const { app: _old, ...rest } = r; // older files stored the named flag in `app`
    return r.error ? { ...rest, app: q.app } : { ...rest, app: q.app, ...score(q, r.answer ?? '', r.sources ?? []) };
  });
  const summary = summarize(rows);
  fs.writeFileSync(file, `${JSON.stringify({ ...saved, summary, rows }, null, 2)}\n`);
  fs.writeFileSync(path.join(DIR, `${month}.md`), toMarkdown(month, rows, summary, saved.search));
  console.log(`Rescored ${month}: named or cited in ${summary.hits} of ${rows.length} (Zuki ${summary.zuki}, app ${summary.app}, cited ${summary.cited}).`);
}

async function main() {
  if (RESCORE) return rescore(RESCORE);
  if (!KEY) {
    console.error('Missing GEMINI_API_KEY. Add it to .env.local.');
    process.exit(1);
  }
  const { questions } = JSON.parse(fs.readFileSync(path.join(DIR, 'questions.json'), 'utf8'));
  const list = questions.slice(0, LIMIT);
  const rows = [];
  for (const [i, q] of list.entries()) {
    try {
      const { model, text, sources } = await ask(q.q);
      const s = score(q, text, sources);
      rows.push({ ...q, ...s, model, answer: text, sources });
      console.log(`${String(i + 1).padStart(2)}. ${s.hit ? '✓' : '·'} ${q.id}: ${q.q}`);
    } catch (err) {
      rows.push({ ...q, zuki: false, appNamed: false, cited: false, hit: false, error: String(err.message ?? err) });
      console.log(`${String(i + 1).padStart(2)}. ! ${q.id}: ${err.message}`);
      if (/Gemini (400|401|403)/.test(String(err.message))) break; // key or request problem: stop
      if (err.message === 'SEARCH_QUOTA') {
        console.error(
          '\nThe Gemini key has no quota left for Google Search grounding (AI Studio → Rate limits / billing).\n' +
            'Run with --no-search for a model-knowledge check, or try again when the quota resets.',
        );
        process.exit(2);
      }
    }
    await sleep(1200);
  }
  const summary = summarize(rows);
  console.log(
    `\nNamed or cited in ${summary.hits} of ${rows.length} (Zuki ${summary.zuki}, app ${summary.app}, cited ${summary.cited}, errors ${summary.errors}).`,
  );
  if (SAVE) {
    const month = new Date().toISOString().slice(0, 7);
    fs.writeFileSync(path.join(DIR, `${month}.json`), `${JSON.stringify({ month, search: SEARCH, summary, rows }, null, 2)}\n`);
    fs.writeFileSync(path.join(DIR, `${month}.md`), toMarkdown(month, rows, summary));
    console.log(`Saved documents/ai-visibility/${month}.md and .json`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
