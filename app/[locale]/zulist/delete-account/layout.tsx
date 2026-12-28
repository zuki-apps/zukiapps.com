import { Metadata } from 'next';
import { legalCopy } from '@/lib/legalMeta';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, pageRobots, getSiteUrl, openGraphLocale } from '@/lib/hreflang';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    return {};
  }

  const baseUrl = getSiteUrl();
  const t = await getTranslations({ locale, namespace: 'zulist.deleteAccount' });
  
  const title = `${legalCopy(locale, 'deleteAccountTitle', 'ZuList')} | Zuki Apps`;
  const description = legalCopy(locale, 'deleteAccount', 'ZuList');
  
  return {
    title,
    description,
    keywords: [
      'delete ZuList account',
      'account deletion',
      'remove account',
      'delete user account',
      'ZuList account management'
    ],
    alternates: {
      canonical: buildCanonical(locale, '/zulist/delete-account'),
      languages: buildLanguageAlternates('/zulist/delete-account'),
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale(locale),
      url: buildCanonical(locale, '/zulist/delete-account'),
      siteName: 'Zuki Apps',
      title,
      description,
    },
    robots: pageRobots(locale, '/zulist/delete-account'),
  };
}

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

