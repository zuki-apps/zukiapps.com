#!/usr/bin/env node
/**
 * Tell IndexNow (Bing, which ChatGPT search uses, plus Yandex, Seznam, Naver) which URLs changed in a deploy.
 * Google does not use IndexNow; it reads the sitemap.
 *
 * Compares the new sitemap with the one live before the deploy and submits URLs that are new or have
 * a new <lastmod>. Without a previous sitemap it submits nothing unless --all is given.
 *
 *   node scripts/indexnow-submit.mjs --previous prev-sitemap.xml [--sitemap out/sitemap.xml] [--all] [--dry-run]
 *
 * The key is public by design: IndexNow checks it at https://zukiapps.com/<key>.txt (public/<key>.txt).
 */
import { existsSync, readFileSync } from 'node:fs';

const HOST = 'zukiapps.com';
const KEY = 'ffc4e26506cecfa472aa09ff5433cc9e';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10_000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

/** Map of URL → lastmod ('' when absent). */
export function parseSitemap(xml) {
  const entries = new Map();
  for (const [, body] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = body.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    if (!loc) continue;
    entries.set(loc, body.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '');
  }
  return entries;
}

/** URLs on HOST that are new in `next` or whose lastmod changed. */
export function changedUrls(next, previous) {
  const urls = [];
  for (const [loc, lastmod] of next) {
    let host;
    try {
      host = new URL(loc).hostname;
    } catch {
      continue;
    }
    if (host !== HOST) continue;
    if (!previous || previous.get(loc) !== lastmod) urls.push(loc);
  }
  return urls;
}

async function main() {
  const sitemapPath = option('--sitemap', 'out/sitemap.xml');
  const previousPath = option('--previous', '');
  const next = parseSitemap(readFileSync(sitemapPath, 'utf8'));

  const previousXml = previousPath && existsSync(previousPath) ? readFileSync(previousPath, 'utf8') : '';
  const previous = previousXml.includes('<url>') ? parseSitemap(previousXml) : null;
  if (!previous && !flag('--all')) {
    console.log('indexnow: no previous sitemap to compare with; nothing submitted (use --all to send every URL)');
    return;
  }

  const urls = changedUrls(next, flag('--all') ? null : previous).slice(0, MAX_URLS);
  console.log(`indexnow: ${urls.length} new or changed URL(s) of ${next.size}`);
  if (!urls.length) return;
  for (const url of urls.slice(0, 10)) console.log(`  ${url}`);
  if (urls.length > 10) console.log(`  … and ${urls.length - 10} more`);
  if (flag('--dry-run')) {
    console.log('indexnow: dry run, nothing sent');
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
  });
  // 200 OK and 202 Accepted (key check pending) both mean the list was received.
  if (res.status !== 200 && res.status !== 202) {
    console.error(`indexnow: submission failed with HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    process.exitCode = 1;
    return;
  }
  console.log(`indexnow: submitted (HTTP ${res.status})`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(`indexnow: ${err.message}`);
    process.exitCode = 1;
  });
}
