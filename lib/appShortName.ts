type Translator = { has(key: string): boolean; (key: string): string };

/**
 * Short app name for legal/support chrome (titles, breadcrumbs, brand text):
 * `productName` (or `title`) cut at the first " — ", " – ", "——" or ": ".
 * e.g. "Photo Stamp: Date & Location" → "Photo Stamp".
 * `prefix` is "hero." when `t` is scoped to the app namespace, "" when scoped to `{app}.hero`.
 */
export function appShortName(t: Translator, prefix = ''): string {
  const full = t.has(`${prefix}productName`) ? t(`${prefix}productName`) : t(`${prefix}title`);
  return full.split(/\s[—–]\s|——|:\s|：/)[0].trim();
}
