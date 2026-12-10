import { routing } from '@/routing';

/**
 * URL prefix for a locale: '' for the default locale (served unprefixed, `as-needed`), '/he' otherwise.
 * Use as `${localePrefix(locale)}/hush-gallery` so English links skip the /en → / redirect.
 */
export function localePrefix(locale: string): string {
  return locale === routing.defaultLocale ? '' : `/${locale}`;
}

/** Locale home URL: '/' for the default locale, '/he' otherwise. */
export function localePath(locale: string): string {
  return localePrefix(locale) || '/';
}
