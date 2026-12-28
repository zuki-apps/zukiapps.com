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
  const t = await getTranslations({ locale, namespace: 'hushGallery.deleteAccount' });
  
  const title = `${legalCopy(locale, 'deleteAccountTitle', 'Hush Gallery')} | Zuki Apps`;
  const description = legalCopy(locale, 'deleteAccount', 'Hush Gallery');
  
  return {
    title,
    description,
    keywords: [
      'delete Hush Gallery account',
      'account deletion',
      'remove account',
      'delete user account',
      'Hush Gallery account management'
    ],
    alternates: {
      canonical: buildCanonical(locale, '/hush-gallery/delete-account'),
      languages: buildLanguageAlternates('/hush-gallery/delete-account'),
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale(locale),
      url: buildCanonical(locale, '/hush-gallery/delete-account'),
      siteName: 'Zuki Apps',
      title,
      description,
    },
    robots: pageRobots(locale, '/hush-gallery/delete-account'),
  };
}

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

