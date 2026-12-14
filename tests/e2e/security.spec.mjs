import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { pagesFor } from './pages.mjs';

test('pages run under the real security policy without errors', async ({ page }) => {
  const problems = [];
  let path = '';
  page.on('console', (m) => {
    // Next prefetches .txt page data that post-static-export.mjs removes on purpose; links then load normally.
    if (m.type() !== 'error' || /\.txt(\?|$)/.test(m.location().url)) return;
    problems.push(`${path}: ${m.text().slice(0, 160)} ${m.location().url}`);
  });
  page.on('pageerror', (e) => problems.push(`${path}: ${e.message.slice(0, 160)}`));
  for (path of pagesFor('en')) await page.goto(path, { waitUntil: 'load' });
  expect(problems).toEqual([]);
});

test('links and forms are safe', async ({ page }) => {
  const problems = [];
  for (const path of pagesFor('en')) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const bad = await page.evaluate(() => [
      ...[...document.querySelectorAll('a[target="_blank"]')].filter((a) => !/noopener|noreferrer/.test(a.rel)).map((a) => `no rel=noopener: ${a.href}`),
      ...[...document.querySelectorAll('[href^="javascript:"], [src^="http:"]:not([src*="127.0.0.1"]), a[href^="http:"]:not([href*="127.0.0.1"])')].map((e) => `unsafe link: ${(e.getAttribute('src') ?? e.getAttribute('href')).slice(0, 100)}`),
      ...[...document.querySelectorAll('iframe')].map((e) => `iframe: ${e.src}`),
    ]);
    for (const b of bad) problems.push(`${path}: ${b}`);
  }
  expect(problems).toEqual([]);
});

test('security headers keep their protections', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  for (const rule of [/Strict-Transport-Security: max-age=\d{8}/, /X-Frame-Options: DENY/, /object-src 'none'/, /base-uri 'self'/, /form-action 'self'/]) {
    expect(headers).toMatch(rule);
  }
  expect(headers).not.toMatch(/unsafe-eval|script-src[^;]*\s\*/);
});
