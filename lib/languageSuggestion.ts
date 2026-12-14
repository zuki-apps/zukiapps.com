const KEY = 'zuki-language-suggestion-dismissed';

/** Set when the visitor closes the bar or picks a language in the menu. */
export function dismissLanguageSuggestion() {
  try {
    localStorage.setItem(KEY, '1');
  } catch {
    // Storage blocked: the bar may show again.
  }
}

export function languageSuggestionDismissed(): boolean {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
