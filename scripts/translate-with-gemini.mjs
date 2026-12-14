#!/usr/bin/env node
/**
 * Translate app copy (messages/apps/{slug}/en.json) with the Gemini API.
 *
 *   npm run translate:gemini -- --list                 what is missing
 *   npm run translate:gemini -- eventtick              one app, all 11 locales
 *   npm run translate:gemini -- eventtick --locales de,he
 *   npm run translate:gemini -- --all                  all published English-only apps
 *
 * Needs GEMINI_API_KEY in .env.local (gitignored). Optional: GEMINI_MODEL.
 * Only missing strings are sent, so a rerun continues where it stopped.
 * A locale file is written only when every string passed the checks.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APPS = join(ROOT, 'messages/apps');
const APP_LOCALES = join(ROOT, 'lib/appLocales.ts');
if (existsSync(join(ROOT, '.env.local'))) process.loadEnvFile(join(ROOT, '.env.local'));

/** Comma-separated; a retry after an overload goes to the next one. */
const MODELS = (process.env.GEMINI_MODEL ?? 'gemini-3.1-flash-lite,gemini-3.5-flash-lite').split(',');
const BASE = process.env.GEMINI_BASE_URL ?? 'https://generativelanguage.googleapis.com/v1beta';
/** Strings that passed the checks, kept between runs: an unfinished locale is not paid for twice. */
const CACHE = join(tmpdir(), 'zuki-translate-gemini');
const BATCH = 60;
const PARALLEL = 4;
const TRIES = 3;
const UNPUBLISHED = new Set(['roamguard', 'triggerlab']);
const LANGS = {
  ar: 'Arabic (Modern Standard)',
  de: 'German (formal Sie)',
  es: 'Spanish (formal usted)',
  fr: 'French (formal vous)',
  he: 'Hebrew (address the reader in the plural, אתם/שלכם; no slash forms; Privacy Policy = מדיניות פרטיות)',
  it: 'Italian (informal tu; impersonal in legal text)',
  ja: 'Japanese (polite desu/masu)',
  ko: 'Korean (polite)',
  pt: 'Brazilian Portuguese (você)',
  ru: 'Russian (formal вы)',
  zh: 'Simplified Chinese',
};

/** Not translated. Outside arrays they are left out and inherit from en.json. */
const SKIP_KEY = /(^|\.)(id|image|category|icon|email|\w*Email|address|phone|versionValue|\w*Url|url|href)$/;
/** Must appear unchanged in the translation. */
const KEEP =
  /https?:\/\/[^\s"<>()\u0080-￿]+|\w[\w.+-]*@[\w-]+\.[\w.]*\w|(?<![\w.])com\.\w+(?:\.\w+)+|\b[a-z]+(?:_[a-z0-9]+)+\b|\{\w+\}|<\/?\w+>|\+972[\d-]+/g;
const tokens = (text) => (text.match(KEEP) ?? []).map((x) => x.replace(/[.,:;!?]+$/, '')).sort();

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const write = (file, data) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);

function leaves(value, path = [], out = []) {
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) leaves(value[key], [...path, key], out);
  } else out.push({ path, key: path.join('.'), value });
  return out;
}
const getAt = (obj, path) => path.reduce((cur, key) => cur?.[key], obj);
function setAt(obj, path, value) {
  path.slice(0, -1).reduce((cur, key) => cur[key], obj)[path.at(-1)] = value;
}
const translatable = ({ key, value }) =>
  typeof value === 'string' && !SKIP_KEY.test(key) && /\p{L}{2}/u.test(value.replace(KEEP, ''));

/** Models sometimes slip a letter of another alphabet into a word, e.g. Arabic inside Hebrew. */
const ALPHABET = { ar: 'Arabic', he: 'Hebrew', ja: 'Hiragana}\\p{Script=Katakana}\\p{Script=Han', ko: 'Hangul', ru: 'Cyrillic', zh: 'Han' };
function strayLetter(source, text, locale) {
  const own = ALPHABET[locale] ? `\\p{Script=${ALPHABET[locale]}}` : '';
  const stray = text.match(new RegExp(`(?![\\p{Script=Latin}\\p{Script=Common}${own}])\\p{L}`, 'gu')) ?? [];
  return stray.some((letter) => !source.includes(letter));
}

/** A list whose length differs from English is out of step, so the whole list is redone. */
const staleList = (en, current, path) =>
  path.some((_, i) => {
    const source = getAt(en, path.slice(0, i));
    return Array.isArray(source) && getAt(current, path.slice(0, i))?.length !== source.length;
  });

function missing(en, current, locale) {
  return leaves(en).filter((leaf) => {
    if (!translatable(leaf)) return false;
    if (staleList(en, current, leaf.path)) return true;
    const have = getAt(current, leaf.path);
    return typeof have !== 'string' || have.trim() === '' || strayLetter(leaf.value, have, locale);
  });
}

/** Copy of en.json without inherited leaves. Arrays stay whole: an overlay replaces the array. */
function skeleton(node, path = '', inArray = false) {
  if (Array.isArray(node)) return node.map((v, i) => skeleton(v, `${path}.${i}`, true));
  if (!node || typeof node !== 'object') return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    const p = path ? `${path}.${key}` : key;
    if (!inArray && typeof value !== 'object' && SKIP_KEY.test(p)) continue;
    const child = skeleton(value, p, inArray);
    if (child && typeof child === 'object' && Object.keys(child).length === 0) continue;
    out[key] = child;
  }
  return out;
}

/** Existing locale copy wins and keeps its key order; gaps come from the skeleton. */
function merge(base, current) {
  if (current === undefined || current === null) return base;
  if (Array.isArray(base)) {
    return Array.isArray(current) && current.length === base.length
      ? base.map((v, i) => merge(v, current[i]))
      : base;
  }
  if (base && typeof base === 'object') {
    const out = {};
    for (const key of Object.keys(current)) out[key] = merge(base[key], current[key]);
    for (const key of Object.keys(base)) if (!(key in out)) out[key] = base[key];
    return out;
  }
  return current;
}

function problem(source, text, key, locale) {
  if (typeof text !== 'string' || !text.trim()) return 'empty';
  if (tokens(source).join('|') !== tokens(text).join('|')) return 'a link, email, ID or placeholder changed';
  if (strayLetter(source, text, locale)) return 'letters of another alphabet';
  if (!key.endsWith('copyright') && source.split(/\s+/).length >= 8 && source.trim() === text.trim()) return 'left in English';
  return null;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ask(prompt) {
  for (let attempt = 1; ; attempt++) {
    const model = MODELS[(attempt - 1) % MODELS.length];
    const res = await fetch(`${BASE}/models/${model}:generateContent`, {
      signal: AbortSignal.timeout(180_000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }).catch((err) => ({ ok: false, status: 599, text: async () => String(err.cause ?? err) }));
    if (res.ok) {
      const body = await res.json().catch(() => ({}));
      const text = (body.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('');
      try {
        return JSON.parse(text);
      } catch {
        return {}; // counted as missing and asked again
      }
    }
    const detail = (await res.text()).slice(0, 300);
    if ((res.status === 429 || res.status >= 500) && attempt < 9) {
      const wait = attempt < MODELS.length ? 2 : Math.min(15 * (attempt - 1), 60);
      console.log(`  ${model} ${res.status}, waiting ${wait}s`);
      await sleep(wait * 1000);
      continue;
    }
    throw new Error(`Gemini ${res.status}: ${detail}`);
  }
}

function buildPrompt(slug, locale, batch) {
  return `Translate website copy for the mobile app "${slug}" from English to ${LANGS[locale]}.
Rules:
- Return only a JSON object with the same keys and the translated strings as values.
- Keep unchanged, in Latin letters: app and brand names, Premium, App Store, Google Play, URLs, emails, package and product IDs, {placeholders}, HTML tags, numbers and version numbers.
- Do not add, remove or soften facts. Legal text must keep its exact meaning. Premium and Pro are not subscriptions unless the English says so.
- Write natural, plain copy a native speaker would use, not word for word. Keep titles short.
- "Live" countdowns, meters or alerts mean real time, not a broadcast.
- The key shows where the text appears (hero, faq, privacy, terms ...).

${JSON.stringify(Object.fromEntries(batch.map((leaf) => [leaf.key, leaf.value])), null, 1)}`;
}

async function translate(slug, locale) {
  const en = read(join(APPS, slug, 'en.json'));
  const file = join(APPS, slug, `${locale}.json`);
  const current = existsSync(file) ? read(file) : {};
  const todo = missing(en, current, locale);
  if (todo.length === 0) return console.log(`${slug}/${locale}: complete`), true;

  mkdirSync(CACHE, { recursive: true });
  const cacheFile = join(CACHE, `${slug}.${locale}.json`);
  const cache = existsSync(cacheFile) ? read(cacheFile) : {};
  const done = new Map();
  for (const leaf of todo) {
    const hit = cache[leaf.key];
    if (hit?.source === leaf.value && !problem(leaf.value, hit.text, leaf.key, locale)) done.set(leaf.key, hit.text);
  }
  let queue = todo.filter((leaf) => !done.has(leaf.key));
  let why = new Map();
  for (let round = 1; round <= TRIES && queue.length; round++) {
    why = new Map();
    for (let i = 0; i < queue.length; i += BATCH) {
      const batch = queue.slice(i, i + BATCH);
      const answer = await ask(buildPrompt(slug, locale, batch));
      for (const leaf of batch) {
        const bad = problem(leaf.value, answer?.[leaf.key], leaf.key, locale);
        if (bad) why.set(leaf.key, bad);
        else {
          done.set(leaf.key, answer[leaf.key].trim());
          cache[leaf.key] = { source: leaf.value, text: done.get(leaf.key) };
        }
      }
      write(cacheFile, cache);
    }
    queue = queue.filter((leaf) => !done.has(leaf.key));
  }
  if (queue.length) {
    console.error(`${slug}/${locale}: NOT written, ${queue.length} of ${todo.length} strings failed`);
    for (const leaf of queue.slice(0, 5)) console.error(`  ${leaf.key}: ${why.get(leaf.key)}`);
    return false;
  }

  const out = merge(skeleton(en), current);
  for (const leaf of todo) setAt(out, leaf.path, done.get(leaf.key));
  write(file, out);
  console.log(`${slug}/${locale}: wrote ${done.size} strings`);
  return true;
}

/** Keep lib/appLocales.ts in step: list the finished locales, or drop the app when all are done. */
function syncAppLocales(slug) {
  const src = readFileSync(APP_LOCALES, 'utf8');
  const line = new RegExp(`^  '/${slug}': \\[[^\\]]*\\],\\n`, 'm');
  if (!line.test(src)) return;
  const have = readdirSync(join(APPS, slug)).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();
  const complete = Object.keys(LANGS).every((l) => have.includes(l));
  const next = complete ? '' : `  '/${slug}': [${have.map((l) => `'${l}'`).join(', ')}],\n`;
  writeFileSync(APP_LOCALES, src.replace(line, next));
}

const argv = process.argv.slice(2);
const at = argv.indexOf('--locales');
const locales = at >= 0 ? (argv[at + 1] ?? '').split(',') : Object.keys(LANGS);
const names = argv.filter((arg, i) => !arg.startsWith('--') && (at < 0 || i !== at + 1));
const every = readdirSync(APPS).filter((slug) => existsSync(join(APPS, slug, 'en.json')));
const unknown = [...names.filter((n) => !every.includes(n)), ...locales.filter((l) => !LANGS[l])];
if (unknown.length) {
  console.error(`Unknown app or locale: ${unknown.join(', ')}`);
  process.exit(1);
}

if (argv.includes('--list')) {
  for (const slug of every) {
    const en = read(join(APPS, slug, 'en.json'));
    const gaps = locales.map((l) => {
      const file = join(APPS, slug, `${l}.json`);
      return [l, missing(en, existsSync(file) ? read(file) : {}, l).length];
    });
    const open = gaps.filter(([, n]) => n > 0);
    if (open.length) console.log(`${slug}: ${open.map(([l, n]) => `${l} ${n}`).join(', ')}`);
  }
  process.exit(0);
}

const slugs = argv.includes('--all')
  ? every.filter((slug) => !UNPUBLISHED.has(slug) && readFileSync(APP_LOCALES, 'utf8').includes(`'/${slug}': [`))
  : names;
if (slugs.length === 0) {
  console.error('Name an app, or use --all or --list.');
  process.exit(1);
}
if (!process.env.GEMINI_API_KEY) {
  console.error('Missing GEMINI_API_KEY. Add it to .env.local.');
  process.exit(1);
}

let failed = 0;
for (const slug of slugs) {
  const run = async (locale) => {
    const ok = await translate(slug, locale).catch((err) => {
      console.error(`${slug}/${locale}: NOT written, ${err.message}`);
      if (/Gemini (400|401|403|404)/.test(err.message)) process.exit(1); // key or model problem
      return false;
    });
    if (!ok) failed++;
  };
  for (let i = 0; i < locales.length; i += PARALLEL) {
    await Promise.all(locales.slice(i, i + PARALLEL).map(run));
  }
  syncAppLocales(slug);
}
console.log(failed ? `Done, ${failed} locale(s) failed. Run the same command again.` : 'Done. Next: npm run ci:check');
process.exit(failed ? 1 : 0);
