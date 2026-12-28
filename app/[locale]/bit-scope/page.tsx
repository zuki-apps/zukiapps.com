'use client';
import { localePrefix, localePath } from '@/lib/localePath';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowLeft, Binary, Calculator, Code, Settings, Mail, ExternalLink, CheckCircle2, Download, Grid3X3, Layers, Zap } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import Logo from '@/components/Logo';
import AppIconFrame from '@/components/AppIconFrame';
import StoreDownloadBadges from '@/components/StoreDownloadBadges';
import StarBackground from '@/components/StarBackground';
import { ProductMarketingSections, ProductPageNav, DownloadStoreFab } from '@/lib/lazyProductComponents';

export default function BitScopePage() {
  const t = useTranslations('bitScope');
  const tCommon = useTranslations('common');
  const tHome = useTranslations('home');
  const locale = useLocale();

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        <StarBackground />

        {/* Language Switcher */}
        <div className="max-w-7xl mx-auto px-4 pt-4 flex justify-end relative z-50">
          <LanguageSwitcher />
        </div>

        {/* Header with Logo and Back Button */}
        <div className="max-w-7xl mx-auto px-4 pt-4 flex items-center justify-between relative z-0">
          <Link
            href={localePath(locale)}
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            {t('back')}
          </Link>
          <Link href={localePath(locale)} className="flex items-center">
            <Logo size="sm" />
          </Link>
        </div>

        {/* Hero Section */}
        <section className="py-12 px-4 relative z-10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-8">
              <AppIconFrame
                src="/images/bit-scope-icon.webp?v=8"
                alt="Bit Scope"
                sizes="(max-width: 768px) 96px, 128px"
                priority
                className="mx-auto mb-6"
                boxClassName="w-24 h-24 md:w-32 md:h-32"
                frameClassName="rounded-2xl overflow-hidden shadow-2xl ring-2 ring-cyan-400/35 bg-gradient-to-br from-cyan-950/90 via-slate-950 to-slate-950"
              />
            </div>
            <div className="inline-flex items-center gap-2 bg-green-900/50 border border-green-500/30 text-green-400 px-4 py-2 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4" />
              {t('hero.badge')}
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent" style={{
              filter: 'drop-shadow(0 0 8px rgba(34, 211, 238, 0.6))',
            }}>
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-300 max-w-3xl mx-auto">
              {t('hero.subtitle')}
            </p>
            <p className="text-lg text-gray-400 mb-8 max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
            <div className="mb-8">
              <StoreDownloadBadges
                appStoreUrl={t('download.appStoreUrl')}
                googlePlayUrl={t('download.googlePlayUrl')}
                appStoreAlt={t('download.appStoreAlt')}
                googlePlayAlt={t('download.googlePlayAlt')}
                soonLabel={t('download.soon')}
                fallbackBorderClass="border-cyan-600/30"
                utmContent="bit-scope"
              />
            </div>
            <Link
              href={`${localePrefix(locale)}/bit-scope/binary-hex-converter`}
              className="mb-8 mx-auto flex max-w-xl items-center gap-3 rounded-xl border border-cyan-500/40 bg-cyan-950/40 px-5 py-4 text-start hover:bg-cyan-900/40 transition-colors"
            >
              <Binary className="w-6 h-6 shrink-0 text-cyan-300" aria-hidden />
              <span>
                <span className="block font-semibold text-cyan-200">{t('converter.cardTitle')}</span>
                <span className="block text-sm text-gray-400">{t('converter.cardText')}</span>
              </span>
            </Link>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href={`${localePrefix(locale)}/bit-scope/privacy`}
                className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
              >
                {tCommon('privacyPolicy')}
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href={`${localePrefix(locale)}/bit-scope/terms`}
                className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
              >
                {tCommon('termsOfService')}
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 px-4 relative z-10" id="features">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">
              {t('features.title')}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Interactive Bit Editor */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-cyan-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-cyan-500/50">
                  <Grid3X3 className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.bitEditor.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.bitEditor.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.bitEditor.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* Number Formats */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-blue-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-blue-500/50">
                  <Layers className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.formats.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.formats.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.formats.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* Number Bases */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-green-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-green-500/50">
                  <Calculator className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.bases.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.bases.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.bases.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* Bitwise Operations */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-purple-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-purple-500/50">
                  <Zap className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.bitwise.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.bitwise.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.bitwise.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* IEEE 754 Support */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-orange-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-orange-500/50">
                  <Code className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.ieee754.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.ieee754.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.ieee754.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* Advanced Options */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-cyan-500/50 border-2 border-cyan-600/30 transition-all backdrop-blur-sm bg-opacity-90">
                <div className="bg-pink-600/30 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-pink-500/50">
                  <Settings className="w-8 h-8 text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {t('features.advanced.title')}
                </h3>
                <p className="text-gray-300 mb-4">
                  {t('features.advanced.description')}
                </p>
                <ul className="text-sm text-gray-400 space-y-2">
                  {t.raw('features.advanced.items').map((item: string, i: number) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Status Section */}
        
        <ProductMarketingSections featuresId="features-more" namespace="bitScope" slug="bit-scope" accent="cyan" hasSupportPage={true} />
<section className="py-12 px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-green-500/30 rounded-xl p-8 backdrop-blur-sm bg-opacity-90">
              <h2 className="text-3xl font-bold mb-4 text-white">
                {t('status.title')}
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                {t('status.description')}
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
                <div>
                  <p className="font-semibold text-white">{t('status.version')}</p>
                  <p>{t('status.versionValue')}</p>
                </div>
                <div>
                  <p className="font-semibold text-white">{t('status.status')}</p>
                  <p>{t('status.statusValue')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section className="py-12 px-4 relative z-10" id="download">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-white">
              {t('download.title')}
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              {t('download.description')}
            </p>
            <StoreDownloadBadges
              appStoreUrl={t('download.appStoreUrl')}
              googlePlayUrl={t('download.googlePlayUrl')}
              appStoreAlt={t('download.appStoreAlt')}
              googlePlayAlt={t('download.googlePlayAlt')}
              soonLabel={t('download.soon')}
              fallbackBorderClass="border-cyan-600/30"
              utmContent="bit-scope"
            />
          </div>
        </section>

        {/* Links Section */}
        <section className="py-12 px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">
              {t('links.title')}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href={`${localePrefix(locale)}/bit-scope/support`}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl hover:border-cyan-500/50 transition-all flex items-center gap-4 group border-2 border-cyan-600/30 backdrop-blur-sm bg-opacity-90"
              >
                <div className="bg-cyan-600/30 p-3 rounded-lg group-hover:bg-cyan-600/50 border border-cyan-500/50 transition-colors">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex-grow text-start">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {t('links.support.title')}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {t('links.support.email')}
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </Link>
              {t('download.googlePlayUrl') && (
                <a
                  href={t('download.googlePlayUrl')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl hover:border-cyan-500/50 transition-all flex items-center gap-4 group border-2 border-cyan-600/30 backdrop-blur-sm bg-opacity-90"
                >
                  <div className="bg-green-600/30 p-3 rounded-lg group-hover:bg-green-600/50 border border-green-500/50 transition-colors">
                    <Download className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="flex-grow text-start">
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {t('links.googlePlay.title')}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {t('links.googlePlay.description')}
                    </p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="twilight-footer-bar text-white py-8 px-4 mt-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-4 flex justify-center">
              <Logo size="md" />
            </div>
            <p className="text-gray-400 mb-2">{t('footer.copyright')}</p>
            <p className="text-sm text-gray-400">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
              <Link
                href={`${localePrefix(locale)}/bit-scope/support`}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                {tCommon('support')}
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href={`${localePrefix(locale)}/bit-scope/privacy`}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                {tCommon('privacyPolicy')}
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href={`${localePrefix(locale)}/bit-scope/terms`}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                {tCommon('termsOfService')}
              </Link>
            </div>
            <div className="mt-4 flex justify-center">
              <a
                href="https://buymeacoffee.com/sivzuk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity"
                aria-label={tHome('footer.support')}
              >
                <Image
                  src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
                  alt={tHome('footer.support')}
                  width={145}
                  height={40}
                  className="h-auto"
                  unoptimized
                />
              </a>
            </div>
          </div>
        </footer>

        <DownloadStoreFab
          accent="cyan"
          appStoreUrl={t('download.appStoreUrl')}
          googlePlayUrl={t('download.googlePlayUrl')}
          appStoreAlt={t('download.appStoreAlt')}
          googlePlayAlt={t('download.googlePlayAlt')}
        utmContent="bit-scope"
        />
      </div>
    </>
  );
}
