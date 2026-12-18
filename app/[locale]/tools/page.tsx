import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, openGraphLocale } from '@/lib/hreflang';
import { localePath, localePrefix } from '@/lib/localePath';
import { HOME_APP_ICON_WEBP } from '@/lib/homeAppIcons';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import { FaqStructuredData } from '@/components/FaqHowToStructuredData';
import StarBackground from '@/components/StarBackground';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';

/** Hub for the free web tools (growth plan 2.8). Tool copy is reused from each app's namespace. */
const PATH = '/tools';
const OG_IMAGE = '/opengraph-image';

/** Add new tools here. `namespace` must have cardTitle, cardText, metaDescription. */
const TOOLS = [
  { path: '/geo-calc/coordinate-converter', namespace: 'geoCalc.converter', app: 'GEO Calc', appPath: '/geo-calc', icon: 'geo-calc' },
  { path: '/bit-scope/binary-hex-converter', namespace: 'bitScope.converter', app: 'Bit Scope', appPath: '/bit-scope', icon: 'bit-scope' },
  { path: '/tempo-lab-pro/tap-tempo', namespace: 'tempoLabPro.tapTempo', app: 'TempoLab Pro', appPath: '/tempo-lab-pro', icon: 'tempo-lab-pro' },
  { path: '/timesince/days-since-calculator', namespace: 'timeSince.calculator', app: 'Time Since', appPath: '/timesince', icon: 'timesince' },
  { path: '/eventtick/countdown-calculator', namespace: 'eventTick.calculator', app: 'EventTick', appPath: '/eventtick', icon: 'eventtick' },
] as const;

type Params = Promise<{ locale: string }>;
type FaqItem = { question: string; answer: string };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'tools' });
  const url = buildCanonical(locale, PATH);
  return {
    title: { absolute: t('metaTitle') },
    description: t('metaDescription'),
    alternates: { canonical: url, languages: buildLanguageAlternates(PATH) },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Zuki Apps',
      locale: openGraphLocale(locale),
      title: t('metaTitle'),
      description: t('metaDescription'),
      images: [{ url: OG_IMAGE, width: 1200, height: 630, type: 'image/png' }],
    },
    twitter: { card: 'summary_large_image', title: t('metaTitle'), description: t('metaDescription') },
  };
}

export default async function ToolsPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  const t = await getTranslations({ locale, namespace: 'tools' });
  const tRoot = await getTranslations({ locale });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const rtl = locale === 'he' || locale === 'ar';
  const faqItems = t.raw('faq.items') as FaqItem[];
  const tools = TOOLS.map((tool) => ({
    ...tool,
    href: `${localePrefix(locale)}${tool.path}`,
    appHref: `${localePrefix(locale)}${tool.appPath}`,
    title: tRoot(`${tool.namespace}.cardTitle`),
    text: tRoot(`${tool.namespace}.cardText`),
    description: tRoot(`${tool.namespace}.metaDescription`),
  }));

  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('title'),
    url: buildCanonical(locale, PATH),
    description: t('metaDescription'),
    inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'Zuki Apps', url: 'https://zukiapps.com' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: tools.map((tool, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: buildCanonical(locale, tool.path),
        name: tool.title,
      })),
    },
  };

  return (
    <>
      <script id="tools-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <FaqStructuredData id="tools-faq-ld" items={faqItems} />
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: t('breadcrumb'), path: PATH },
        ]}
      />
      <div className="min-h-screen relative overflow-hidden">
        <StarBackground />

        <div className="max-w-7xl mx-auto px-4 pt-4 flex justify-end relative z-50">
          <LanguageSwitcher />
        </div>

        <div className="max-w-4xl mx-auto px-4 pt-4 flex items-center justify-between relative z-10">
          <Link
            href={localePath(locale)}
            className="inline-flex items-center gap-2 text-indigo-300 hover:text-indigo-200 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" aria-hidden />
            {tCommon('home')}
          </Link>
          <Link href={localePath(locale)} className="flex items-center">
            <Logo size="sm" />
          </Link>
        </div>

        <main className={`max-w-4xl mx-auto px-4 py-10 relative z-10 ${rtl ? 'text-right' : ''}`}>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-300 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
            {t('title')}
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-3xl">{t('intro')}</p>

          <ul className="grid md:grid-cols-2 gap-5">
            {tools.map((tool) => (
              <li key={tool.path} className="rounded-xl bg-gray-900/70 border border-gray-800 hover:border-indigo-400/60 transition-colors p-6 flex flex-col">
                <div className="flex items-center gap-4 mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HOME_APP_ICON_WEBP[tool.icon]}
                    alt=""
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-[22%] shadow-lg shrink-0"
                    loading="lazy"
                  />
                  <h2 className="text-xl font-bold text-white">
                    <Link href={tool.href} className="hover:text-indigo-200">
                      {tool.title}
                    </Link>
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4 flex-1">{tool.description}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-1 font-semibold text-indigo-300 hover:text-indigo-200"
                  >
                    {t('open')}
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
                  </Link>
                  <Link href={tool.appHref} className="text-gray-400 hover:text-gray-200 underline-offset-2 hover:underline">
                    {t('fromApp', { app: tool.app })}
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <section className="mt-14" aria-labelledby="tools-faq">
            <h2 id="tools-faq" className="text-2xl md:text-3xl font-bold text-white mb-5">
              {t('faq.title')}
            </h2>
            <div className="space-y-3">
              {faqItems.map((item) => (
                <details key={item.question} className="rounded-xl bg-gray-900/70 border border-gray-800 p-5 group">
                  <summary className="cursor-pointer font-semibold text-white list-none flex justify-between gap-4">
                    {item.question}
                    <span className="text-indigo-300 group-open:rotate-45 transition-transform" aria-hidden>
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
