#!/usr/bin/env node
/**
 * Post-process Next.js static export for Cloudflare Pages:
 * - Mirror default locale (en) to unprefixed URLs
 * - Convert page.html into page/index.html for clean paths
 * - Emit compliance siblings (privacy.html) so CF serves /privacy as 200 (no 308)
 * - Write complete _redirects (www, home, legacy slugs)
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { getPagesRedirectLines, LOCALES } = require('../lib/legacySlugRedirects.js');

const OUT = 'out';
const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const localeSet = new Set(LOCALES);

/** Legal / store-compliance segments exported as {segment}/index.html */
const COMPLIANCE_SEGMENTS = new Set([
  'privacy',
  'terms',
  'support',
  'child-safety',
  'delete-account',
  'delete-data',
]);

export function mirrorDefaultLocaleToRoot(outDir = OUT) {
  const enDir = join(outDir, 'en');
  if (!existsSync(enDir)) {
    console.warn('post-static-export: out/en missing — skip mirror');
    return;
  }

  for (const entry of readdirSync(enDir)) {
    const src = join(enDir, entry);
    const dest = join(outDir, entry);
    if (existsSync(dest)) {
      if (statSync(dest).isDirectory()) {
        copyTree(src, dest);
      } else {
        copyFileSync(src, dest);
      }
    } else {
      copyTree(src, dest);
    }
  }
  console.log('post-static-export: mirrored out/en → out/');
}

/** English is served unprefixed. Drop the /en copy so Pages can 301 it. */
export function dropPrefixedEnglish(outDir = OUT) {
  const enDir = join(outDir, 'en');
  if (existsSync(enDir)) {
    rmSync(enDir, { recursive: true, force: true });
  }
  const enHtml = join(outDir, 'en.html');
  if (existsSync(enHtml)) rmSync(enHtml);
  console.log('post-static-export: removed prefixed /en export');
}

/** Apps listed in lib/appLocales.ts with a partial locale set. */
function readLimitedLocaleApps() {
  const src = readFileSync(join(ROOT, 'lib/appLocales.ts'), 'utf8');
  /** @type {Record<string, string[]>} */
  const map = {};
  for (const match of src.matchAll(/'\/([^']+)': \[([^\]]*)\]/g)) {
    map[match[1]] = [...match[2].matchAll(/'(\w+)'/g)].map((item) => item[1]);
  }
  return map;
}

/** English-only (or partial) apps: drop other locale HTML so Google is not offered a duplicate. */
export function dropUntranslatedLocalePages(outDir = OUT) {
  const limited = readLimitedLocaleApps();
  let removed = 0;
  for (const [slug, allowed] of Object.entries(limited)) {
    for (const locale of LOCALES) {
      if (locale === 'en' || allowed.includes(locale)) continue;
      for (const rel of [`${locale}/${slug}`, `${locale}/${slug}.html`]) {
        const full = join(outDir, rel);
        if (!existsSync(full)) continue;
        rmSync(full, { recursive: true, force: true });
        removed++;
      }
    }
  }
  console.log(`post-static-export: removed ${removed} untranslated locale exports`);
}

/** One file of the existing FAQ markdown, for AI crawlers. */
export function writeLlmsFull(outDir = OUT) {
  const publicDir = join(ROOT, 'public');
  const parts = [
    '# Zuki Apps — full FAQ',
    '',
    'Each section is the published FAQ for one app. The HTML page linked inside the FAQ is the canonical page. Do not treat this file as a second set of facts.',
    '',
  ];
  const dirs = readdirSync(publicDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const name of dirs) {
    const faq = join(publicDir, name, 'faq.md');
    if (!existsSync(faq)) continue;
    parts.push(readFileSync(faq, 'utf8').trim(), '', '---', '');
  }
  const body = `${parts.join('\n').trim()}\n`;
  writeFileSync(join(publicDir, 'llms-full.txt'), body);
  if (existsSync(outDir)) writeFileSync(join(outDir, 'llms-full.txt'), body);
  console.log('post-static-export: wrote llms-full.txt');
}

/** Subpages that exist for English-only apps. Static rules only: Pages allows 100 dynamic redirects. */
const LIMITED_LOCALE_SUBPAGES = {
  blockiva: ['privacy', 'support', 'terms'],
  'coloring-my-photo': ['privacy', 'support', 'terms'],
  'contacts-toolbox': ['privacy', 'support', 'terms'],
  eventtick: ['privacy', 'support', 'terms'],
  'photo-stamp': ['privacy', 'support', 'terms'],
  questivo: ['delete-account', 'privacy', 'support', 'terms'],
  roamguard: ['privacy', 'support', 'terms'],
  'tally-nudge': ['privacy', 'support', 'terms'],
  trickyrooms: ['privacy', 'support', 'terms'],
  triggerlab: ['privacy', 'support', 'terms'],
  drawingpilot: ['privacy', 'support', 'terms'],
};

function limitedLocaleRedirectLines() {
  const lines = [
    '# Untranslated locale copies of English-only apps (static; no splats)',
  ];
  for (const [slug, allowed] of Object.entries(readLimitedLocaleApps())) {
    const paths = ['', ...(LIMITED_LOCALE_SUBPAGES[slug] ?? [])];
    for (const locale of LOCALES) {
      if (locale === 'en' || allowed.includes(locale)) continue;
      for (const sub of paths) {
        const from = sub ? `/${locale}/${slug}/${sub}` : `/${locale}/${slug}`;
        const to = sub ? `/${slug}/${sub}` : `/${slug}`;
        lines.push(`${from} ${to} 301`);
        lines.push(`${from}/ ${to} 301`);
      }
    }
  }
  return lines;
}

/** English pages are rendered under /en, then mirrored. Point links at the unprefixed URL. */
export function rewritePrefixedEnglishLinks(outDir = OUT) {
  let files = 0;
  const walk = (dir) => {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
        continue;
      }
      if (!ent.name.endsWith('.html')) continue;
      const html = readFileSync(full, 'utf8');
      if (!html.includes('/en/') && !html.includes('"/en"')) continue;
      const next = html
        .replaceAll('href="/en/', 'href="/')
        .replaceAll('href="/en"', 'href="/"')
        .replaceAll('\\"/en/', '\\"/')
        .replaceAll('https://zukiapps.com/en/', 'https://zukiapps.com/');
      if (next !== html) {
        writeFileSync(full, next);
        files++;
      }
    }
  };
  walk(outDir);
  console.log(`post-static-export: rewrote /en links in ${files} HTML files`);
}

/**
 * Cloudflare rewrites plain e-mail addresses in the HTML to "[email protected]". React then finds
 * different text, throws the server HTML away and rebuilds the page. This comment opts the page out.
 */
export function disableCloudflareEmailRewrite(outDir = OUT) {
  let files = 0;
  const walk = (dir) => {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
        continue;
      }
      if (!ent.name.endsWith('.html')) continue;
      const html = readFileSync(full, 'utf8');
      if (html.includes('<!--email_off-->') || !/<body[^>]*>/.test(html)) continue;
      const next = html
        .replace(/<body[^>]*>/, (tag) => `${tag}<!--email_off-->`)
        .replace(/<\/body>(?![\s\S]*<\/body>)/, '<!--/email_off--></body>');
      writeFileSync(full, next);
      files++;
    }
  };
  walk(outDir);
  console.log(`post-static-export: e-mail rewrite disabled in ${files} HTML files`);
}

function copyTree(src, dest) {
  if (!existsSync(src)) return;
  if (statSync(src).isDirectory()) {
    mkdirSync(dest, { recursive: true });
    for (const entry of readdirSync(src)) {
      copyTree(join(src, entry), join(dest, entry));
    }
    return;
  }
  mkdirSync(join(dest, '..'), { recursive: true });
  copyFileSync(src, dest);
}

export function promoteLocaleHomePages(outDir = OUT) {
  for (const locale of LOCALES) {
    const htmlPath = join(outDir, `${locale}.html`);
    if (!existsSync(htmlPath)) continue;
    const localeDir = join(outDir, locale);
    mkdirSync(localeDir, { recursive: true });
    const indexPath = join(localeDir, 'index.html');
    if (!existsSync(indexPath)) {
      copyFileSync(htmlPath, indexPath);
    }
    rmSync(htmlPath);
  }
  console.log('post-static-export: locale home pages → {locale}/index.html');
}

export function convertHtmlFilesToIndexDirs(outDir = OUT) {
  walkAndConvert(outDir);
  console.log('post-static-export: page.html → page/index.html');
}

function walkAndConvert(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    if (ent.isDirectory()) {
      walkAndConvert(join(dir, ent.name));
    }
  }
  for (const ent of entries) {
    if (!ent.isFile() || !ent.name.endsWith('.html')) continue;
    if (ent.name === 'index.html' || ent.name === '404.html') continue;

    const htmlPath = join(dir, ent.name);
    const slug = ent.name.slice(0, -5);
    const targetDir = join(dir, slug);
    mkdirSync(targetDir, { recursive: true });
    renameSync(htmlPath, join(targetDir, 'index.html'));
  }
}

export function findCompliancePaths(outDir = OUT) {
  const paths = [];

  function walk(dir, prefix = '') {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      if (!ent.isDirectory()) continue;
      const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
      const full = join(dir, ent.name);
      if (COMPLIANCE_SEGMENTS.has(ent.name) && existsSync(join(full, 'index.html'))) {
        paths.push(rel);
      }
      walk(full, rel);
    }
  }

  walk(outDir);
  return paths.sort();
}

/** Every directory with index.html (locale homes, apps, nested pages). */
export function findIndexHtmlDirs(outDir = OUT) {
  const paths = [];

  function walk(dir, prefix = '') {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      if (!ent.isDirectory()) continue;
      const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
      const full = join(dir, ent.name);
      if (existsSync(join(full, 'index.html'))) {
        paths.push(rel);
      }
      walk(full, rel);
    }
  }

  walk(outDir);
  return paths.sort();
}

/**
 * Cloudflare Pages 308s /path → /path/ when only path/index.html exists.
 * A sibling path.html makes /path return 200 (locale switcher, Play URLs, SEO).
 * Keep path/index.html so /path/ still works.
 */
export function emitExtensionlessHtmlFiles(outDir = OUT) {
  const paths = findIndexHtmlDirs(outDir);
  for (const rel of paths) {
    const indexPath = join(outDir, rel, 'index.html');
    const htmlPath = join(outDir, `${rel}.html`);
    copyFileSync(indexPath, htmlPath);
  }
  console.log(`post-static-export: emitted ${paths.length} extensionless .html siblings`);
  return paths;
}

/** @deprecated use emitExtensionlessHtmlFiles */
export function emitComplianceHtmlFiles(outDir = OUT) {
  return emitExtensionlessHtmlFiles(outDir);
}

export function mirrorAasaToWellKnown(outDir = OUT) {
  const src = join(outDir, 'apple-app-site-association');
  if (!existsSync(src)) {
    console.warn('post-static-export: apple-app-site-association missing — skip AASA mirror');
    return;
  }
  const destDir = join(outDir, '.well-known');
  mkdirSync(destDir, { recursive: true });
  copyFileSync(src, join(destDir, 'apple-app-site-association'));
  console.log('post-static-export: mirrored apple-app-site-association → .well-known/');
}

/** A `*` or `:placeholder` makes this line dynamic. Pages then counts every later line as dynamic too. */
function isDynamicRedirectLine(line) {
  return line.includes('*') || line.includes(':');
}

export function writeRedirectsFile(outDir = OUT) {
  const rules = [
    'https://www.zukiapps.com/* https://zukiapps.com/:splat 301',
    '/ /index.html 200',
    '/en / 301',
    '/en/ / 301',
    '/en/* /:splat 301',
    ...limitedLocaleRedirectLines().filter((line) => line.trim() && !line.startsWith('#')),
    ...getPagesRedirectLines(),
  ];
  const staticLines = [];
  const dynamicLines = [];
  for (const line of rules) {
    (isDynamicRedirectLine(line) ? dynamicLines : staticLines).push(line);
  }
  if (staticLines.length > 2000 || dynamicLines.length > 100) {
    throw new Error(
      `post-static-export: _redirects exceeds Pages limits (static ${staticLines.length}/2000, dynamic ${dynamicLines.length}/100)`
    );
  }
  const lines = [
    '# Generated by scripts/post-static-export.mjs — do not edit out/_redirects by hand',
    '# Static rules must all come before the first * or :placeholder.',
    '# Pages counts every line after that first splat toward the 100 dynamic cap and drops the rest.',
    '# www → apex: Pages ignores absolute-host rules here; zone Redirect Rule via scripts/ensure-www-apex-redirect.mjs',
    '',
    '# Static redirects',
    ...staticLines,
    '',
    '# Dynamic redirects',
    ...dynamicLines,
    '',
  ];
  writeFileSync(join(outDir, '_redirects'), `${lines.join('\n')}\n`);
  console.log(
    `post-static-export: wrote out/_redirects (${staticLines.length} static, ${dynamicLines.length} dynamic)`
  );
}

const RTL_LOCALES = new Set(['he', 'ar']);

/**
 * Root layout ships `<html lang="en" dir="ltr">` (kept static); LocaleHtmlSync only fixes it in JS.
 * Rewrite it in exported HTML so non-JS crawlers see the real language/direction.
 */
export function setLocaleHtmlAttributes(outDir = OUT) {
  let count = 0;
  const walk = (dir, rel) => {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const relPath = rel ? `${rel}/${ent.name}` : ent.name;
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, relPath);
        continue;
      }
      if (!ent.name.endsWith('.html')) continue;
      const locale = relPath.split('/')[0].replace(/\.html$/, '');
      if (!localeSet.has(locale) || locale === 'en') continue;
      const html = readFileSync(full, 'utf8');
      const dirAttr = RTL_LOCALES.has(locale) ? 'rtl' : 'ltr';
      const next = html.replace('<html lang="en" dir="ltr"', `<html lang="${locale}" dir="${dirAttr}"`);
      if (next !== html) {
        writeFileSync(full, next);
        count++;
      }
    }
  };
  walk(outDir, '');
  console.log(`post-static-export: set <html lang/dir> on ${count} locale pages`);
}

export function runPostStaticExport(outDir = OUT) {
  if (!existsSync(outDir)) {
    throw new Error(`Missing ${outDir}/ — run next build with STATIC_EXPORT=1 first`);
  }

  if (existsSync(join(outDir, 'en.html'))) {
    copyFileSync(join(outDir, 'en.html'), join(outDir, 'index.html'));
  }
  // Client-side navigation to "/" fetches the RSC payload at /index.txt.
  if (existsSync(join(outDir, 'en.txt'))) {
    copyFileSync(join(outDir, 'en.txt'), join(outDir, 'index.txt'));
  }

  mirrorDefaultLocaleToRoot(outDir);
  promoteLocaleHomePages(outDir);
  convertHtmlFilesToIndexDirs(outDir);
  dropPrefixedEnglish(outDir);
  rewritePrefixedEnglishLinks(outDir);
  emitExtensionlessHtmlFiles(outDir);
  dropUntranslatedLocalePages(outDir);
  writeLlmsFull(outDir);
  mirrorAasaToWellKnown(outDir);
  writeRedirectsFile(outDir);
  setLocaleHtmlAttributes(outDir);
  disableCloudflareEmailRewrite(outDir);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runPostStaticExport();
}
