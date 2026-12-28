import { routing } from '@/routing';
import { getIndexedLocales, getPathLocales } from '@/lib/appLocales';

/** Open Graph `og:locale` (language_TERRITORY) per locale code */
const OG_LOCALE: Record<string, string> = {
  en: 'en_US',
  he: 'he_IL',
  de: 'de_DE',
  es: 'es_ES',
  it: 'it_IT',
  pt: 'pt_BR',
  ru: 'ru_RU',
  fr: 'fr_FR',
  ja: 'ja_JP',
  ko: 'ko_KR',
  ar: 'ar_SA',
  zh: 'zh_CN',
};

export function openGraphLocale(locale: string): string {
  return OG_LOCALE[locale] ?? locale;
}

/** Canonical site origin, no trailing slash */
export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://zukiapps.com').replace(/\/+$/, '');
}

/**
 * @param pathname - "" for home, or "/zulist", "/football-trivia/support", etc.
 */
export function buildCanonical(locale: string, pathname: string): string {
  const baseUrl = getSiteUrl();
  const path =
    pathname === '' || pathname === '/'
      ? ''
      : pathname.startsWith('/')
        ? pathname
        : `/${pathname}`;
  const effectiveLocale = getPathLocales(path, routing.locales).includes(locale as never)
    ? locale
    : routing.defaultLocale;
  if (effectiveLocale === routing.defaultLocale && routing.localePrefix === 'as-needed') {
    return `${baseUrl}${path}`;
  }
  return `${baseUrl}/${effectiveLocale}${path}`;
}

/** All locale hreflang URLs + x-default (default locale / unprefixed English URL) */
export function buildLanguageAlternates(pathname: string): Record<string, string> {
  const baseUrl = getSiteUrl();
  const path =
    pathname === '' || pathname === '/'
      ? ''
      : pathname.startsWith('/')
        ? pathname
        : `/${pathname}`;
  const defaultLocaleUrl = `${baseUrl}${path}`;
  const languages = Object.fromEntries(
    getIndexedLocales(path, routing.locales).map((loc) => [
      loc,
      loc === routing.defaultLocale && routing.localePrefix === 'as-needed'
        ? defaultLocaleUrl
        : `${baseUrl}/${loc}${path}`
    ])
  ) as Record<string, string>;
  languages['x-default'] = defaultLocaleUrl;
  return languages;
}

/** `robots` metadata: index only the locales advertised in hreflang and the sitemap. */
export function pageRobots(locale: string, pathname: string): { index: boolean; follow: boolean } {
  return { index: getIndexedLocales(pathname, routing.locales).includes(locale as never), follow: true };
}
