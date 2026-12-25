import Link from 'next/link';
import { seoTitle, seoDescription } from '@/lib/productSeo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, openGraphLocale } from '@/lib/hreflang';
import { localePath, localePrefix } from '@/lib/localePath';
import { HOME_APP_ICON_WEBP } from '@/lib/homeAppIcons';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import { FaqStructuredData } from '@/components/FaqHowToStructuredData';
import DayCountCalculator from '@/components/DayCountCalculator';
import StoreDownloadBadges from '@/components/StoreDownloadBadges';
import RelatedTools from '@/components/RelatedTools';
import StarBackground from '@/components/StarBackground';
import AndroidAppBanner from '@/components/AndroidAppBanner';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';

/** Free web tool for Time Since (growth plan 2.5). Date maths: lib/dateDiff.ts. */
const PATH = '/timesince/days-since-calculator';

type Params = Promise<{ locale: string }>;
type FaqItem = { question: string; answer: string };
type FormatItem = { name: string; example: string; text: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'timeSince.calculator' });
  const url = buildCanonical(locale, PATH);
  return {
    title: seoTitle(t('metaTitle')),
    description: seoDescription(t('metaDescription')),
    alternates: { canonical: url, languages: buildLanguageAlternates(PATH) },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Zuki Apps',
      locale: openGraphLocale(locale),
      title: seoTitle(t('metaTitle')),
      description: seoDescription(t('metaDescription')),
      // Setting openGraph here replaces the inherited Time Since card, so name it again.
      images: [{ url: '/timesince/opengraph-image', width: 1200, height: 630, type: 'image/png' }],
    },
    twitter: { card: 'summary_large_image', title: seoTitle(t('metaTitle')), description: t('metaDescription') },
  };
}

export default async function DaysSinceCalculatorPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'timeSince.calculator' });
  const tApp = await getTranslations({ locale, namespace: 'timeSince' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const rtl = locale === 'he' || locale === 'ar';
  const appHref = `${localePrefix(locale)}/timesince`;

  const steps = t.raw('howTo.steps') as string[];
  const formats = t.raw('guide.items') as FormatItem[];
  const appItems = t.raw('app.items') as string[];
  const faqItems = t.raw('faq.items') as FaqItem[];

  const webApp = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t('title'),
    url: buildCanonical(locale, PATH),
    description: t('metaDescription'),
    inLanguage: locale,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any (web browser)',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
  };

  return (
    <>
      <script
        id="timesince-calculator-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }}
      />
      <FaqStructuredData id="timesince-calculator-faq-ld" items={faqItems} />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: 'Time Since', path: '/timesince' },
          { name: t('breadcrumb'), path: PATH },
        ]}
      />
      <div className="min-h-screen relative overflow-hidden">
        <StarBackground />
        <AndroidAppBanner
          appName="Time Since"
          iconSrc={HOME_APP_ICON_WEBP['timesince']}
          googlePlayUrl={tApp('download.googlePlayUrl')}
          ctaLabel={tCommon('appBanner.cta')}
          closeLabel={tCommon('appBanner.close')}
          utmContent="days-since-calculator"
        />

        <div className="max-w-7xl mx-auto px-4 pt-4 flex justify-end relative z-50">
          <LanguageSwitcher />
        </div>

        <div className="max-w-4xl mx-auto px-4 pt-4 flex items-center justify-between relative z-10">
          <Link
            href={appHref}
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" aria-hidden />
            {t('openApp')}
          </Link>
          <Link href={localePath(locale)} className="flex items-center">
            <Logo size="sm" />
          </Link>
        </div>

        <main className={`max-w-4xl mx-auto px-4 py-10 relative z-10 ${rtl ? 'text-right' : ''}`}>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
            {t('title')}
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-3xl">{t('intro')}</p>

          <DayCountCalculator mode="since" namespace="timeSince.calculator.tool" accent="orange" otherHref={`${localePrefix(locale)}/eventtick/countdown-calculator`} />

          <section className="mt-14" aria-labelledby="converter-howto">
            <h2 id="converter-howto" className="text-2xl md:text-3xl font-bold text-white mb-5">
              {t('howTo.title')}
            </h2>
            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-4 text-gray-300">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-orange-500/20 text-orange-300 font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14" aria-labelledby="converter-formats">
            <h2 id="converter-formats" className="text-2xl md:text-3xl font-bold text-white mb-5">
              {t('guide.title')}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {formats.map((f) => (
                <div key={f.name} className="rounded-xl bg-gray-900/70 border border-gray-800 p-5">
                  <h3 className="text-lg font-semibold text-orange-300 mb-1">{f.name}</h3>
                  <p dir="ltr" className="font-mono text-sm text-white mb-2 text-start">
                    {f.example}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            className="mt-14 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-orange-500/30 p-6 md:p-8"
            aria-labelledby="converter-app"
          >
            <div className="flex items-start gap-4 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_APP_ICON_WEBP['timesince']}
                alt=""
                width={64}
                height={64}
                className="w-16 h-16 rounded-[22%] shadow-lg"
                loading="lazy"
              />
              <div>
                <h2 id="converter-app" className="text-2xl font-bold text-white">
                  {t('app.title')}
                </h2>
                <p className="text-gray-300 mt-1">{t('app.text')}</p>
              </div>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2 mb-6">
              {appItems.map((item) => (
                <li key={item} className="flex items-start gap-2 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-400 mb-4">{t('app.cta')}</p>
            <StoreDownloadBadges
              appStoreUrl={tApp('download.appStoreUrl')}
              googlePlayUrl={tApp('download.googlePlayUrl')}
              appStoreAlt={tApp('download.appStoreAlt')}
              googlePlayAlt={tApp('download.googlePlayAlt')}
              utmContent="days-since-calculator"
            />
            <Link href={appHref} className="mt-4 inline-block text-orange-300 hover:text-orange-200 underline">
              Time Since
            </Link>
          </section>

          <RelatedTools locale={locale} currentPath={PATH} />

          <section className="mt-14" aria-labelledby="converter-faq">
            <h2 id="converter-faq" className="text-2xl md:text-3xl font-bold text-white mb-5">
              {t('faq.title')}
            </h2>
            <div className="space-y-3">
              {faqItems.map((item) => (
                <details key={item.question} className="rounded-xl bg-gray-900/70 border border-gray-800 p-5 group">
                  <summary className="cursor-pointer font-semibold text-white list-none flex justify-between gap-4">
                    {item.question}
                    <span className="text-orange-400 group-open:rotate-45 transition-transform" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-gray-300 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
