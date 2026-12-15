import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/routing';
import { buildCanonical, buildLanguageAlternates, getSiteUrl, openGraphLocale } from '@/lib/hreflang';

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
  
  const title = locale === 'he' 
    ? 'מחיקת חשבון - Hush Gallery | Zuki Apps'
    : locale === 'ko'
    ? 'Hush Gallery 계정 삭제 방법 | Zuki Apps'
    : 'How to Delete Your Hush Gallery Account | Zuki Apps';
  const description = locale === 'he' 
    ? 'למד כיצד למחוק את חשבון Hush Gallery שלך. הוראות מפורטות למחיקת חשבון וכל המידע הרלוונטי.'
    : locale === 'ko'
    ? 'Hush Gallery 계정 삭제 방법: 설정 → 계정 → 계정 삭제. 삭제되는 데이터와 서버에서 삭제되기까지 걸리는 기간을 안내합니다.'
    : 'How to delete your Hush Gallery account: Settings → Account → Delete Account. What gets deleted, and how long removal from our servers takes.';
  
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
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

