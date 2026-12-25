/**
 * Hush Gallery how-to guides (all locales).
 * Copy: messages/apps/hush-gallery/{locale}.json → hushGallery.guides.items.{slug}.
 */
export const HUSH_GALLERY_GUIDES_PATH = '/hush-gallery/guides';

/** Guides set their own Open Graph data, which drops the inherited image: reuse the app's. */
export const HUSH_GALLERY_GUIDES_OG_IMAGE = 'https://zukiapps.com/hush-gallery/opengraph-image';

export const HUSH_GALLERY_GUIDE_SLUGS = [
  'hide-photos-from-any-app',
  'hide-whatsapp-photos',
  'hide-telegram-photos',
  'hide-photos-iphone-without-hidden-album',
] as const;

export type HushGalleryGuideSlug = (typeof HUSH_GALLERY_GUIDE_SLUGS)[number];

/** First published; also the dateModified until a guide changes. */
export const HUSH_GALLERY_GUIDES_PUBLISHED = '2026-12-16';

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
};

export type GuideFaqItem = { question: string; answer: string };

export type Guide = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  sections: GuideSection[];
  faq: GuideFaqItem[];
};

export function isHushGalleryGuideSlug(value: string): value is HushGalleryGuideSlug {
  return (HUSH_GALLERY_GUIDE_SLUGS as readonly string[]).includes(value);
}
