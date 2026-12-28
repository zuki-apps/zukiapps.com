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
  const t = await getTranslations({ locale, namespace: 'zulist.deleteData' });
  
  const title = `${legalCopy(locale, 'deleteDataTitle', 'ZuList')} | Zuki Apps`;
  const description = legalCopy(locale, 'deleteData', 'ZuList');
  
  return {
    title,
    description,
    keywords: [
      'delete ZuList data',
      'data deletion',
      'remove data',
      'delete user data',
      'ZuList data management',
      'GDPR data deletion'
    ],
    alternates: {
      canonical: buildCanonical(locale, '/zulist/delete-data'),
      languages: buildLanguageAlternates('/zulist/delete-data'),
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale(locale),
      url: buildCanonical(locale, '/zulist/delete-data'),
      siteName: 'Zuki Apps',
      title,
      description,
    },
    robots: pageRobots(locale, '/zulist/delete-data'),
  };
}

export default function DeleteDataLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

