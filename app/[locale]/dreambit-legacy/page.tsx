'use client';
import { localePrefix, localePath } from '@/lib/localePath';

import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import {
  ArrowLeft,
  Archive,
  Camera,
  ImageIcon,
  MapPinned,
  Trophy,
  ScanSearch,
  Smartphone
} from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import DreambitArchiveStructuredData from '@/components/DreambitArchiveStructuredData';
import PressMentions from '@/components/PressMentions';
import UpdateStarAward from '@/components/UpdateStarAward';
import { FaqStructuredData } from '@/components/FaqHowToStructuredData';
import { HUSH_GALLERY_PRESS } from '@/lib/hushGalleryPress';
import { DREAMBIT_PRESS, DREAMBIT_PRESS_APPS } from '@/lib/dreambitPress';
import {
  UPDATESTAR_WHISTLE_CAMERA_LEGACY,
  WHISTLE_CAMERA_PRESS,
} from '@/lib/whistleCameraPress';

const ARCHIVE_PRESS = [
  WHISTLE_CAMERA_PRESS[0],
  { name: 'Android Authority — Whistle Camera', href: WHISTLE_CAMERA_PRESS[1].href },
  WHISTLE_CAMERA_PRESS.find((item) => item.name === 'Geektime')!,
  { name: 'Android Authority — Hush Gallery', href: HUSH_GALLERY_PRESS[0].href },
] as const;

/** "2014-03-16" → "Mar 16, 2014"; "2014-01" → "Jan 2014"; "2014" stays. */
function pressDate(date: string, locale: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!m) return String(y);
  const opts: Intl.DateTimeFormatOptions = d
    ? { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
    : { year: 'numeric', month: 'short', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(locale, opts).format(new Date(Date.UTC(y, m - 1, d || 1)));
}

const PRESS_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'DreamBit Apps press coverage (2014)',
  itemListElement: DREAMBIT_PRESS.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Article',
      headline: item.title,
      url: item.url,
      datePublished: item.date,
      inLanguage: item.lang,
      publisher: { '@type': 'Organization', name: item.outlet },
      ...(item.author ? { author: { '@type': 'Person', name: item.author } } : {}),
      about: { '@type': 'Organization', name: 'DreamBit Apps' },
    },
  })),
};

const APP_KEYS = [
  'hushGallery',
  'whistleCamera',
  'navigUp',
  'worldCup2014',
  'trickyRooms',
  'flipLight'
] as const;

const LARGE_RASTER_ICON_KEYS = new Set<(typeof APP_KEYS)[number]>([
  'hushGallery',
  'whistleCamera',
  'navigUp',
  'worldCup2014',
  'trickyRooms',
  'flipLight'
]);

const APP_ICONS: Record<(typeof APP_KEYS)[number], ReactNode> = {
  hushGallery: <ImageIcon className="w-8 h-8 text-violet-300" aria-hidden />,
  whistleCamera: <Camera className="w-8 h-8 text-amber-300" aria-hidden />,
  navigUp: <MapPinned className="w-8 h-8 text-sky-300" aria-hidden />,
  worldCup2014: <Trophy className="w-8 h-8 text-emerald-300" aria-hidden />,
  trickyRooms: <ScanSearch className="w-8 h-8 text-rose-300" aria-hidden />,
  flipLight: <Smartphone className="w-8 h-8 text-orange-300" aria-hidden />
};

export default function DreambitLegacyPage() {
  const t = useTranslations('dreambitLegacy');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const faqItems =
    (t.has('faq.items')
      ? (t.raw('faq.items') as { question: string; answer: string }[])
      : []);

  return (
    <>
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: t('hero.title'), path: '/dreambit-legacy' }
        ]}
      />
      <DreambitArchiveStructuredData
        locale={locale}
        archiveName={t('hero.title')}
        archiveDescription={t('meta.description')}
        items={APP_KEYS.map((key) => ({
          title: t(`apps.${key}.title`),
          googlePlayUrl: t(`playUrls.${key}`),
        }))}
      />
      {faqItems.length > 0 ? (
        <FaqStructuredData id="dreambit-legacy-faq-ld" items={faqItems} />
      ) : null}
      <script
        id="dreambit-legacy-press-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRESS_LD) }}
      />
      <div className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 z-0" aria-hidden="true">
          <div className="absolute inset-0 twilight-sky-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-4 flex justify-end relative z-50">
          <LanguageSwitcher />
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-2 flex items-center justify-between relative z-10">
          <Link
            href={localePath(locale)}
            className="inline-flex items-center gap-2 text-amber-300/90 hover:text-amber-200 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            {t('nav.backHome')}
          </Link>
          <Link href={localePath(locale)} className="flex items-center">
            <Logo size="sm" />
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 pb-16 pt-8">
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/70 border border-amber-400/30 text-amber-200/90 text-sm font-semibold mb-6">
              <Archive className="w-4 h-4" aria-hidden />
              {t('hero.badge')}
            </div>
            <div className="mx-auto mb-8 w-full max-w-xl">
              <Image
                src="/images/dreambit-applications-logo.webp"
                alt={t('hero.logoAlt')}
                width={1024}
                height={500}
                className="w-full h-auto rounded-2xl ring-1 ring-cyan-400/25 shadow-2xl"
                sizes="(max-width: 576px) 100vw, 576px"
                priority
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-indigo-100/85 max-w-2xl mx-auto mb-4">{t('hero.subtitle')}</p>
            <p className="text-sm text-amber-200/90 max-w-2xl mx-auto mb-3 rounded-xl border border-amber-500/25 bg-amber-950/20 px-4 py-3">
              {t('hero.unmaintained')}
            </p>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto">{t('hero.brandNote')}</p>
            <PressMentions
              className="mt-6"
              heading={t('hero.pressHeading')}
              disclaimer={t('hero.pressNote')}
              items={ARCHIVE_PRESS}
            />
            <UpdateStarAward
              className="mt-6"
              heading={t('hero.awardHeading')}
              body={t('hero.awardBody')}
              quote={t('hero.awardQuote')}
              attribution={t('hero.awardAttribution')}
              href={UPDATESTAR_WHISTLE_CAMERA_LEGACY}
              linkLabel={t('hero.awardLinkLabel')}
              logoAlt={t('hero.awardLogoAlt')}
            />
            <figure className="mt-8 mb-2">
              <Image
                src="/images/zuki-apps-facebook-cover.webp"
                alt={t('hero.coverAlt')}
                width={1640}
                height={624}
                className="w-full h-auto rounded-2xl ring-1 ring-white/10 shadow-2xl"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
              <figcaption className="mt-3 text-sm text-slate-400">
                {t('hero.coverCaption')}
              </figcaption>
            </figure>
          </header>

          <section className="mb-12 max-w-3xl mx-auto text-start">
            <h2 className="text-2xl font-extrabold text-white mb-4 text-center">
              {t('history.title')}
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">{t('history.body')}</p>
            <p className="text-slate-400 text-sm mb-3">{t('currentApps.body')}</p>
            <p className="text-center">
              <Link
                href={localePath(locale)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-violet-600/90 hover:bg-violet-500 text-white text-sm font-semibold transition-colors"
              >
                {t('currentApps.cta')}
              </Link>
            </p>
          </section>

          <section className="mb-12 max-w-3xl mx-auto text-start" aria-labelledby="dreambit-legacy-press">
            <h2 id="dreambit-legacy-press" className="text-2xl font-extrabold text-white mb-3 text-center">
              {t('press.title')}
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 text-center">{t('press.intro')}</p>
            {DREAMBIT_PRESS_APPS.map((app) => (
              <div key={app} className="mb-6">
                <h3 className="text-lg font-bold text-amber-200 mb-2">{t(`press.apps.${app}`)}</h3>
                <ul className="space-y-2">
                  {DREAMBIT_PRESS.filter((item) => item.app === app).map((item) => (
                    <li key={item.url} className="rounded-xl border border-indigo-400/20 bg-indigo-950/40 px-4 py-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        lang={item.lang}
                        dir="auto"
                        className="font-semibold text-violet-200 hover:text-white underline underline-offset-2"
                      >
                        {item.title}
                      </a>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.outlet}
                        {item.author ? ` · ${t('press.by')} ${item.author}` : ''}
                        {' · '}
                        <time dateTime={item.date}>{pressDate(item.date, locale)}</time>
                        {' · '}
                        {item.archived ? t('press.archived') : t('press.live')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <p className="text-center text-slate-400 text-sm mb-6">{t('legalLinksIntro')}</p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link
              href={`${localePrefix(locale)}/dreambit-legacy/privacy`}
              className="text-violet-300 hover:text-violet-200 underline text-sm font-semibold"
            >
              {t('nav.privacy')}
            </Link>
            <span className="text-slate-600">|</span>
            <Link
              href={`${localePrefix(locale)}/dreambit-legacy/terms`}
              className="text-violet-300 hover:text-violet-200 underline text-sm font-semibold"
            >
              {t('nav.terms')}
            </Link>
          </div>

          <h2 className="text-2xl font-extrabold text-white mb-6 text-center">{t('appsTitle')}</h2>
          <ul className="space-y-5">
            {APP_KEYS.map((key) => {
              const playUrl = t(`playUrls.${key}`).trim();
              const hasPlay = playUrl.startsWith('http');
              return (
                <li
                  key={key}
                  className="card-twilight !mb-0 flex flex-col sm:flex-row sm:items-stretch gap-4 p-6 md:p-8"
                >
                  <div className="flex-shrink-0 flex items-start justify-center sm:justify-start pt-1">
                    <div
                      className={`relative rounded-2xl overflow-hidden border-2 border-indigo-400/30 bg-gradient-to-br from-slate-950 via-indigo-950/90 to-slate-950 shadow-lg ring-1 ring-white/10 ${
                        LARGE_RASTER_ICON_KEYS.has(key)
                          ? 'h-28 w-28 sm:h-36 sm:w-36'
                          : 'h-20 w-20 sm:h-24 sm:w-24'
                      }`}
                    >
                      {(() => {
                        const iconSrc = t(`iconImages.${key}`).trim();
                        if (iconSrc.startsWith('/')) {
                          return (
                            <Image
                              src={iconSrc}
                              alt={t(`apps.${key}.title`)}
                              fill
                              className={
                                LARGE_RASTER_ICON_KEYS.has(key)
                                  ? 'object-cover object-center scale-[1.1]'
                                  : 'object-cover object-center scale-[1.08]'
                              }
                              sizes={LARGE_RASTER_ICON_KEYS.has(key) ? '144px' : '96px'}
                            />
                          );
                        }
                        return (
                          <div className="flex h-full w-full items-center justify-center p-3">
                            {APP_ICONS[key]}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 text-start">
                    <h3 className="text-xl font-extrabold text-white mb-2">{t(`apps.${key}.title`)}</h3>
                    <p className="text-slate-300 leading-relaxed">{t(`apps.${key}.description`)}</p>
                  </div>
                  <div className="flex sm:flex-col justify-center sm:items-center gap-2 flex-shrink-0">
                    {hasPlay ? (
                      <a
                        href={playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 rounded-lg"
                        aria-label={t('googlePlayAlt')}
                      >
                        <Image
                          src="/images/google-play-badge.svg"
                          alt={t('googlePlayAlt')}
                          width={180}
                          height={54}
                          className="h-auto w-[150px] sm:w-[180px] object-contain hover:opacity-90 transition-opacity"
                        />
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-500/50 text-slate-400 text-sm font-semibold cursor-not-allowed bg-slate-900/40">
                        {t('playLinkPending')}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {faqItems.length > 0 ? (
            <section className="mt-14 max-w-3xl mx-auto" aria-labelledby="dreambit-legacy-faq">
              <h2
                id="dreambit-legacy-faq"
                className="text-2xl font-extrabold text-white mb-6 text-center"
              >
                {t('faq.title')}
              </h2>
              <div className="space-y-3">
                {faqItems.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-xl border border-indigo-400/20 bg-indigo-950/40 px-4 py-3"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-white marker:content-none">
                      {item.question}
                    </summary>
                    <p className="mt-2 text-slate-300 leading-relaxed text-sm">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
