'use client';

import { useTranslations } from 'next-intl';

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/** Reopens the analytics choice after the first visit. */
export default function CookieSettingsButton({ className }: { className: string }) {
  const t = useTranslations('common.cookies');
  if (!measurementId) return null;

  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event('zuki-open-cookie-settings'))}
    >
      {t('settings')}
    </button>
  );
}
