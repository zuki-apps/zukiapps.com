'use client';
import { localePrefix, localePath } from '@/lib/localePath';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowLeft, Mail, Rocket, CheckCircle2 } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';
import AppIconFrame from '@/components/AppIconFrame';
import PromoMascotStill from '@/components/PromoMascotStill';
import StoreDownloadBadges from '@/components/StoreDownloadBadges';
import StarBackground from '@/components/StarBackground';
import ProductMarketingSections from '@/components/ProductMarketingSections';
import { DownloadStoreFab } from '@/lib/lazyProductComponents';

export default function ToldyaPage() {
  const t = useTranslations('toldya');
  const locale = useLocale();
  const pilotHighlights = (t.raw('pilot.highlights') as string[] | undefined) ?? [];

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        <StarBackground />

        <div className="max-w-7xl mx-auto px-4 pt-4 flex justify-end relative z-50">
          <LanguageSwitcher />
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-4 flex items-center justify-between relative z-10">
          <Link
            href={localePath(locale)}
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            {t('back')}
          </Link>
          <Link href={localePath(locale)} className="flex items-center">
            <Logo size="sm" />
          </Link>
        </div>

        <section className="py-16 px-4 relative z-10" id="download">
          <div className="max-w-2xl mx-auto text-center">
            <AppIconFrame
              src="/images/toldya-icon.webp?v=8"
              alt={t('hero.title')}
              sizes="(max-width: 768px) 96px, 128px"
              priority
              className="mx-auto mb-8"
              boxClassName="w-24 h-24 md:w-32 md:h-32"
              frameClassName="rounded-2xl overflow-hidden shadow-2xl ring-2 ring-emerald-400/40 bg-gradient-to-br from-emerald-950/90 via-slate-950 to-slate-950"
            />

            <div className="inline-flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
              <Rocket className="w-4 h-4" aria-hidden />
              {t('pilot.badge')}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
              {t('hero.h1')}
            </h1>
            <p className="text-xl text-gray-300 mb-2">{t('hero.subtitle')}</p>
            <p className="text-gray-400 mb-8 leading-relaxed">{t('hero.description')}</p>
            <div className="mb-8">
              <StoreDownloadBadges
                appStoreUrl={t('download.appStoreUrl')}
                googlePlayUrl={t('download.googlePlayUrl')}
                appStoreAlt={t('download.appStoreAlt')}
                googlePlayAlt={t('download.googlePlayAlt')}
                utmContent="toldya"
              />
            </div>
            <PromoMascotStill slug="toldya" alt={t('hero.title')} />

            <div className="card-twilight text-start mb-8">
              <h2 className="text-2xl font-extrabold text-white mb-3 text-center">{t('pilot.title')}</h2>
              <p className="text-gray-300 text-center leading-relaxed mb-4">{t('pilot.message')}</p>
              <p className="text-sm text-emerald-300/90 text-center font-semibold mb-6">{t('pilot.inviteNote')}</p>
              {pilotHighlights.length > 0 && (
                <ul className="space-y-2 text-sm text-gray-400">
                  {pilotHighlights.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mb-10">
              <StoreDownloadBadges
                appStoreUrl={t('download.appStoreUrl')}
                googlePlayUrl={t('download.googlePlayUrl')}
                appStoreAlt={t('download.appStoreAlt')}
                googlePlayAlt={t('download.googlePlayAlt')}
                utmContent="toldya"
              />
            </div>

            <nav
              className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm"
              aria-label="Legal and support"
            >
              <Link
                href={`${localePrefix(locale)}/toldya/privacy`}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {t('legalNav.privacy')}
              </Link>
              <span className="text-slate-600 hidden sm:inline" aria-hidden>
                |
              </span>
              <Link
                href={`${localePrefix(locale)}/toldya/terms`}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {t('legalNav.terms')}
              </Link>
              <span className="text-slate-600 hidden sm:inline" aria-hidden>
                |
              </span>
              <Link
                href={`${localePrefix(locale)}/toldya/community`}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {t('legalNav.community')}
              </Link>
              <span className="text-slate-600 hidden sm:inline" aria-hidden>
                |
              </span>
              <Link
                href={`${localePrefix(locale)}/toldya/child-safety`}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {t('legalNav.childSafety')}
              </Link>
              <span className="text-slate-600 hidden sm:inline" aria-hidden>
                |
              </span>
              <Link
                href={`${localePrefix(locale)}/toldya/delete-account`}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {t('legalNav.deleteAccount')}
              </Link>
              <span className="text-slate-600 hidden sm:inline" aria-hidden>
                |
              </span>
              <Link
                href={`${localePrefix(locale)}/toldya/support`}
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden />
                {t('legalNav.contact')}
              </Link>
            </nav>
          </div>
        </section>

        <ProductMarketingSections namespace="toldya" slug="toldya" accent="emerald" hasSupportPage showPromoMascot={false} />

        <DownloadStoreFab
          accent="emerald"
          appStoreUrl={t('download.appStoreUrl')}
          googlePlayUrl={t('download.googlePlayUrl')}
          appStoreAlt={t('download.appStoreAlt')}
          googlePlayAlt={t('download.googlePlayAlt')}
          utmContent="toldya"
        />
      </div>
    </>
  );
}
