import { Metadata } from 'next';
import { legalCopy } from '@/lib/legalMeta';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, pageRobots, openGraphLocale } from '@/lib/hreflang';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'zulist.terms' });
  
  const title = `${t('title')} - ZuList | Zuki Apps`;
  const description = legalCopy(locale, 'terms', 'ZuList');
  
  return {
    title,
    description,
    keywords: [
      'ZuList terms',
      'terms of service',
      'shopping list app terms',
      'app terms and conditions',
      'ZuList legal',
      'user agreement'
    ],
    alternates: {
      canonical: buildCanonical(locale, '/zulist/terms'),
      languages: buildLanguageAlternates('/zulist/terms'),
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale(locale),
      url: buildCanonical(locale, '/zulist/terms'),
      siteName: 'Zuki Apps',
      title,
      description,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    robots: pageRobots(locale, '/zulist/terms'),
  };
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

