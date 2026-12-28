import { parseSitemapPaths } from '../../scripts/verify-export-routes.mjs';

/** English, the longest words (de, ru), both right-to-left languages, and one CJK language. */
const LOCALES = ['en', 'de', 'ru', 'he', 'ar', 'ja'];
const localeOf = (path) => path.match(/^\/([a-z]{2})(?=\/|$)/)?.[1] ?? 'en';

// Built from the English URLs: legal pages exist in every language but only English is in the sitemap.
const englishPages = () => parseSitemapPaths('out/sitemap.xml').filter((path) => localeOf(path) === 'en');
export const pagesFor = (locale) =>
  locale === 'en' ? englishPages() : englishPages().map((path) => `/${locale}${path === '/' ? '' : path}`);
export { LOCALES };
