import { localePrefix } from '@/lib/localePath';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates } from '@/lib/hreflang';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import type { Metadata } from 'next';
import { Mail, HelpCircle, MessageCircle, FileText, Shield } from 'lucide-react';
import { buildFaqPageJsonLd, collectNumberedSupportFaq } from '@/lib/supportFaq';
import { zuliCollageBrandName } from '@/lib/zuliCollageBrand';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'zuliCollage.support' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    robots: 'index, follow',
    alternates: {
      canonical: buildCanonical(locale, '/zuli-collage/support'),
      languages: buildLanguageAlternates('/zuli-collage/support'),
    },
  };
}

export default async function ZuliCollageSupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'zuliCollage.support' });
  const tHero = await getTranslations({ locale, namespace: 'zuliCollage.hero' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const faqItems = collectNumberedSupportFaq(t);

  const faqStructuredData = buildFaqPageJsonLd(faqItems);

  const rtl = locale === 'he' || locale === 'ar';
  const brandName = zuliCollageBrandName(tHero);

  return (
    <>
      <script
        id="zuli-collage-support-faq-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: brandName, path: '/zuli-collage' },
          { name: tCommon('support'), path: '/zuli-collage/support' },
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-rose-50 to-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6 flex justify-end">
            <LanguageSwitcher />
          </div>

          <div className="bg-rose-50 rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-rose-600">
              <h1 className="text-4xl font-bold text-rose-600">{brandName}</h1>
              <Link
                href={`${localePrefix(locale)}/zuli-collage`}
                className="px-4 py-2 border-2 border-rose-600 bg-white text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-colors text-sm"
              >
                {tCommon('back')}
              </Link>
            </div>

            <div className={rtl ? 'text-right' : 'text-left'}>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('title')}</h2>
              <p className="text-gray-400 mb-8">{t('subtitle')}</p>

              <section className="bg-white rounded-lg p-6 mb-8 border-l-4 border-rose-600">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl font-bold text-rose-600 mb-3">{t('contact.title')}</h3>
                    <p className="text-gray-700 mb-4">{t('contact.description')}</p>
                    <a
                      href={`mailto:${t('contact.email')}`}
                      className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-semibold"
                    >
                      <Mail className="w-5 h-5" />
                      {t('contact.email')}
                    </a>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4">{t('quickLinks.title')}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Link
                    href={`${localePrefix(locale)}/zuli-collage/privacy`}
                    className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow border border-gray-200"
                  >
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-rose-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{t('quickLinks.privacy.title')}</h4>
                        <p className="text-sm text-gray-400">{t('quickLinks.privacy.description')}</p>
                      </div>
                    </div>
                  </Link>
                  <Link
                    href={`${localePrefix(locale)}/zuli-collage/terms`}
                    className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow border border-gray-200"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-rose-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{t('quickLinks.terms.title')}</h4>
                        <p className="text-sm text-gray-400">{t('quickLinks.terms.description')}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-rose-600 mb-6">{t('faq.title')}</h3>
                <div className="space-y-6">
                  {faqItems.map((item, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {item.question}
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
              </section>

              <section className="bg-gray-100 p-6 rounded-lg border-l-4 border-rose-600 mt-8">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl font-bold text-rose-600 mb-3">{t('additionalHelp.title')}</h3>
                    <p className="text-gray-700">{t('additionalHelp.description')}</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
