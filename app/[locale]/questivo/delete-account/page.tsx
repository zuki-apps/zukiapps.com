import { localePrefix } from '@/lib/localePath';
import { seoTitle, seoDescription } from '@/lib/productSeo';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, pageRobots } from '@/lib/hreflang';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import { AlertTriangle } from 'lucide-react';
import { PUBLISHER_EMAIL } from '@/lib/publisherContact';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'questivo.deleteAccount' });

  return {
    title: seoTitle(`${t('title')} | Zuki Apps`),
    description: seoDescription(t('metaDescription')),
    robots: pageRobots(locale, '/questivo/delete-account'),
    alternates: {
      canonical: buildCanonical(locale, '/questivo/delete-account'),
      languages: buildLanguageAlternates('/questivo/delete-account'),
    },
  };
}

export default async function QuestivoDeleteAccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'questivo.deleteAccount' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tApp = await getTranslations({ locale, namespace: 'questivo.hero' });
  const rtl = locale === 'he' || locale === 'ar';

  return (
    <>
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: tApp('title'), path: '/questivo' },
          { name: t('title'), path: '/questivo/delete-account' },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-violet-50 to-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6 flex justify-end">
            <LanguageSwitcher />
          </div>

          <div className="bg-violet-50 rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-violet-600">
              <h1 className="text-4xl font-bold text-violet-800">{tApp('title')}</h1>
              <Link
                href={`${localePrefix(locale)}/questivo`}
                className="px-4 py-2 border-2 border-violet-600 bg-white text-violet-800 rounded-lg hover:bg-violet-600 hover:text-white transition-colors text-sm"
              >
                {tCommon('back')}
              </Link>
            </div>

            <div className={rtl ? 'text-right' : 'text-left'}>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('title')}</h2>
              <p className="text-gray-700 mb-8 leading-relaxed">{t('intro')}</p>

              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" aria-hidden />
                  <div>
                    <strong className="text-yellow-800 block mb-2">{t('warning.title')}</strong>
                    <p className="text-yellow-800">{t('warning.content')}</p>
                  </div>
                </div>
              </div>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('steps.title')}</h2>
                <ol className={`space-y-4 list-decimal ${rtl ? 'mr-6' : 'ml-6'}`}>
                  {(['step1', 'step2', 'step3', 'step4', 'step5'] as const).map((key) => (
                    <li key={key} className="text-gray-700">
                      {t(`steps.${key}`)}
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('stepsEmail.title')}</h2>
                <p className="text-gray-700 leading-relaxed">
                  {t('stepsEmail.content')}{' '}
                  <a href={`mailto:${PUBLISHER_EMAIL}`} className="text-violet-700 hover:underline font-semibold">
                    {PUBLISHER_EMAIL}
                  </a>
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('data.title')}</h2>
                <p className="text-gray-700 mb-4">{t('data.intro')}</p>
                <ul className={`space-y-2 list-disc ${rtl ? 'mr-6' : 'ml-6'}`}>
                  {(['item1', 'item2', 'item3'] as const).map((key) => (
                    <li key={key} className="text-gray-700">
                      {t(`data.${key}`)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('kept.title')}</h2>
                <p className="text-gray-700 mb-4">{t('kept.intro')}</p>
                <ul className={`space-y-2 list-disc ${rtl ? 'mr-6' : 'ml-6'}`}>
                  {(['item1', 'item2', 'item3', 'item4'] as const).map((key) => (
                    <li key={key} className="text-gray-700">
                      {t(`kept.${key}`)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('retention.title')}</h2>
                <p className="text-gray-700 leading-relaxed">{t('retention.content')}</p>
              </section>

              <section className="bg-gray-100 p-6 rounded-lg border-s-4 border-violet-600">
                <h2 className="text-2xl font-bold text-violet-700 mb-4">{t('contact.title')}</h2>
                <p className="text-gray-700 mb-4">{t('contact.content')}</p>
                <p className="text-gray-700 mb-4">
                  <a href={`mailto:${PUBLISHER_EMAIL}`} className="text-violet-700 hover:underline font-semibold">
                    {PUBLISHER_EMAIL}
                  </a>
                </p>
                <p className="text-sm flex flex-wrap gap-x-4 gap-y-2">
                  <Link href={`${localePrefix(locale)}/questivo/privacy`} className="text-violet-700 hover:underline">
                    {t('contact.privacyLink')}
                  </Link>
                  <Link href={`${localePrefix(locale)}/questivo/terms`} className="text-violet-700 hover:underline">
                    {t('contact.termsLink')}
                  </Link>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
