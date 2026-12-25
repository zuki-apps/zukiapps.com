import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { HelpCircle } from 'lucide-react';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates } from '@/lib/hreflang';
import { localePrefix } from '@/lib/localePath';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import StoreDownloadBadges from '@/components/StoreDownloadBadges';
import {
  HUSH_GALLERY_GUIDES_OG_IMAGE,
  HUSH_GALLERY_GUIDES_PATH,
  HUSH_GALLERY_GUIDES_PUBLISHED,
  HUSH_GALLERY_GUIDE_SLUGS,
  isHushGalleryGuideSlug,
  type Guide,
} from '@/lib/hushGalleryGuides';

type Params = Promise<{ locale: string; guide: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return HUSH_GALLERY_GUIDE_SLUGS.map((guide) => ({ guide }));
}

async function loadGuide(locale: string, slug: string) {
  if (!routing.locales.includes(locale as never) || !isHushGalleryGuideSlug(slug)) notFound();
  const t = await getTranslations({ locale, namespace: 'hushGallery.guides' });
  return { t, guide: t.raw(`items.${slug}`) as Guide, path: `${HUSH_GALLERY_GUIDES_PATH}/${slug}` };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, guide: slug } = await params;
  const { guide, path } = await loadGuide(locale, slug);
  const url = buildCanonical(locale, path);
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: url, languages: buildLanguageAlternates(path) },
    openGraph: {
      type: 'article',
      url,
      siteName: 'Zuki Apps',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [{ url: HUSH_GALLERY_GUIDES_OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [HUSH_GALLERY_GUIDES_OG_IMAGE],
    },
  };
}

export default async function HushGalleryGuidePage({ params }: { params: Params }) {
  const { locale, guide: slug } = await params;
  const { t, guide, path } = await loadGuide(locale, slug);
  const tApp = await getTranslations({ locale, namespace: 'hushGallery' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const url = buildCanonical(locale, path);
  const others = HUSH_GALLERY_GUIDE_SLUGS.filter((s) => s !== slug);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      inLanguage: locale,
      datePublished: HUSH_GALLERY_GUIDES_PUBLISHED,
      dateModified: HUSH_GALLERY_GUIDES_PUBLISHED,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
      publisher: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
      about: { '@type': 'SoftwareApplication', name: 'Hush Gallery', url: buildCanonical(locale, '/hush-gallery') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: guide.title,
      description: guide.intro,
      step: guide.sections
        .filter((section) => section.steps?.length)
        .map((section) => ({
          '@type': 'HowToSection',
          name: section.heading,
          itemListElement: section.steps!.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
        })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: tApp('hero.title'), path: '/hush-gallery' },
          { name: t('labels.guides'), path: HUSH_GALLERY_GUIDES_PATH },
          { name: guide.title, path },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-50 to-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
            <Link href={`${localePrefix(locale)}/hush-gallery`} className="text-purple-700 hover:underline">
              {tApp('hero.title')}
            </Link>
            <span className="mx-2" aria-hidden="true">›</span>
            <Link href={`${localePrefix(locale)}${HUSH_GALLERY_GUIDES_PATH}`} className="text-purple-700 hover:underline">
              {t('labels.guides')}
            </Link>
          </nav>

          <article className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{guide.title}</h1>
            <p className="text-sm text-gray-500 mb-6">
              {t('labels.updated')}{' '}
              <time dateTime={HUSH_GALLERY_GUIDES_PUBLISHED}>{HUSH_GALLERY_GUIDES_PUBLISHED}</time>
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{guide.intro}</p>

            {guide.sections.map((section) => (
              <section key={section.heading} className="mb-8">
                <h2 className="text-2xl font-bold text-purple-700 mb-4">{section.heading}</h2>
                {section.steps?.length ? (
                  <ol className="list-decimal ps-6 space-y-2 text-gray-800 mb-4">
                    {section.steps.map((step) => (
                      <li key={step} className="leading-relaxed">{step}</li>
                    ))}
                  </ol>
                ) : null}
                {section.bullets?.length ? (
                  <ul className="list-disc ps-6 space-y-2 text-gray-800 mb-4">
                    {section.bullets.map((item) => (
                      <li key={item} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.paragraphs?.map((text) => (
                  <p key={text} className="text-gray-700 leading-relaxed mb-3">{text}</p>
                ))}
              </section>
            ))}

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-purple-700 mb-4">{t('labels.faq')}</h2>
              <div className="space-y-4">
                {guide.faq.map((item) => (
                  <div key={item.question} className="rounded-lg border border-gray-200 p-5">
                    <h3 className="flex items-start gap-2 text-lg font-semibold text-gray-900 mb-2">
                      <HelpCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" aria-hidden="true" />
                      {item.question}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl bg-gray-900 p-6 text-center text-white">
              <h2 className="text-2xl font-bold mb-2">{t('labels.ctaTitle')}</h2>
              <p className="text-gray-300 mb-5">{t('labels.ctaText')}</p>
              <StoreDownloadBadges
                appStoreUrl={tApp('download.appStoreUrl')}
                googlePlayUrl={tApp('download.googlePlayUrl')}
                appStoreAlt={tApp('download.appStoreAlt')}
                googlePlayAlt={tApp('download.googlePlayAlt')}
                fallbackBorderClass="border-purple-600/30"
                utmContent={`hush-gallery-guide-${slug}`}
              />
              <Link href={`${localePrefix(locale)}/hush-gallery`} className="mt-5 inline-block text-purple-300 hover:text-white underline">
                {t('labels.appPage')}
              </Link>
            </section>
          </article>

          <nav aria-labelledby="more-guides" className="mt-8">
            <h2 id="more-guides" className="text-xl font-bold text-gray-900 mb-4">{t('labels.more')}</h2>
            <ul className="grid gap-3 md:grid-cols-3">
              {others.map((other) => (
                <li key={other}>
                  <Link
                    href={`${localePrefix(locale)}${HUSH_GALLERY_GUIDES_PATH}/${other}`}
                    className="block h-full rounded-lg bg-white p-4 border border-gray-200 hover:shadow-lg transition-shadow text-purple-700 font-semibold"
                  >
                    {t(`items.${other}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
