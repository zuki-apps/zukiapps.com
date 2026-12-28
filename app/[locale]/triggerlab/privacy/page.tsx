import { localePrefix } from '@/lib/localePath';
import { seoTitle, seoDescription } from '@/lib/productSeo';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, pageRobots } from '@/lib/hreflang';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import LegalSections from '@/components/LegalSections';
import type { Metadata } from 'next';
import { appShortName } from '@/lib/appShortName';

const BODY_SECTIONS = [
  'section1',
  'section2',
  'section3',
  'section4',
  'section5',
  'section6',
  'section7',
  'section8',
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'triggerLab.privacy' });
  const tHero = await getTranslations({ locale, namespace: 'triggerLab' });

  return {
    title: seoTitle(`${t('title')} — ${appShortName(tHero, 'hero.')} | Zuki Apps`),
    description: seoDescription(t('metaDescription')),
    robots: pageRobots(locale, '/triggerlab/privacy'),
    alternates: {
      canonical: buildCanonical(locale, '/triggerlab/privacy'),
      languages: buildLanguageAlternates('/triggerlab/privacy'),
    },
  };
}

export default async function TriggerLabPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'triggerLab.privacy' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tApp = await getTranslations({ locale, namespace: 'triggerLab.hero' });
  const rtl = locale === 'he' || locale === 'ar';
  const brandName = appShortName(tApp);

  return (
    <>
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: brandName, path: '/triggerlab' },
          { name: tCommon('privacyPolicy'), path: '/triggerlab/privacy' },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-50 to-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6 flex justify-end">
            <LanguageSwitcher />
          </div>

          <div className="bg-cyan-50 rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-cyan-600">
              <p className="text-4xl font-bold text-cyan-800">{brandName}</p>
              <Link
                href={`${localePrefix(locale)}/triggerlab`}
                className="px-4 py-2 border-2 border-cyan-600 bg-white text-cyan-800 rounded-lg hover:bg-cyan-700 hover:text-white transition-colors text-sm"
              >
                {tCommon('back')}
              </Link>
            </div>

            <div className={rtl ? 'text-right' : 'text-left'}>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('title')}</h1>
              <p className="text-gray-600 mb-4">{t('lastUpdated')}</p>
              <p className="text-gray-700 leading-relaxed mb-8">{t('intro')}</p>

              <LegalSections
                sections={BODY_SECTIONS}
                listSectionKeys={['section2', 'section3']}
                withContent2={['section1', 'section3', 'section4', 'section5', 'section6', 'section7']}
                t={t}
                tRaw={t.raw}
                rtl={rtl}
                contactSectionKey="sectionContact"
                emailLabel={tCommon('email')}
                addressLabel={tCommon('address')}
                contactExtraLinks={[
                  {
                    href: `${localePrefix(locale)}/triggerlab/terms`,
                    label: tCommon('termsOfService'),
                  },
                  {
                    href: `${localePrefix(locale)}/triggerlab/support`,
                    label: tCommon('support'),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
