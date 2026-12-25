import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates } from '@/lib/hreflang';
import { localePrefix } from '@/lib/localePath';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import { HUSH_GALLERY_GUIDES_OG_IMAGE, HUSH_GALLERY_GUIDES_PATH, HUSH_GALLERY_GUIDE_SLUGS } from '@/lib/hushGalleryGuides';

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'hushGallery.guides' });
  const url = buildCanonical(locale, HUSH_GALLERY_GUIDES_PATH);
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: { canonical: url, languages: buildLanguageAlternates(HUSH_GALLERY_GUIDES_PATH) },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Zuki Apps',
      title: t('metaTitle'),
      description: t('metaDescription'),
      images: [{ url: HUSH_GALLERY_GUIDES_OG_IMAGE }],
    },
  };
}

export default async function HushGalleryGuidesPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'hushGallery.guides' });
  const tApp = await getTranslations({ locale, namespace: 'hushGallery' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('title'),
    itemListElement: HUSH_GALLERY_GUIDE_SLUGS.map((slug, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t(`items.${slug}.title`),
      url: buildCanonical(locale, `${HUSH_GALLERY_GUIDES_PATH}/${slug}`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: tApp('hero.title'), path: '/hush-gallery' },
          { name: t('labels.guides'), path: HUSH_GALLERY_GUIDES_PATH },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-50 to-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm">
            <Link href={`${localePrefix(locale)}/hush-gallery`} className="text-purple-700 hover:underline">
              {tApp('hero.title')}
            </Link>
          </nav>
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('title')}</h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{t('intro')}</p>
            <ul className="space-y-4">
              {HUSH_GALLERY_GUIDE_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`${localePrefix(locale)}${HUSH_GALLERY_GUIDES_PATH}/${slug}`}
                    className="block rounded-lg border border-gray-200 p-5 hover:shadow-lg transition-shadow"
                  >
                    <h2 className="text-xl font-semibold text-purple-700 mb-1">{t(`items.${slug}.title`)}</h2>
                    <p className="text-gray-700">{t(`items.${slug}.metaDescription`)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
