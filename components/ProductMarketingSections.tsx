'use client';
import { localePrefix } from '@/lib/localePath';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { asArray, hasMessage, safeRaw } from '@/lib/safeTranslations';
import AppVideoSection from '@/components/AppVideoSection';
import OtherZukiApps from '@/components/OtherZukiApps';
import PromoMascotStill, { hasPromoMascot } from '@/components/PromoMascotStill';

const ScreenshotLightbox = dynamic(() => import('@/components/ScreenshotLightbox'), {
  ssr: false,
});

type ScreenshotItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  category?: string;
};

type FeatureBlock = {
  title: string;
  description: string;
  items?: string[];
};

function getFeatureBlocks(raw: unknown): FeatureBlock[] {
  if (!raw || typeof raw !== 'object') return [];
  return Object.entries(raw as Record<string, unknown>)
    .filter(([key, val]) => key !== 'title' && val && typeof val === 'object' && 'title' in (val as object))
    .map(([, val]) => val as FeatureBlock);
}

type AccentClasses = {
  navHover: string;
  border: string;
  borderHover: string;
  heading: string;
  stepBg: string;
  stepBorder: string;
  stepNumber: string;
  faqBorder: string;
  faqToggle: string;
  cta: string;
  ctaHover: string;
};

const ACCENT: Record<string, AccentClasses> = {
  purple: {
    navHover: 'hover:text-purple-300',
    border: 'border-purple-600/30',
    borderHover: 'hover:border-purple-500/50',
    heading: 'text-purple-300',
    stepBg: 'bg-purple-600/30',
    stepBorder: 'border-purple-500/50',
    stepNumber: 'text-purple-400',
    faqBorder: 'border-purple-600/30',
    faqToggle: 'text-purple-400',
    cta: 'bg-purple-600',
    ctaHover: 'hover:bg-purple-500',
  },
  violet: {
    navHover: 'hover:text-violet-300',
    border: 'border-violet-600/30',
    borderHover: 'hover:border-violet-500/50',
    heading: 'text-violet-300',
    stepBg: 'bg-violet-600/30',
    stepBorder: 'border-violet-500/50',
    stepNumber: 'text-violet-400',
    faqBorder: 'border-violet-600/30',
    faqToggle: 'text-violet-400',
    cta: 'bg-violet-600',
    ctaHover: 'hover:bg-violet-500',
  },
  cyan: {
    navHover: 'hover:text-cyan-300',
    border: 'border-cyan-600/30',
    borderHover: 'hover:border-cyan-500/50',
    heading: 'text-cyan-300',
    stepBg: 'bg-cyan-600/30',
    stepBorder: 'border-cyan-500/50',
    stepNumber: 'text-cyan-400',
    faqBorder: 'border-cyan-600/30',
    faqToggle: 'text-cyan-400',
    cta: 'bg-cyan-700',
    ctaHover: 'hover:bg-cyan-800',
  },
  emerald: {
    navHover: 'hover:text-emerald-300',
    border: 'border-emerald-600/30',
    borderHover: 'hover:border-emerald-500/50',
    heading: 'text-emerald-300',
    stepBg: 'bg-emerald-600/30',
    stepBorder: 'border-emerald-500/50',
    stepNumber: 'text-emerald-400',
    faqBorder: 'border-emerald-600/30',
    faqToggle: 'text-emerald-400',
    cta: 'bg-emerald-700',
    ctaHover: 'hover:bg-emerald-800',
  },
  green: {
    navHover: 'hover:text-green-300',
    border: 'border-green-600/30',
    borderHover: 'hover:border-green-500/50',
    heading: 'text-green-300',
    stepBg: 'bg-green-600/30',
    stepBorder: 'border-green-500/50',
    stepNumber: 'text-green-400',
    faqBorder: 'border-green-600/30',
    faqToggle: 'text-green-400',
    cta: 'bg-green-700',
    ctaHover: 'hover:bg-green-800',
  },
  orange: {
    navHover: 'hover:text-orange-300',
    border: 'border-orange-600/30',
    borderHover: 'hover:border-orange-500/50',
    heading: 'text-orange-300',
    stepBg: 'bg-orange-600/30',
    stepBorder: 'border-orange-500/50',
    stepNumber: 'text-orange-400',
    faqBorder: 'border-orange-600/30',
    faqToggle: 'text-orange-400',
    cta: 'bg-orange-700',
    ctaHover: 'hover:bg-orange-800',
  },
  blue: {
    navHover: 'hover:text-blue-300',
    border: 'border-blue-600/30',
    borderHover: 'hover:border-blue-500/50',
    heading: 'text-blue-300',
    stepBg: 'bg-blue-600/30',
    stepBorder: 'border-blue-500/50',
    stepNumber: 'text-blue-400',
    faqBorder: 'border-blue-600/30',
    faqToggle: 'text-blue-400',
    cta: 'bg-blue-600',
    ctaHover: 'hover:bg-blue-500',
  },
  rose: {
    navHover: 'hover:text-rose-300',
    border: 'border-rose-600/30',
    borderHover: 'hover:border-rose-500/50',
    heading: 'text-rose-300',
    stepBg: 'bg-rose-600/30',
    stepBorder: 'border-rose-500/50',
    stepNumber: 'text-rose-400',
    faqBorder: 'border-rose-600/30',
    faqToggle: 'text-rose-400',
    cta: 'bg-rose-600',
    ctaHover: 'hover:bg-rose-500',
  },
  teal: {
    navHover: 'hover:text-teal-300',
    border: 'border-teal-600/30',
    borderHover: 'hover:border-teal-500/50',
    heading: 'text-teal-300',
    stepBg: 'bg-teal-600/30',
    stepBorder: 'border-teal-500/50',
    stepNumber: 'text-teal-400',
    faqBorder: 'border-teal-600/30',
    faqToggle: 'text-teal-400',
    cta: 'bg-teal-700',
    ctaHover: 'hover:bg-teal-800',
  },
  amber: {
    navHover: 'hover:text-amber-300',
    border: 'border-amber-600/30',
    borderHover: 'hover:border-amber-500/50',
    heading: 'text-amber-300',
    stepBg: 'bg-amber-600/30',
    stepBorder: 'border-amber-500/50',
    stepNumber: 'text-amber-400',
    faqBorder: 'border-amber-600/30',
    faqToggle: 'text-amber-400',
    cta: 'bg-amber-700',
    ctaHover: 'hover:bg-amber-800',
  },
  sky: {
    navHover: 'hover:text-sky-300',
    border: 'border-sky-600/30',
    borderHover: 'hover:border-sky-500/50',
    heading: 'text-sky-300',
    stepBg: 'bg-sky-600/30',
    stepBorder: 'border-sky-500/50',
    stepNumber: 'text-sky-400',
    faqBorder: 'border-sky-600/30',
    faqToggle: 'text-sky-400',
    cta: 'bg-sky-700',
    ctaHover: 'hover:bg-sky-800',
  },
};

type Props = {
  namespace: string;
  slug: string;
  accent?: string;
  hasSupportPage?: boolean;
  showPromoMascot?: boolean;
  /** Set when the page already has its own #features section. */
  featuresId?: string;
};

export function ProductPageNav({ namespace, accent = 'purple' }: { namespace: string; accent?: string }) {
  const t = useTranslations(namespace);
  const a = ACCENT[accent] ?? ACCENT.purple;

  const links: Array<{ href: string; labelKey: string; requiredKey: string }> = [
    { href: '#features', labelKey: 'pageNav.features', requiredKey: 'features.title' },
    { href: '#modes', labelKey: 'pageNav.modes', requiredKey: 'modes.title' },
    { href: '#screenshots', labelKey: 'pageNav.screenshots', requiredKey: 'screenshots.title' },
    { href: '#how-to', labelKey: 'pageNav.howTo', requiredKey: 'howToUse.title' },
    { href: '#use-cases', labelKey: 'pageNav.useCases', requiredKey: 'useCases.title' },
    { href: '#faq', labelKey: 'pageNav.faq', requiredKey: 'faq.title' },
    { href: '#zuli-monsters', labelKey: 'pageNav.zuliMonsters', requiredKey: 'zuliMonsters.title' },
    { href: '#premium', labelKey: 'pageNav.premium', requiredKey: 'premium.title' },
    { href: '#manual', labelKey: 'pageNav.manual', requiredKey: 'manual.title' },
    { href: '#tips', labelKey: 'pageNav.tips', requiredKey: 'tips.title' },
    { href: '#download', labelKey: 'pageNav.download', requiredKey: 'download.title' },
  ];

  const visible = links.filter(
    ({ labelKey, requiredKey }) => hasMessage(t, labelKey) && hasMessage(t, requiredKey)
  );

  if (visible.length === 0) return null;

  return (
    <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-400 mb-8" aria-label="Page sections">
      {visible.map((link, i) => (
        <span key={link.href} className="inline-flex items-center gap-4">
          {i > 0 && <span className="text-gray-400" aria-hidden>|</span>}
          <a href={link.href} className={`${a.navHover} transition-colors`}>
            {t(link.labelKey)}
          </a>
        </span>
      ))}
    </nav>
  );
}

export default function ProductMarketingSections({
  namespace,
  slug,
  accent = 'purple',
  hasSupportPage,
  showPromoMascot = true,
  featuresId = 'features',
}: Props) {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const a = ACCENT[accent] ?? ACCENT.purple;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const screenshotItems = asArray<ScreenshotItem>(safeRaw(t, 'screenshots.items'));
  const faqItems = asArray<{ question: string; answer: string }>(safeRaw(t, 'faq.items'));
  const howToSteps = asArray<{ number: string; title: string; description: string }>(safeRaw(t, 'howToUse.steps'));
  const manualSections = asArray<{ title: string; steps: string[] }>(safeRaw(t, 'manual.sections'));
  const tipItems = asArray<{ title: string; description: string }>(safeRaw(t, 'tips.items'));
  const featureBlocks = getFeatureBlocks(safeRaw(t, 'features'));
  const useCaseItems = asArray<{ title: string; description: string }>(safeRaw(t, 'useCases.items'));
  const premiumFreeItems = asArray<string>(safeRaw(t, 'premium.freeItems'));
  const premiumPaidItems = asArray<string>(safeRaw(t, 'premium.premiumItems'));

  const showFacts = hasMessage(t, 'facts.title') && hasMessage(t, 'facts.body');
  const showFeatures = hasMessage(t, 'features.title') && featureBlocks.length > 0;
  const showModes =
    hasMessage(t, 'modes.title') &&
    hasMessage(t, 'modes.quit.title') &&
    hasMessage(t, 'modes.build.title');
  const showUseCases = hasMessage(t, 'useCases.title') && useCaseItems.length > 0;
  const showPremium =
    hasMessage(t, 'premium.title') &&
    (premiumFreeItems.length > 0 || premiumPaidItems.length > 0);
  const showManual = hasMessage(t, 'manual.title') && manualSections.length > 0;
  const showTips = hasMessage(t, 'tips.title') && tipItems.length > 0;
  const showScreenshots = hasMessage(t, 'screenshots.title') && screenshotItems.length > 0;
  const showHowTo = hasMessage(t, 'howToUse.title') && howToSteps.length > 0;
  const showFaq = hasMessage(t, 'faq.title') && faqItems.length > 0;

  const featureShots = screenshotItems.filter((item) => !item.category || item.category === 'features');
  const bannerShots = screenshotItems.filter((item) => item.category === 'banner');
  const lifestyleShots = screenshotItems.filter((item) => item.category === 'lifestyle');
  const otherShots = screenshotItems.filter(
    (item) => item.category && item.category !== 'features' && item.category !== 'banner' && item.category !== 'lifestyle'
  );
  const howToCols =
    howToSteps.length >= 5 ? 'lg:grid-cols-5' : howToSteps.length === 4 ? 'lg:grid-cols-4' : howToSteps.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2';

  const lightboxImages = screenshotItems.map((item) => ({
    src: item.image,
    alt: item.alt,
    title: item.title,
    description: item.description,
  }));

  const renderScreenshotFigure = (item: ScreenshotItem, globalIndex: number) => (
    <figure
      key={item.id}
      className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border-2 ${a.border} ${a.borderHover} transition-all`}
    >
      <button
        type="button"
        onClick={() => setLightboxIndex(globalIndex)}
        className={`w-full ${item.category === 'banner' || item.category === 'lifestyle' ? 'max-w-xl' : 'max-w-[220px]'} mx-auto block cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-t-xl`}
        aria-label={`View larger: ${item.title}`}
      >
        <Image
          src={item.image}
          alt={item.alt}
          width={640}
          height={1280}
          sizes="220px"
          loading="lazy"
          className="w-full h-auto block"
        />
      </button>
      <figcaption className="p-4">
        <h3 className="font-bold text-white mb-2">{item.title}</h3>
        <p className="text-sm text-gray-400">{item.description}</p>
      </figcaption>
    </figure>
  );

  return (
    <>
      <ScreenshotLightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />

      {showPromoMascot && hasPromoMascot(slug) && (
        <section className="px-4 pb-4 relative z-10" aria-label="Promo">
          <PromoMascotStill slug={slug} alt={hasMessage(t, 'hero.title') ? t('hero.title') : slug} />
        </section>
      )}

      {showFacts && (
        <section className="py-8 px-4 relative z-10" id="facts" aria-labelledby="facts-heading">
          <div className={`max-w-4xl mx-auto rounded-xl border-2 ${a.border} bg-gray-900/70 p-6 md:p-8`}>
            <h2 id="facts-heading" className={`text-2xl font-bold mb-3 ${a.heading}`}>
              {t('facts.title')}
            </h2>
            <p className="text-lg text-gray-200 leading-relaxed">{t('facts.body')}</p>
          </div>
        </section>
      )}

      <AppVideoSection slug={slug} />

      {showFeatures && (
        <section className="py-12 px-4 relative z-10" id={featuresId}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">{t('features.title')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featureBlocks.map((block, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg ${a.borderHover} border-2 ${a.border} transition-all`}
                >
                  <h3 className="text-2xl font-bold mb-4 text-white">{block.title}</h3>
                  <p className="text-gray-300 mb-4">{block.description}</p>
                  {block.items && block.items.length > 0 && (
                    <ul className="text-sm text-gray-400 space-y-2">
                      {block.items.map((item, j) => (
                        <li key={j}>• {item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showModes && (
        <section className="py-12 px-4 relative z-10" id="modes">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('modes.title')}</h2>
            {hasMessage(t, 'modes.subtitle') && (
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">{t('modes.subtitle')}</p>
            )}
            {!hasMessage(t, 'modes.subtitle') && <div className="mb-8" />}
            <div className="grid md:grid-cols-2 gap-8">
              <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 border-2 ${a.border} ${a.borderHover} transition-all`}>
                <h3 className={`text-2xl font-bold mb-4 ${a.heading}`}>{t('modes.quit.title')}</h3>
                <p className="text-gray-300">{t('modes.quit.description')}</p>
              </div>
              <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 border-2 ${a.border} ${a.borderHover} transition-all`}>
                <h3 className={`text-2xl font-bold mb-4 ${a.heading}`}>{t('modes.build.title')}</h3>
                <p className="text-gray-300">{t('modes.build.description')}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {showScreenshots && (
        <section className="py-12 px-4 relative z-10" id="screenshots">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('screenshots.title')}</h2>
            <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">{t('screenshots.subtitle')}</p>
            {featureShots.length > 0 && (
              <>
                {hasMessage(t, 'screenshots.featuresTitle') && (
                  <h3 className={`text-2xl font-bold ${a.heading} mb-6`}>{t('screenshots.featuresTitle')}</h3>
                )}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 items-start">
                  {featureShots.map((item, i) => renderScreenshotFigure(item, i))}
                </div>
              </>
            )}
            {bannerShots.length > 0 && (
              <div className="mb-16 max-w-4xl mx-auto">
                {bannerShots.map((item) =>
                  renderScreenshotFigure(item, screenshotItems.findIndex((s) => s.id === item.id))
                )}
              </div>
            )}
            {lifestyleShots.length > 0 && (
              <>
                {hasMessage(t, 'screenshots.moreTitle') && (
                  <h3 className={`text-2xl font-bold ${a.heading} mb-6`}>{t('screenshots.moreTitle')}</h3>
                )}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 items-start">
                  {lifestyleShots.map((item) =>
                    renderScreenshotFigure(item, screenshotItems.findIndex((s) => s.id === item.id))
                  )}
                </div>
              </>
            )}
            {otherShots.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                {otherShots.map((item) =>
                  renderScreenshotFigure(item, screenshotItems.findIndex((s) => s.id === item.id))
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {showHowTo && (
        <section className="py-12 px-4 relative z-10" id="how-to">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('howToUse.title')}</h2>
            {hasMessage(t, 'howToUse.subtitle') && (
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">{t('howToUse.subtitle')}</p>
            )}
            {!hasMessage(t, 'howToUse.subtitle') && <div className="mb-8" />}
            <div className={`grid gap-6 md:grid-cols-2 ${howToCols}`}>
              {howToSteps.map((step, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-lg ${a.borderHover} border-2 ${a.border} transition-all text-center`}
                >
                  <div className={`w-16 h-16 rounded-full ${a.stepBg} border-2 ${a.stepBorder} flex items-center justify-center mx-auto mb-4`}>
                    <span className={`text-2xl font-bold ${a.stepNumber}`}>{step.number || String(i + 1)}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-sm text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showManual && (
        <section className="py-12 px-4 relative z-10" id="manual">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('manual.title')}</h2>
            <p className="text-center text-gray-400 mb-12">{t('manual.subtitle')}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {manualSections.map((section, i) => (
                <div key={i} className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border-2 ${a.border}`}>
                  <h3 className="text-xl font-bold text-white mb-4">{section.title}</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm">
                    {section.steps.map((step, j) => (
                      <li key={j}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showTips && (
        <section className="py-12 px-4 relative z-10" id="tips">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('tips.title')}</h2>
            <p className="text-center text-gray-400 mb-12">{t('tips.subtitle')}</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tipItems.map((tip, i) => (
                <div key={i} className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border-2 ${a.border} ${a.borderHover} transition-all`}>
                  <h3 className={`text-lg font-bold ${a.heading} mb-2`}>{tip.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showUseCases && (
        <section className="py-12 px-4 relative z-10" id="use-cases">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('useCases.title')}</h2>
            {hasMessage(t, 'useCases.subtitle') && (
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">{t('useCases.subtitle')}</p>
            )}
            {!hasMessage(t, 'useCases.subtitle') && <div className="mb-8" />}
            <div className="grid md:grid-cols-2 gap-6">
              {useCaseItems.map((item, i) => (
                <div key={i} className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border-2 ${a.border} ${a.borderHover} transition-all`}>
                  <h3 className={`text-lg font-bold ${a.heading} mb-2`}>{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
            {hasMessage(t, 'useCases.disclaimer') && (
              <p className="text-center text-sm text-gray-500 mt-8 max-w-2xl mx-auto italic">{t('useCases.disclaimer')}</p>
            )}
          </div>
        </section>
      )}

      {showPremium && (
        <section className="py-12 px-4 relative z-10" id="premium">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('premium.title')}</h2>
            {hasMessage(t, 'premium.subtitle') && (
              <p className="text-center text-gray-400 mb-4">{t('premium.subtitle')}</p>
            )}
            {hasMessage(t, 'premium.description') && (
              <p className="text-center text-gray-300 mb-10 max-w-2xl mx-auto">{t('premium.description')}</p>
            )}
            <div className="grid md:grid-cols-2 gap-8">
              <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 border-2 ${a.border}`}>
                <h3 className="text-xl font-bold text-white mb-6">{t('premium.freeTitle')}</h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  {premiumFreeItems.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 border-2 ${a.stepBorder} ring-1 ring-white/10`}>
                <h3 className={`text-xl font-bold mb-6 ${a.heading}`}>{t('premium.premiumTitle')}</h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  {premiumPaidItems.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {showFaq && (
        <section className="py-12 px-4 relative z-10" id="faq">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-white">{t('faq.title')}</h2>
            <p className="text-center text-gray-400 mb-8">{t('faq.subtitle')}</p>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <details key={i} className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border ${a.faqBorder} group`}>
                  <summary className="cursor-pointer p-5 min-h-[44px] font-semibold text-white list-none flex justify-between items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-xl">
                    {item.question}
                    <span className={`${a.faqToggle} ms-2 group-open:rotate-45 transition-transform`}>+</span>
                  </summary>
                  <p className="px-5 pb-5 text-gray-300 text-sm leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
            {hasSupportPage && (
              <div className="text-center mt-8">
                <Link
                  href={`${localePrefix(locale)}/${slug}/support`}
                  className={`inline-flex items-center gap-2 px-6 py-3 ${a.cta} ${a.ctaHover} text-white font-semibold rounded-lg transition-colors`}
                >
                  {t('faq.viewAllSupport')}
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
      <OtherZukiApps currentAppId={slug} />
    </>
  );
}
