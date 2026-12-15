#!/usr/bin/env node
/**
 * Static export smoke: filesystem + full sitemap routing (+ optional live HTTP).
 *
 * Usage:
 *   node scripts/smoke-static.mjs              # disk + local HTTP (all sitemap URLs)
 *   node scripts/smoke-static.mjs --url URL    # live HTTP probe (Pages / production)
 *   node scripts/smoke-static.mjs --disk-only  # skip local HTTP (fast)
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import {
  verifyLegacyRedirectRules,
  verifyComplianceHtmlSiblings,
  verifyLocaleHomes,
  verifyLocaleContentMarkers,
  verifyLocaleSampleExports,
  verifySitemapOnDisk,
  verifySourceAppExports,
  verifyLocalHttp,
  verifyLocaleHttp,
  localePublicPath,
  startStaticServer,
} from './verify-export-routes.mjs';
import { runQualityChecks, verifyLiveAssetHeaders } from './verify-export-quality.mjs';

const require = createRequire(import.meta.url);
const {
  LOCALES,
  DEFAULT_LOCALE,
  RTL_LOCALES,
  LOCALE_SAMPLE_PAGES,
} = require('../lib/legacySlugRedirects.js');

const OUT = 'out';
const args = process.argv.slice(2);
const diskOnly = args.includes('--disk-only');
const urlFlag =
  args.find((a) => a.startsWith('--url='))?.slice(6) ??
  (args.includes('--url') ? args[args.indexOf('--url') + 1] : null);

const REQUIRED_FILES = [
  'index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  '_redirects',
  'about/index.html',
  'hush-gallery/index.html',
  'hush-gallery/privacy/index.html',
  'zulist/index.html',
  'zulist/invite/_/index.html',
  'he/hush-gallery/index.html',
  'he/index.html',
  'toldya/child-safety/index.html',
  'zuli-collage/index.html',
  'roamguard/index.html',
  'roamguard/privacy/index.html',
  'questivo/index.html',
  'questivo/privacy/index.html',
  'questivo/delete-account/index.html',
  'coloring-my-photo/index.html',
  'coloring-my-photo/privacy/index.html',
  'photo-stamp/index.html',
  'photo-stamp/privacy/index.html',
  'photo-stamp/terms/index.html',
  'photo-stamp/support/index.html',
  'dreambit-legacy/privacy/index.html',
  'dreambit-legacy/terms/index.html',
];

const LIVE_EXTRA_PATHS = [
  '/collagio',
  '/hushgallery',
  '/zulist/invite/smoke-test-id',
];

function fail(msg) {
  console.error(`smoke: FAIL — ${msg}`);
  process.exit(1);
}

function countHtmlFiles(dir) {
  let count = 0;
  const { spawnSync } = require('node:child_process');
  const result = spawnSync('find', [dir, '-name', '*.html'], { encoding: 'utf8' });
  if (result.stdout) count = result.stdout.trim().split('\n').filter(Boolean).length;
  return count;
}

function checkBasics() {
  if (!existsSync(OUT)) fail(`missing ${OUT}/ — run npm run build:static first`);

  const htmlCount = countHtmlFiles(OUT);
  if (htmlCount < 800) {
    fail(`expected ≥800 HTML files in ${OUT}/, found ${htmlCount}`);
  }

  for (const rel of REQUIRED_FILES) {
    if (!existsSync(join(OUT, rel))) fail(`missing required export: ${rel}`);
  }

  console.log(`smoke: basics OK (${htmlCount} HTML files)`);
}

function checkSitemapAndApps() {
  const sitemapPath = join(OUT, 'sitemap.xml');
  const { paths, missing } = verifySitemapOnDisk(OUT, sitemapPath);

  if (missing.length) {
    const sample = missing
      .slice(0, 15)
      .map((m) => `  ${m.pathname} → ${m.expected}`)
      .join('\n');
    fail(`${missing.length}/${paths.length} sitemap URLs missing on disk:\n${sample}`);
  }

  const localeMissing = verifyLocaleHomes(OUT, LOCALES);
  if (localeMissing.length) {
    fail(`missing locale home pages: ${localeMissing.join(', ')}`);
  }

  const appMissing = verifySourceAppExports(OUT);
  if (appMissing.length) {
    const sample = appMissing.map((m) => m.expected).join(', ');
    fail(`app routes missing default-locale export: ${sample}`);
  }

  const redirectErrors = verifyLegacyRedirectRules(join(OUT, '_redirects'));
  if (redirectErrors.length) {
    fail(`_redirects errors:\n  ${redirectErrors.join('\n  ')}`);
  }

  const complianceHtmlErrors = verifyComplianceHtmlSiblings(OUT);
  if (complianceHtmlErrors.length) {
    fail(`compliance .html siblings:\n  ${complianceHtmlErrors.join('\n  ')}`);
  }

  console.log(`smoke: routing OK (${paths.length} sitemap URLs, ${LOCALES.length} locales)`);
  return paths;
}

function checkLocales() {
  const sampleMissing = verifyLocaleSampleExports(OUT, LOCALES, LOCALE_SAMPLE_PAGES, DEFAULT_LOCALE);
  if (sampleMissing.length) {
    const sample = sampleMissing
      .slice(0, 12)
      .map((m) => `  ${m.locale} ${m.pathname} → ${m.expected}`)
      .join('\n');
    fail(`${sampleMissing.length} locale sample pages missing:\n${sample}`);
  }

  const htmlErrors = verifyLocaleContentMarkers(OUT, LOCALES, RTL_LOCALES, DEFAULT_LOCALE);
  if (htmlErrors.length) {
    fail(`locale HTML markers:\n  ${htmlErrors.join('\n  ')}`);
  }

  console.log(
    `smoke: langs OK (${LOCALES.length} locales × ${LOCALE_SAMPLE_PAGES.length} pages, RTL: ${RTL_LOCALES.join(', ')})`,
  );
}

function checkQuality() {
  const { errors, sitemapCount } = runQualityChecks(OUT, LOCALES);
  if (errors.length) {
    fail(`quality checks (${errors.length}):\n  ${errors.join('\n  ')}`);
  }
  console.log(`smoke: quality OK (SEO, assets, JSON-LD, links, ${sitemapCount} sitemap URLs)`);
}

async function checkLocaleHttp(base) {
  console.log(`smoke: locale HTTP probe (${LOCALES.length} langs)…`);
  const { ok, errors, total } = await verifyLocaleHttp(
    base,
    LOCALES,
    LOCALE_SAMPLE_PAGES,
    DEFAULT_LOCALE,
  );
  if (errors.length) {
    const sample = errors
      .slice(0, 12)
      .map((e) => `  ${e.pathname} → ${e.status}`)
      .join('\n');
    fail(`${errors.length}/${total} locale HTTP failures:\n${sample}`);
  }
  console.log(`smoke: locale HTTP OK (${ok}/${total})`);
}

async function checkLocalHttp(paths) {
  console.log(`smoke: local HTTP probe (${paths.length} sitemap URLs)…`);
  const { ok, errors, total } = await verifyLocalHttp(OUT, paths);

  if (errors.length) {
    const sample = errors
      .slice(0, 15)
      .map((e) => `  ${e.pathname} → ${e.status}${e.error ? ` (${e.error})` : ''}`)
      .join('\n');
    fail(`${errors.length}/${total} local HTTP failures (ok=${ok}):\n${sample}`);
  }
  console.log(`smoke: local HTTP OK (${ok}/${total})`);

  const { server, port } = await startStaticServer(OUT);
  try {
    await checkLocaleHttp(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
  }
}

async function waitForLiveReady(base) {
  const timeoutMs = Number(process.env.SMOKE_LIVE_READY_TIMEOUT_MS || 180_000);
  const intervalMs = Number(process.env.SMOKE_LIVE_READY_INTERVAL_MS || 5_000);
  const canaryPaths = ['/', '/privacy', '/accessibility', '/en'];
  const deadline = Date.now() + timeoutMs;
  let attempt = 0;

  while (Date.now() < deadline) {
    attempt += 1;
    try {
      const results = await Promise.all(
        canaryPaths.map(async (path) => {
          const res = await fetch(`${base}${path}`, { redirect: 'follow' });
          return { path, status: res.status };
        })
      );
      const bad = results.filter((r) => r.status !== 200);
      if (bad.length === 0) {
        console.log(`smoke: live host ready after ${attempt} attempt(s)`);
        return;
      }
      console.log(
        `smoke: waiting for live host (attempt ${attempt}): ${bad
          .map((r) => `${r.path}→${r.status}`)
          .join(', ')}`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`smoke: waiting for live host (attempt ${attempt}): ${msg}`);
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }

  fail(`live host not ready within ${timeoutMs}ms: ${base}`);
}

async function checkLiveHttp(sitemapPaths) {
  const { probeAllHttp } = await import('./verify-export-routes.mjs');
  const base = urlFlag.replace(/\/+$/, '');
  console.log(`smoke: live HTTP probe ${base} (${sitemapPaths.length} sitemap URLs)`);

  await waitForLiveReady(base);

  // Pages edges can lag after deploy — probe twice for any remaining 404s.
  let ok = 0;
  let errors = [];
  let total = sitemapPaths.length;
  for (let pass = 1; pass <= 3; pass += 1) {
    const pathsToProbe =
      pass === 1 ? sitemapPaths : errors.map((e) => e.pathname);
    if (pathsToProbe.length === 0) break;

    const result = await probeAllHttp(base, pathsToProbe, {
      concurrency: pass === 1 ? 12 : 6,
      retries: 3,
      retryDelayMs: 1500,
    });
    if (pass === 1) {
      ok = result.ok;
      total = result.total;
      errors = result.errors;
    } else {
      const stillBad = [];
      for (const err of result.errors) stillBad.push(err);
      const recovered = errors.length - stillBad.length;
      ok += recovered;
      errors = stillBad;
      console.log(
        `smoke: live retry pass ${pass}: recovered ${recovered}, remaining ${errors.length}`
      );
    }
    if (errors.length === 0) break;
    if (pass < 3) {
      await new Promise((r) => setTimeout(r, 8000));
    }
  }

  if (errors.length) {
    const sample = errors
      .slice(0, 15)
      .map((e) => `  ${e.pathname} → ${e.status}${e.error ? ` (${e.error})` : ''}`)
      .join('\n');
    fail(`${errors.length}/${total} sitemap URLs failed on live host:\n${sample}`);
  }
  console.log(`smoke: live sitemap OK (${ok}/${total})`);

  await checkLocaleHttp(base);

  const redirectChecks = [
    { path: '/collagio', mustInclude: 'zuli-collage' },
    { path: '/Collagio', mustInclude: 'zuli-collage' },
    { path: '/collagio/privacy', mustInclude: 'zuli-collage' },
    { path: '/hushgallery', mustInclude: 'hush-gallery' },
    { path: '/he/collagio', mustInclude: 'zuli-collage' },
    { path: '/ja/hushgallery', mustInclude: 'hush-gallery' },
  ];

  for (const { path, mustInclude } of redirectChecks) {
    const res = await fetch(`${base}${path}`, { redirect: 'follow' });
    if (res.status !== 200 || !res.url.includes(mustInclude)) {
      fail(`live redirect check failed: ${path} → ${res.status} ${res.url}`);
    }
    console.log(`  OK ${path} → 200 (${mustInclude})`);
  }

  // Invite deep links must serve the ZuList shell (not CF 404.html / home SPA).
  for (const path of ['/zulist/invite/smoke-test-id', '/he/zulist/invite/smoke-test-id']) {
    const res = await fetch(`${base}${path}`, { redirect: 'follow' });
    const body = await res.text();
    const looksLikeInvite =
      /<title>[^<]*ZuList/i.test(body) || /הזמנה|zulist:\/\/invite/i.test(body);
    const looksLikeMissing =
      /404:\s*This page could not be found/i.test(body) ||
      /Deployment Not Found/i.test(body);
    if (res.status !== 200 || !looksLikeInvite || looksLikeMissing) {
      fail(
        `live invite deep link failed: ${path} → ${res.status} (expected ZuList invite shell)`
      );
    }
    console.log(`  OK ${path} → 200 (zulist invite shell)`);
  }

  const assetErrors = await verifyLiveAssetHeaders(base);
  if (assetErrors.length) {
    fail(`live asset headers:\n  ${assetErrors.join('\n  ')}`);
  }
  console.log('smoke: live asset headers OK');

  const homeHeaders = await fetch(`${base}/`, { method: 'HEAD', redirect: 'follow' });
  const robotsTag = (homeHeaders.headers.get('x-robots-tag') || '').toLowerCase();
  if (robotsTag.includes('noindex')) {
    fail(`live X-Robots-Tag blocks indexing: ${robotsTag}`);
  }
  console.log(`smoke: live robots tag OK (${robotsTag || 'none'})`);

  const bogus = await fetch(`${base}/__smoke-missing-page-${Date.now()}`);
  if (bogus.status !== 404) {
    fail(`live 404 check: expected 404 for bogus path, got ${bogus.status}`);
  }
  console.log('smoke: live 404 OK');

  // Facebook (fbclid), Google Ads (gclid) and tagged links (utm_*) add a query string.
  // A broken deployment once answered every such URL with an empty 404.
  const queryPaths = [
    '/?utm_source=smoke&utm_medium=test',
    '/hush-gallery?fbclid=smoke',
    '/he/zulist?gclid=smoke',
    '/robots.txt?smoke=1',
  ];
  const queryErrors = [];
  for (const path of queryPaths) {
    const res = await fetch(`${base}${path}`, { redirect: 'follow' });
    const body = await res.text();
    if (res.status !== 200 || body.length === 0) {
      queryErrors.push(`${path} → ${res.status} (${body.length} bytes)`);
    }
  }
  if (queryErrors.length) {
    fail(`live query-string URLs must load:\n  ${queryErrors.join('\n  ')}`);
  }
  console.log(`smoke: live query strings OK (${queryPaths.length})`);

  const storeCompliancePaths = [
    '/dreambit-legacy/privacy',
    '/dreambit-legacy/terms',
    '/hush-gallery/privacy',
    '/zulist/privacy',
    '/it',
    '/he',
    '/it/hush-gallery',
    '/he/zuli-collage',
  ];
  for (const path of storeCompliancePaths) {
    const res = await fetch(`${base}${path}`, { redirect: 'manual' });
    if (res.status !== 200) {
      fail(`extensionless URL must return 200 without redirect: ${path} → ${res.status}`);
    }
    console.log(`  OK ${path} → 200 (no redirect)`);
  }
}

async function main() {
  checkBasics();
  const sitemapPaths = checkSitemapAndApps();
  checkLocales();
  checkQuality();

  if (urlFlag) {
    await checkLiveHttp(sitemapPaths);
    return;
  }

  if (!diskOnly) {
    await checkLocalHttp(sitemapPaths);
  } else {
    console.log('smoke: --disk-only (skipped local HTTP)');
  }
}

main().catch((err) => fail(err.message));
