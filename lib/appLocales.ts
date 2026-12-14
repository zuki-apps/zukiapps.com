/**
 * Apps whose copy exists only in some locales (messages/apps/{slug}/*.json).
 * Other locale URLs still render (English fallback) but are not advertised:
 * canonical → default-locale URL, hreflang + sitemap list only these locales.
 * Keep in sync with the message folders (checked by scripts/verify-product-pages.mjs).
 */
export const LIMITED_LOCALE_APPS: Record<string, readonly string[]> = {
  '/blockiva': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/coloring-my-photo': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/contacts-toolbox': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/drawingpilot': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/eventtick': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/photo-stamp': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/questivo': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/roamguard': ['en'],
  '/tally-nudge': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/trickyrooms': ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh'],
  '/triggerlab': ['en'],
};

/** Locales that have real copy for `pathname` (e.g. "/blockiva/privacy"). */
export function getPathLocales<T extends string>(
  pathname: string,
  allLocales: readonly T[]
): readonly T[] {
  const first = pathname.split('/').filter(Boolean)[0];
  const limited = first ? LIMITED_LOCALE_APPS[`/${first}`] : undefined;
  return limited ? allLocales.filter((l) => limited.includes(l)) : allLocales;
}
