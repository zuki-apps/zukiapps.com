import { localePrefix } from '@/lib/localePath';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import CookieSettingsButton from '@/components/CookieSettingsButton';

/** Site-wide legal / accessibility strip under every page. */
export default async function SiteLegalStrip({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'common' });
  const tHome = await getTranslations({ locale, namespace: 'home' });
  const isRtl = locale === 'he' || locale === 'ar';

  const linkClass =
    'text-indigo-100 hover:text-white underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400';

  return (
    <nav
      aria-label={t('siteLegalNav')}
      className="relative z-20 border-t border-indigo-500/25 bg-indigo-950/90 px-4 py-3 text-center text-sm"
    >
      <ul
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
      >
        <li>
          <Link href={`${localePrefix(locale)}/about`} prefetch={false} className={linkClass}>
            {tHome('footer.about')}
          </Link>
        </li>
        <li className="text-slate-500" aria-hidden>
          |
        </li>
        <li>
          <Link href={`${localePrefix(locale)}/tools`} prefetch={false} className={linkClass}>
            {t('freeTools')}
          </Link>
        </li>
        <li className="text-slate-500" aria-hidden>
          |
        </li>
        <li>
          <Link href={`${localePrefix(locale)}/privacy`} prefetch={false} className={linkClass}>
            {t('privacyShort')}
          </Link>
        </li>
        <li className="text-slate-500" aria-hidden>
          |
        </li>
        <li>
          <Link href={`${localePrefix(locale)}/dsa-compliance`} prefetch={false} className={linkClass}>
            {t('dsaCompliance')}
          </Link>
        </li>
        <li className="text-slate-500" aria-hidden>
          |
        </li>
        <li>
          <Link href={`${localePrefix(locale)}/accessibility`} prefetch={false} className={linkClass}>
            {t('accessibility')}
          </Link>
        </li>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
          <>
            <li className="text-slate-500" aria-hidden>
              |
            </li>
            <li>
              <CookieSettingsButton className={linkClass} />
            </li>
          </>
        ) : null}
      </ul>
    </nav>
  );
}
