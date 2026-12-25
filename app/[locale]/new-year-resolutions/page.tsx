import Link from 'next/link';
import { seoTitle, seoDescription } from '@/lib/productSeo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { HelpCircle } from 'lucide-react';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates } from '@/lib/hreflang';
import { localePrefix } from '@/lib/localePath';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import StoreDownloadBadges from '@/components/StoreDownloadBadges';

/** All 12 locales. Seasonal: refresh the year in the copy each December. */
const PATH = '/new-year-resolutions';
const PUBLISHED = '2026-12-17';
const OG_IMAGE = '/images/timesince/promo-google-1200x628.png';

type Params = Promise<{ locale: string }>;
type ResolutionApp = { key: string; path: string; heading: string; text: string; bullets: string[] };
type FaqItem = { question: string; answer: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'newYear' });
  const url = buildCanonical(locale, PATH);
  return {
    title: { absolute: seoTitle(t('metaTitle')) },
    description: seoDescription(t('metaDescription')),
    alternates: { canonical: url, languages: buildLanguageAlternates(PATH) },
    openGraph: {
      type: 'article',
      url,
      siteName: 'Zuki Apps',
      title: seoTitle(t('metaTitle')),
      description: seoDescription(t('metaDescription')),
      images: [{ url: OG_IMAGE }],
    },
    twitter: { card: 'summary_large_image', title: seoTitle(t('metaTitle')), description: seoDescription(t('metaDescription')), images: [OG_IMAGE] },
  };
}

export default async function NewYearResolutionsPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'newYear' });
  const tRoot = await getTranslations({ locale });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const url = buildCanonical(locale, PATH);
  const plan = t.raw('plan') as string[];
  const apps = t.raw('apps') as ResolutionApp[];
  const faq = t.raw('faq') as FaqItem[];

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: t('title'),
      description: t('metaDescription'),
      inLanguage: locale,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      mainEntityOfPage: url,
      image: `https://zukiapps.com${OG_IMAGE}`,
      author: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
      publisher: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: t('labels.plan'),
      step: plan.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t('labels.apps'),
      itemListElement: apps.map((app, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: app.heading,
        url: buildCanonical(locale, app.path),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: t('title'), path: PATH },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <article className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{t('title')}</h1>
            <p className="text-sm text-gray-500 mb-6">
              {t('labels.updated')} <time dateTime={PUBLISHED}>{PUBLISHED}</time>
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{t('intro')}</p>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-sky-800 mb-4">{t('labels.plan')}</h2>
              <ol className="list-decimal ps-6 space-y-2 text-gray-800">
                {plan.map((step) => (
                  <li key={step} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            </section>

            <h2 className="text-2xl font-bold text-sky-800 mb-4">{t('labels.apps')}</h2>
            {apps.map((app) => (
              <section key={app.key} className="mb-8 rounded-xl border border-gray-200 p-5 md:p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{app.heading}</h3>
                <p className="text-gray-700 leading-relaxed mb-3">{app.text}</p>
                <ul className="list-disc ps-6 space-y-1 text-gray-800 mb-5">
                  {app.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <StoreDownloadBadges
                  appStoreUrl={tRoot(`${app.key}.download.appStoreUrl`)}
                  googlePlayUrl={tRoot(`${app.key}.download.googlePlayUrl`)}
                  appStoreAlt={tRoot(`${app.key}.download.appStoreAlt`)}
                  googlePlayAlt={tRoot(`${app.key}.download.googlePlayAlt`)}
                  fallbackBorderClass="border-sky-600/30"
                  utmContent={`new-year-${app.path.slice(1)}`}
                />
                <Link href={`${localePrefix(locale)}${app.path}`} className="mt-4 inline-block text-sky-700 hover:underline">
                  {t('labels.appPage')}
                </Link>
              </section>
            ))}

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-sky-800 mb-4">{t('labels.faq')}</h2>
              <div className="space-y-4">
                {faq.map((item) => (
                  <div key={item.question} className="rounded-lg border border-gray-200 p-5">
                    <h3 className="flex items-start gap-2 text-lg font-semibold text-gray-900 mb-2">
                      <HelpCircle className="w-5 h-5 text-sky-600 flex-shrink-0 mt-1" aria-hidden="true" />
                      {item.question}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl bg-gray-900 p-6 text-center text-white">
              <h2 className="text-2xl font-bold mb-2">{t('labels.ctaTitle')}</h2>
              <p className="text-gray-300">{t('labels.ctaText')}</p>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
