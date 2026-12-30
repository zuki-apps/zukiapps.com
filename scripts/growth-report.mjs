#!/usr/bin/env node
/**
 * Weekly growth report: Search Console, GA4, Cloudflare and App Store ratings in one place.
 *
 *   npm run report:growth            print the report
 *   npm run report:growth -- --save  also write documents/growth-reports/YYYY-MM-DD.{md,json}
 *
 * Needs: `gcloud auth application-default login` (read-only GSC + GA4 scopes) and
 * CF_TOKEN in .env.local (Cloudflare zone analytics, read-only). A source that fails
 * is reported as skipped; the rest of the report still prints.
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GSC_SITE = 'sc-domain:zukiapps.com';
const GA_PROPERTY = '513374128';
const CF_ZONE = 'f38a7a167cccd0f7b2585280b84c89c9';
const HUSH_GALLERY_IOS_ID = '6756169045'; // used only to find the developer id
const REPORT_DIR = path.join(ROOT, 'documents', 'growth-reports');
const SAVE = process.argv.includes('--save');

// Queries that name us or an app. Everything else counts as a generic ("non-brand") search.
const BRAND = [
  'zuki', 'zulist', 'zuslist', 'toldya', 'shushometer', 'shushmeter', 'shusher', 'hushgallery', 'whistlecamera',
  'tempolab', 'bitscope', 'trickyrooms', 'questivo', 'tallynudge', 'eventtick', 'ztlguard',
  'trackledger', 'drawingpilot', 'triggerlab', 'paratrooperblitz', 'zulicollage', 'collagio', 'geocalc',
  'contactstoolbox', 'timesince', 'dreambit', 'navigup',
];
const isBrand = (q) => {
  const n = q.toLowerCase().replace(/[\s\-_.']/g, '');
  return BRAND.some((b) => n.includes(b));
};

// ---------- helpers ----------
function loadEnv() {
  const file = path.join(ROOT, '.env.local');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*["']?([^"'\n]*?)["']?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const day = (offset) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};
const num = (v) => Number(v || 0);
const fmt = (v) => (Number.isInteger(v) ? v.toLocaleString('en-US') : v.toFixed(1));
const delta = (now, prev) => {
  if (prev === 0) return now === 0 ? '–' : 'new';
  const p = ((now - prev) / prev) * 100;
  return `${p >= 0 ? '+' : ''}${p.toFixed(0)}%`;
};
const row = (cells) => `| ${cells.join(' | ')} |`;
const table = (head, rows) =>
  [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');

async function post(url, body, headers) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${json.error?.message || JSON.stringify(json).slice(0, 200)}`);
  return json;
}
function googleToken() {
  return execSync('gcloud auth application-default print-access-token', {
    stdio: ['ignore', 'pipe', 'ignore'],
  })
    .toString()
    .trim();
}

// ---------- sources ----------
async function searchConsole(token) {
  // Search Console data lags ~2–3 days: compare the last 7 complete days with the 7 before.
  const cur = { start: day(-9), end: day(-3) };
  const prev = { start: day(-16), end: day(-10) };
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`;
  const q = (range, dimensions, rowLimit = 25000) =>
    post(url, { startDate: range.start, endDate: range.end, dimensions, rowLimit }, { Authorization: `Bearer ${token}` }).then(
      (r) => r.rows || [],
    );
  const [totC, totP, qC, qP, pages] = await Promise.all([
    q(cur, []),
    q(prev, []),
    q(cur, ['query']),
    q(prev, ['query']),
    q(cur, ['page'], 10),
  ]);
  const sum = (rows, key) => rows.reduce((s, r) => s + num(r[key]), 0);
  const nonBrand = (rows) => rows.filter((r) => !isBrand(r.keys[0]));
  const t = (rows) => rows[0] || { clicks: 0, impressions: 0, position: 0 };
  return {
    cur,
    prev,
    clicks: [t(totC).clicks, t(totP).clicks],
    impressions: [t(totC).impressions, t(totP).impressions],
    position: [t(totC).position, t(totP).position],
    nonBrandClicks: [sum(nonBrand(qC), 'clicks'), sum(nonBrand(qP), 'clicks')],
    nonBrandImpressions: [sum(nonBrand(qC), 'impressions'), sum(nonBrand(qP), 'impressions')],
    topQueries: [...qC].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 10),
    topNonBrand: nonBrand(qC).sort((a, b) => b.impressions - a.impressions).slice(0, 10),
    topPages: pages,
  };
}

async function analytics(token) {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${GA_PROPERTY}:runReport`;
  const dateRanges = [
    { startDate: '7daysAgo', endDate: 'yesterday', name: 'cur' },
    { startDate: '14daysAgo', endDate: '8daysAgo', name: 'prev' },
  ];
  const run = (body) => post(url, { dateRanges, ...body }, { Authorization: `Bearer ${token}` }).then((r) => r.rows || []);
  // With two date ranges GA adds a "dateRange" dimension as the last key.
  const split = (rows) => {
    const out = {};
    for (const r of rows) {
      const keys = r.dimensionValues.map((d) => d.value);
      const range = keys.pop();
      const k = keys.join(' · ');
      out[k] ??= { cur: 0, prev: 0 };
      out[k][range] += num(r.metricValues[0].value);
    }
    return out;
  };
  const [channels, events, ai, landings] = await Promise.all([
    run({ dimensions: [{ name: 'sessionDefaultChannelGroup' }], metrics: [{ name: 'sessions' }] }),
    run({
      dimensions: [{ name: 'eventName' }, { name: 'linkDomain' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        filter: { fieldName: 'eventName', inListFilter: { values: ['click', 'store_click'] } },
      },
    }),
    run({
      dimensions: [{ name: 'sessionSource' }],
      metrics: [{ name: 'sessions' }],
      dimensionFilter: {
        filter: {
          fieldName: 'sessionSource',
          stringFilter: { matchType: 'PARTIAL_REGEXP', value: 'chatgpt|openai|perplexity|gemini|claude|copilot|bard', caseSensitive: false },
        },
      },
    }),
    run({
      dimensions: [{ name: 'landingPage' }],
      metrics: [{ name: 'sessions' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 20,
    }),
  ]);
  const ev = split(events);
  const store = { cur: 0, prev: 0 };
  const ours = { cur: 0, prev: 0 };
  for (const [k, v] of Object.entries(ev)) {
    const [name, domain = ''] = k.split(' · ');
    if (name === 'store_click') {
      ours.cur += v.cur;
      ours.prev += v.prev;
    } else if (/apps\.apple\.com|play\.google\.com|itunes\.apple\.com/.test(domain)) {
      store.cur += v.cur;
      store.prev += v.prev;
    }
  }
  const ch = split(channels);
  const funnel = await storeFunnel(url, token);
  const total = Object.values(ch).reduce((s, v) => ({ cur: s.cur + v.cur, prev: s.prev + v.prev }), { cur: 0, prev: 0 });
  return {
    channels: ch,
    total,
    storeOutbound: store,
    storeClick: ours,
    ai: split(ai),
    landings: Object.entries(split(landings))
      .sort((a, b) => b[1].cur - a[1].cur)
      .slice(0, 10),
    funnel,
  };
}

/** Plan 7.5: which landing pages and sources end in a store click (last 28 days, one range for volume). */
async function storeFunnel(url, token) {
  const dateRanges = [{ startDate: '28daysAgo', endDate: 'yesterday' }];
  const run = (body) => post(url, { dateRanges, ...body }, { Authorization: `Bearer ${token}` }).then((r) => r.rows || []);
  const clicksOnly = { filter: { fieldName: 'eventName', stringFilter: { value: 'store_click' } } };
  const by = async (dim) => {
    const [sessions, clicks] = await Promise.all([
      run({ dimensions: [{ name: dim }], metrics: [{ name: 'sessions' }], limit: 200 }),
      run({ dimensions: [{ name: dim }], metrics: [{ name: 'eventCount' }], dimensionFilter: clicksOnly, limit: 200 }),
    ]);
    const rows = new Map();
    for (const r of sessions) rows.set(r.dimensionValues[0].value, { sessions: num(r.metricValues[0].value), clicks: 0 });
    for (const r of clicks) {
      const k = r.dimensionValues[0].value;
      rows.set(k, { sessions: rows.get(k)?.sessions ?? 0, clicks: num(r.metricValues[0].value) });
    }
    return [...rows].sort((a, b) => b[1].sessions - a[1].sessions).slice(0, 15);
  };
  const [pages, sources] = await Promise.all([by('landingPage'), by('sessionSource')]);
  return { pages, sources };
}

async function cloudflare() {
  if (!process.env.CF_TOKEN) throw new Error('CF_TOKEN missing in .env.local');
  const query = `query($z:String!,$s:Date!,$e:Date!){viewer{zones(filter:{zoneTag:$z}){
    httpRequests1dGroups(limit:20,filter:{date_geq:$s,date_leq:$e},orderBy:[date_ASC]){
      dimensions{date} sum{requests pageViews responseStatusMap{edgeResponseStatus requests}} uniq{uniques}}}}}`;
  const r = await post(
    'https://api.cloudflare.com/client/v4/graphql',
    { query, variables: { z: CF_ZONE, s: day(-14), e: day(-1) } },
    { Authorization: `Bearer ${process.env.CF_TOKEN}` },
  );
  if (r.errors?.length) throw new Error(r.errors[0].message);
  const days = r.data.viewer.zones[0].httpRequests1dGroups;
  const half = (list) => {
    const s = { requests: 0, pageViews: 0, uniques: 0, notFound: 0, errors5xx: 0, days: list.length };
    for (const d of list) {
      s.requests += d.sum.requests;
      s.pageViews += d.sum.pageViews;
      s.uniques += d.uniq.uniques;
      for (const st of d.sum.responseStatusMap) {
        if (st.edgeResponseStatus === 404) s.notFound += st.requests;
        if (st.edgeResponseStatus >= 500) s.errors5xx += st.requests;
      }
    }
    return s;
  };
  return { cur: half(days.slice(-7)), prev: half(days.slice(0, Math.max(0, days.length - 7))) };
}

async function appStoreRatings() {
  const get = async (u) => {
    const res = await fetch(u, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`${res.status}`);
    return res.json();
  };
  const one = await get(`https://itunes.apple.com/lookup?id=${HUSH_GALLERY_IOS_ID}&country=us`);
  const artistId = one.results?.[0]?.artistId;
  if (!artistId) throw new Error('developer id not found');
  // Ratings are per storefront; US is the reference. Other countries can differ.
  const all = await get(`https://itunes.apple.com/lookup?id=${artistId}&entity=software&limit=200&country=us`);
  return all.results
    .filter((a) => a.wrapperType === 'software')
    .map((a) => ({ id: String(a.trackId), name: a.trackName, count: num(a.userRatingCount), avg: num(a.averageUserRating) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

// ---------- report ----------
function lastSnapshot() {
  if (!fs.existsSync(REPORT_DIR)) return null;
  const today = day(0);
  const files = fs
    .readdirSync(REPORT_DIR)
    .filter((f) => f.endsWith('.json') && !f.startsWith(today))
    .sort();
  return files.length ? JSON.parse(fs.readFileSync(path.join(REPORT_DIR, files.at(-1)), 'utf8')) : null;
}

async function main() {
  loadEnv();
  const skipped = [];
  let token = null;
  try {
    token = googleToken();
  } catch {
    skipped.push('Search Console and GA4: no Google token (run `gcloud auth application-default login`)');
  }
  const settle = async (label, fn) => {
    try {
      return await fn();
    } catch (e) {
      skipped.push(`${label}: ${e.message}`);
      return null;
    }
  };
  const [gsc, ga, cf, ratings] = await Promise.all([
    token ? settle('Search Console', () => searchConsole(token)) : null,
    token ? settle('GA4', () => analytics(token)) : null,
    settle('Cloudflare', cloudflare),
    settle('App Store ratings', appStoreRatings),
  ]);
  const prevSnap = lastSnapshot();
  const out = [];
  out.push(`# Growth report, ${day(0)}`, '');

  if (gsc) {
    out.push(`## Google Search (${gsc.cur.start} → ${gsc.cur.end}, vs the 7 days before)`, '');
    out.push(
      table(
        ['Metric', 'This week', 'Week before', 'Change'],
        [
          ['Clicks', fmt(gsc.clicks[0]), fmt(gsc.clicks[1]), delta(gsc.clicks[0], gsc.clicks[1])],
          ['Impressions', fmt(gsc.impressions[0]), fmt(gsc.impressions[1]), delta(gsc.impressions[0], gsc.impressions[1])],
          ['**Generic (non-brand) clicks**', fmt(gsc.nonBrandClicks[0]), fmt(gsc.nonBrandClicks[1]), delta(gsc.nonBrandClicks[0], gsc.nonBrandClicks[1])],
          ['Generic impressions', fmt(gsc.nonBrandImpressions[0]), fmt(gsc.nonBrandImpressions[1]), delta(gsc.nonBrandImpressions[0], gsc.nonBrandImpressions[1])],
          ['Average position', gsc.position[0].toFixed(1), gsc.position[1].toFixed(1), ''],
        ],
      ),
      '',
      'Search Console hides rare queries, so generic clicks are a lower bound.',
      '',
      '**Top generic searches (by impressions)**',
      '',
      table(
        ['Query', 'Clicks', 'Impr.', 'Pos.'],
        gsc.topNonBrand.map((r) => [r.keys[0], fmt(r.clicks), fmt(r.impressions), r.position.toFixed(1)]),
      ),
      '',
      '**Top pages (by clicks)**',
      '',
      table(
        ['Page', 'Clicks', 'Impr.', 'Pos.'],
        gsc.topPages.map((r) => [r.keys[0].replace('https://zukiapps.com', '') || '/', fmt(r.clicks), fmt(r.impressions), r.position.toFixed(1)]),
      ),
      '',
    );
  }

  if (ga) {
    out.push('## Visitors and store clicks (GA4, last 7 days vs the 7 before)', '');
    out.push(
      table(
        ['Metric', 'This week', 'Week before', 'Change'],
        [
          ['Sessions', fmt(ga.total.cur), fmt(ga.total.prev), delta(ga.total.cur, ga.total.prev)],
          ['**Store clicks** (outbound to App Store / Google Play)', fmt(ga.storeOutbound.cur), fmt(ga.storeOutbound.prev), delta(ga.storeOutbound.cur, ga.storeOutbound.prev)],
          ['`store_click` (our event, consented visitors)', fmt(ga.storeClick.cur), fmt(ga.storeClick.prev), delta(ga.storeClick.cur, ga.storeClick.prev)],
        ],
      ),
      '',
      '**Sessions by channel**',
      '',
      table(
        ['Channel', 'This week', 'Week before'],
        Object.entries(ga.channels)
          .sort((a, b) => b[1].cur - a[1].cur)
          .map(([k, v]) => [k, fmt(v.cur), fmt(v.prev)]),
      ),
      '',
      '**AI assistants (by source)**',
      '',
      Object.keys(ga.ai).length
        ? table(['Source', 'This week', 'Week before'], Object.entries(ga.ai).map(([k, v]) => [k, fmt(v.cur), fmt(v.prev)]))
        : 'None this fortnight.',
      '',
      '**Top landing pages**',
      '',
      table(['Page', 'This week', 'Week before'], ga.landings.map(([k, v]) => [k || '/', fmt(v.cur), fmt(v.prev)])),
      '',
      'GA counts only visitors who accept cookies. About 20% of sessions are Facebook link-preview bots (0% engaged).',
      '',
    );
    const rate = (v) => (v.sessions ? `${((v.clicks / v.sessions) * 100).toFixed(0)}%` : '–');
    const funnelTable = (label, rows) =>
      table([label, 'Sessions', 'store_click', 'Clicks per session'], rows.map(([k, v]) => [k || '/', fmt(v.sessions), fmt(v.clicks), rate(v)]));
    out.push(
      '## Store-click funnel (GA4, last 28 days)',
      '',
      'Landing page or source → `store_click`. A page with many sessions and few clicks collects visits without converting.',
      '',
      '**By landing page**',
      '',
      funnelTable('Landing page', ga.funnel.pages),
      '',
      '**By source**',
      '',
      funnelTable('Source', ga.funnel.sources),
      '',
    );
  }

  if (cf) {
    const c = cf.cur;
    const p = cf.prev;
    out.push('## Cloudflare (all traffic, bots included; last 7 days vs the 7 before)', '');
    out.push(
      table(
        ['Metric', 'This week', 'Week before', 'Change'],
        [
          ['Requests', fmt(c.requests), fmt(p.requests), delta(c.requests, p.requests)],
          ['Page views', fmt(c.pageViews), fmt(p.pageViews), delta(c.pageViews, p.pageViews)],
          ['Unique IPs a day (avg)', fmt(Math.round(c.uniques / (c.days || 1))), fmt(Math.round(p.uniques / (p.days || 1))), ''],
          ['404 share', `${((c.notFound / (c.requests || 1)) * 100).toFixed(0)}%`, `${((p.notFound / (p.requests || 1)) * 100).toFixed(0)}%`, ''],
          ['5xx errors', fmt(c.errors5xx), fmt(p.errors5xx), ''],
        ],
      ),
      '',
      'Real-visitor counts (Cloudflare Web Analytics) need an account-level "Account Analytics: Read" permission on CF_TOKEN; see the dashboard until then.',
      '',
    );
  }

  if (ratings) {
    const before = new Map((prevSnap?.ratings || []).map((r) => [r.id, r.count]));
    const total = ratings.reduce((s, r) => s + r.count, 0);
    const prevTotal = prevSnap?.ratings ? prevSnap.ratings.reduce((s, r) => s + r.count, 0) : null;
    out.push(`## App Store ratings (US storefront)`, '');
    out.push(
      `**${total} ratings across ${ratings.length} apps**${prevTotal !== null ? ` (last saved report ${prevSnap.date}: ${prevTotal})` : ''}.`,
      '',
      table(
        ['App', 'Ratings', 'Average', 'Since last report'],
        ratings
          .filter((r) => r.count > 0 || before.get(r.id))
          .map((r) => [r.name, fmt(r.count), r.count ? r.avg.toFixed(1) : '–', before.has(r.id) ? `${r.count - before.get(r.id) >= 0 ? '+' : ''}${r.count - before.get(r.id)}` : '']),
      ),
      '',
      'Google Play has no public ratings API; check Play Console.',
      '',
    );
  }

  if (skipped.length) {
    out.push('## Skipped', '', ...skipped.map((s) => `- ${s}`), '');
  }

  const md = out.join('\n');
  console.log(md);

  if (SAVE) {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
    const base = path.join(REPORT_DIR, day(0));
    fs.writeFileSync(`${base}.md`, md);
    fs.writeFileSync(
      `${base}.json`,
      JSON.stringify({ date: day(0), gsc: gsc && { clicks: gsc.clicks, nonBrandClicks: gsc.nonBrandClicks }, ga: ga && { sessions: ga.total, store: ga.storeOutbound }, ratings }, null, 2) + '\n',
    );
    console.error(`Saved ${path.relative(ROOT, base)}.md and .json`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
