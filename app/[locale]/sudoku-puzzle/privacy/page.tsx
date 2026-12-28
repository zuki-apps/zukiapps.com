import { localePrefix } from '@/lib/localePath';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, pageRobots, getSiteUrl } from '@/lib/hreflang';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import type { Metadata } from 'next';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'sudokuPuzzle.privacy' });

  return {
    title: `${t('title')} — Sudoku Fun Go | Zuki Apps`,
    description: t('metaDescription'),
    robots: pageRobots(locale, '/sudoku-puzzle/privacy'),
    alternates: {
      canonical: buildCanonical(locale, '/sudoku-puzzle/privacy'),
      languages: buildLanguageAlternates('/sudoku-puzzle/privacy')
    },
  };
}

export default async function SudokuPuzzlePrivacyPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'sudokuPuzzle.privacy' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const tApp = await getTranslations({ locale, namespace: 'sudokuPuzzle.hero' });

  return (
    <>
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: tApp('title'), path: '/sudoku-puzzle' },
          { name: tCommon('privacyPolicy'), path: '/sudoku-puzzle/privacy' }
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6 flex justify-end">
            <LanguageSwitcher />
          </div>

          <div className="bg-teal-50 rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-teal-600">
              <p className="text-4xl font-bold text-teal-700">{tApp('title')}</p>
              <div className="flex gap-2">
                <Link
                  href={`${localePrefix(locale)}/sudoku-puzzle`}
                  className="px-4 py-2 border-2 border-teal-600 bg-white text-teal-700 rounded-lg hover:bg-teal-700 hover:text-white transition-colors text-sm"
                >
                  {tCommon('back')}
                </Link>
              </div>
            </div>

            <div className={`${locale === 'he' || locale === 'ar' ? 'text-right' : 'text-left'}`}>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {t('title')}
              </h1>
              <p className="text-gray-600 mb-8">
                {t('lastUpdated')}
              </p>

              <div className="space-y-6">
                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section1.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section1.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section2.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section2.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section3.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section3.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section4.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section4.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section5.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section5.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section6.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section6.content')}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section7.title')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {t('section7.content')}
                  </p>
                </section>

                <section className="bg-gray-100 p-6 rounded-lg border-s-4 border-teal-600 mt-8">
                  <h2 className="text-2xl font-bold text-teal-700 mb-4">
                    {t('section8.title')}
                  </h2>
                  <p className="text-gray-700 mb-4">
                    {t('section8.content')}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>{tCommon('email')}:</strong>{' '}
                    <a
                      href={`mailto:${t('section8.email')}`}
                      className="text-teal-700 hover:underline"
                    >
                      {t('section8.email')}
                    </a>
                  </p>
                  <p className="text-gray-700 mb-4">
                    <strong>{tCommon('address')}:</strong>{' '}
                    {t('section8.address')}
                  </p>
                  <p className="text-gray-700 text-sm">
                    <Link
                      href={`${localePrefix(locale)}/sudoku-puzzle/terms`}
                      className="text-teal-700 hover:underline"
                    >
                      {locale === 'he' ? 'קרא את תנאי השימוש' : locale === 'en' ? 'Read the Terms of Service' : tCommon('termsOfService')}
                    </Link>
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
