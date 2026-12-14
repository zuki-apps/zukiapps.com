'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Globe, X } from 'lucide-react';
import { getPathLocales } from '@/lib/appLocales';
import { dismissLanguageSuggestion, languageSuggestionDismissed } from '@/lib/languageSuggestion';
import { routing } from '@/routing';

type Locale = (typeof routing.locales)[number];

/** Written in the suggested language, not the page's, so it is not in messages/. */
const COPY: Record<Locale, { text: string; action: string; close: string }> = {
  en: { text: 'This page is available in English.', action: 'View in English', close: 'Close' },
  he: { text: 'הדף הזה זמין בעברית.', action: 'מעבר לעברית', close: 'סגירה' },
  de: { text: 'Diese Seite gibt es auch auf Deutsch.', action: 'Auf Deutsch ansehen', close: 'Schließen' },
  es: { text: 'Esta página está disponible en español.', action: 'Ver en español', close: 'Cerrar' },
  it: { text: 'Questa pagina è disponibile in italiano.', action: 'Vedi in italiano', close: 'Chiudi' },
  pt: { text: 'Esta página está disponível em português.', action: 'Ver em português', close: 'Fechar' },
  ru: { text: 'Эта страница доступна на русском языке.', action: 'Открыть на русском', close: 'Закрыть' },
  fr: { text: 'Cette page est disponible en français.', action: 'Voir en français', close: 'Fermer' },
  ja: { text: 'このページは日本語でご覧いただけます。', action: '日本語で表示', close: '閉じる' },
  ko: { text: '이 페이지는 한국어로도 제공됩니다.', action: '한국어로 보기', close: '닫기' },
  ar: { text: 'هذه الصفحة متاحة بالعربية.', action: 'عرض بالعربية', close: 'إغلاق' },
  zh: { text: '本页面提供中文版。', action: '查看中文版', close: '关闭' },
};

/** Offers the visitor's browser language when this page has it. Never redirects. */
export default function LanguageSuggestion() {
  const locale = useLocale();
  const pathname = usePathname();
  const [suggestion, setSuggestion] = useState<{ locale: Locale; href: string } | null>(null);

  useEffect(() => {
    setSuggestion(null);
    if (languageSuggestionDismissed()) return;

    const path = pathname.replace(new RegExp(`^/(${routing.locales.join('|')})(?=/|$)`), '').replace(/^\/$/, '');
    const available = getPathLocales(path, routing.locales);
    const match = (navigator.languages ?? [navigator.language])
      .map((tag) => tag.toLowerCase().split('-')[0].replace(/^iw$/, 'he'))
      .map((lang) => available.find((l) => l === lang))
      .find(Boolean);
    if (!match || match === locale) return;

    const prefix = match === routing.defaultLocale ? '' : `/${match}`;
    setSuggestion({ locale: match, href: `${prefix}${path}` || '/' });
  }, [locale, pathname]);

  if (!suggestion) return null;
  const copy = COPY[suggestion.locale];

  return (
    <div
      role="region"
      aria-label={copy.action}
      data-nosnippet
      lang={suggestion.locale}
      dir={suggestion.locale === 'he' || suggestion.locale === 'ar' ? 'rtl' : 'ltr'}
      className="relative z-[80] flex items-center justify-center gap-x-3 border-b border-indigo-400/30 bg-indigo-950 ps-3 pe-12 py-2 text-sm text-indigo-100"
    >
      <Globe className="hidden sm:block w-4 h-4 shrink-0 text-blue-400" aria-hidden />
      <p>
        {copy.text}{' '}
        {/* Plain link: a full load sets <html lang> and dir for the new language. */}
        <a
          href={suggestion.href}
          className="inline-block font-semibold text-sky-200 underline underline-offset-2 hover:text-white"
        >
          {copy.action}
        </a>
      </p>
      <button
        type="button"
        aria-label={copy.close}
        onClick={() => {
          dismissLanguageSuggestion();
          setSuggestion(null);
        }}
        className="absolute end-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-indigo-200 hover:bg-indigo-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <X className="w-4 h-4" aria-hidden />
      </button>
    </div>
  );
}
