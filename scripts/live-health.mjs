#!/usr/bin/env node
/**
 * Quick health check of the live site, run on a schedule by .github/workflows/live-health.yml.
 * Catches the fault seen on 2026-12-28: every URL with a query string answered 404 and pages were sent
 * with `x-robots-tag: noindex`, while plain URLs still looked fine.
 */
const base = (process.argv[2] || 'https://zukiapps.com').replace(/\/$/, '');

const pages = [
  '/',
  '/he',
  '/hush-gallery',
  '/football-trivia',
  '/?utm_source=health',
  '/hush-gallery?fbclid=health',
  '/he/zulist?gclid=health',
];
const files = ['/robots.txt', '/sitemap.xml', '/app-ads.txt', '/.well-known/assetlinks.json'];

async function check(path, isPage) {
  const res = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20000) });
  const body = await res.text();
  if (res.status !== 200) return `status ${res.status}`;
  if (!body.length) return 'empty body';
  if (!isPage) return null;
  const robotsMeta = body.match(/<meta name="robots" content="([^"]*)"/)?.[1] || '';
  const robotsHeader = res.headers.get('x-robots-tag') || '';
  if (/noindex/i.test(robotsMeta + robotsHeader)) return 'blocked from search (noindex)';
  if (!/<h1/.test(body)) return 'no <h1>, the page content is missing';
  return null;
}

/** One retry after a pause, so a short network blip or a deploy in progress does not raise an alarm. */
async function checkWithRetry(path, isPage) {
  let problem;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 20000));
    problem = await check(path, isPage).catch((err) => err.message);
    if (!problem) return null;
  }
  return `${path}: ${problem}`;
}

const problems = (
  await Promise.all([
    ...pages.map((path) => checkWithRetry(path, true)),
    ...files.map((path) => checkWithRetry(path, false)),
  ])
).filter(Boolean);

if (problems.length) {
  console.error(`live-health: ${problems.length} problem(s) on ${base}\n  ${problems.join('\n  ')}`);
  console.error('If query-string URLs fail, publish again: run the CI workflow on main.');
  process.exit(1);
}
console.log(`live-health: OK (${pages.length + files.length} URLs on ${base})`);
