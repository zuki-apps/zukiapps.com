import { parseSitemapPaths } from '../../scripts/verify-export-routes.mjs';

/** English, the longest words (de, ru), both right-to-left languages, and one CJK language. */
const LOCALES = ['en', 'de', 'ru', 'he', 'ar', 'ja'];
const localeOf = (path) => path.match(/^\/([a-z]{2})(?=\/|$)/)?.[1] ?? 'en';

export const pagesFor = (locale) => parseSitemapPaths('out/sitemap.xml').filter((path) => localeOf(path) === locale);
export { LOCALES };
