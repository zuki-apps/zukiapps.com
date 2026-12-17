/**
 * Apps (or sections of an app, e.g. '/hush-gallery/guides') whose copy exists only in some locales.
 * Other locale URLs still render (English fallback) but are not advertised:
 * canonical → default-locale URL, hreflang + sitemap list only these locales.
 * Keep in sync with the message folders (checked by scripts/verify-product-pages.mjs).
 */
export const LIMITED_LOCALE_APPS: Record<string, readonly string[]> = {
  '/hush-gallery/guides': ['en'],
  '/new-year-resolutions': ['en'],
};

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
