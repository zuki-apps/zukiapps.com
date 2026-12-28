/**
 * Apps (or sections of an app, e.g. '/hush-gallery/guides') whose copy exists only in some locales.
 * Other locale URLs still render (English fallback) but are not advertised:
 * canonical → default-locale URL, hreflang + sitemap list only these locales.
 * Keep in sync with the message folders (checked by scripts/verify-product-pages.mjs).
 */
export const LIMITED_LOCALE_APPS: Record<string, readonly string[]> = {};

/** Locales that have real copy for `pathname` (e.g. "/blockiva/privacy"). The longest listed prefix wins. */
export function getPathLocales<T extends string>(
  pathname: string,
  allLocales: readonly T[]
): readonly T[] {
  const parts = pathname.split('/').filter(Boolean);
  for (let n = parts.length; n > 0; n--) {
    const limited = LIMITED_LOCALE_APPS[`/${parts.slice(0, n).join('/')}`];
    if (limited) return allLocales.filter((l) => limited.includes(l));
  }
  return allLocales;
}

/**
 * Legal and compliance pages: translated for visitors, but indexed in English only, so ~70 near-identical
 * pages × 11 languages don't use up Google's crawl. Other languages stay reachable, with `noindex, follow`.
 */
const ENGLISH_ONLY_INDEX =
  /\/(privacy|terms|delete-account|delete-data|child-safety|safety|community|accessibility|dsa-compliance)\/?$/;

/** Locales of `pathname` that search engines may index: drives robots, hreflang and the sitemap. */
export function getIndexedLocales<T extends string>(
  pathname: string,
  allLocales: readonly T[]
): readonly T[] {
  const locales = getPathLocales(pathname, allLocales);
  return ENGLISH_ONLY_INDEX.test(pathname) ? locales.filter((l) => l === 'en') : locales;
}
