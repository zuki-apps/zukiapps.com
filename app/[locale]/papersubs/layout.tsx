import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/routing';
import {
  PAPERSUBS_PILOT,
  PAPERSUBS_PUBLISHED,
  PAPERSUBS_UNDER_CONSTRUCTION,
} from '@/lib/appPublishState';
import { buildProductPageMetadata } from '@/lib/productSeo';
import ProductStructuredDataBlock from '@/components/ProductStructuredDataBlock';
import AppClientMessages from '@/components/AppClientMessages';

const PAPERSUBS_INDEXABLE = PAPERSUBS_PUBLISHED || PAPERSUBS_PILOT;
const PAPERSUBS_ROBOTS = PAPERSUBS_INDEXABLE
  ? undefined
  : PAPERSUBS_UNDER_CONSTRUCTION
    ? { index: false, follow: true }
    : { index: false, follow: true };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'paperSubs' });

  const meta = buildProductPageMetadata({
    locale,
    appPath: '/papersubs',
    t,
    keywords: [
      'Paper Subs',
      'sea battle game',
      'pen and paper naval game',
      'submarine board game',
      'com.zuki.apps.papersubs',
    ],
  });

  return {
    ...meta,
    robots: PAPERSUBS_ROBOTS ?? meta.robots,
  };
}

export default async function PaperSubsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <ProductStructuredDataBlock locale={locale} slug="papersubs" />
      <AppClientMessages locale={locale} appFolder="papersubs">
        {children}
      </AppClientMessages>
    </>
  );
}
