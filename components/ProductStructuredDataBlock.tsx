import { getTranslations } from 'next-intl/server';
import BreadcrumbsStructuredData from '@/components/BreadcrumbsStructuredData';
import ProductRootOnly from '@/components/ProductRootOnly';
import SoftwareApplicationStructuredData from '@/components/SoftwareApplicationStructuredData';
import { FaqStructuredData, HowToStructuredData, VideoStructuredData } from '@/components/FaqHowToStructuredData';
import { getAppStoreRating } from '@/lib/appStoreRatings';
import { getProductApp, type ProductAppSlug } from '@/lib/productApps';
import { getSiteUrl } from '@/lib/hreflang';

type FaqItem = { question: string; answer: string };
type HowToStep = { number?: string; title: string; description: string };
type ScreenshotItem = { image: string; alt?: string };

type ProductStructuredDataBlockProps = {
  locale: string;
  slug: ProductAppSlug;
};

export default async function ProductStructuredDataBlock({
  locale,
  slug,
}: ProductStructuredDataBlockProps) {
  const config = getProductApp(slug);
  const t = await getTranslations({ locale, namespace: config.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const faqItems = (t.has('faq.items') ? (t.raw('faq.items') as FaqItem[]) : undefined) ?? [];
  const howToSteps = (t.has('howToUse.steps') ? (t.raw('howToUse.steps') as HowToStep[]) : undefined) ?? [];
  const screenshotItems =
    (t.has('screenshots.items') ? (t.raw('screenshots.items') as ScreenshotItem[]) : undefined) ?? [];
  const structuredDescription = t.has('hero.structuredDataDescription')
    ? t('hero.structuredDataDescription')
    : t('hero.description');
  const baseUrl = getSiteUrl();
  const screenshotUrls = screenshotItems
    .map((item) => item.image)
    .filter((src): src is string => typeof src === 'string' && src.length > 0)
    .map((src) => (src.startsWith('http') ? src : `${baseUrl}${src}`));
  const storeRating = getAppStoreRating(config.appPath);

  const productName = t.has('hero.productName') ? t('hero.productName') : t('hero.title');

  return (
    <ProductRootOnly>
      <BreadcrumbsStructuredData
        locale={locale}
        items={[
          { name: tCommon('home'), path: '/' },
          { name: productName, path: config.appPath },
        ]}
      />
      <SoftwareApplicationStructuredData
        locale={locale}
        appPath={config.appPath}
        appName={productName}
        appDescription={structuredDescription}
        operatingSystem={config.operatingSystem ?? 'iOS,Android'}
        applicationCategory={config.applicationCategory}
        offers={{ price: '0', priceCurrency: 'USD' }}
        aggregateRating={storeRating}
        screenshotUrls={screenshotUrls}
        appStoreUrl={t('download.appStoreUrl')}
        googlePlayUrl={t('download.googlePlayUrl')}
      />
      {faqItems.length > 0 && <FaqStructuredData id={config.faqId} items={faqItems} />}
      <VideoStructuredData slug={slug} description={t.has('hero.metaDescription') ? t('hero.metaDescription') : t('hero.description')} />
      {howToSteps.length > 0 && (
        <HowToStructuredData
          id={config.howToId}
          name={t('howToUse.title')}
          description={t('hero.description')}
          steps={howToSteps}
        />
      )}
    </ProductRootOnly>
  );
}
