import { MetadataRoute } from 'next';
import { ZULI_COLLAGE_PUBLISHED, ZULI_COLLAGE_PILOT, TOLDYA_PILOT, TOLDYA_PUBLISHED, TIMESINCE_PILOT, TIMESINCE_PUBLISHED, TIMESINCE_UNDER_CONSTRUCTION, GEO_CALC_PILOT, GEO_CALC_PUBLISHED, GEO_CALC_UNDER_CONSTRUCTION, ROAMGUARD_UNDER_CONSTRUCTION, ROAMGUARD_PILOT, ROAMGUARD_PUBLISHED, QUESTIVO_UNDER_CONSTRUCTION, QUESTIVO_PILOT, QUESTIVO_PUBLISHED, COLORING_MY_PHOTO_UNDER_CONSTRUCTION, COLORING_MY_PHOTO_PILOT, COLORING_MY_PHOTO_PUBLISHED, PHOTO_STAMP_UNDER_CONSTRUCTION, PHOTO_STAMP_PILOT, PHOTO_STAMP_PUBLISHED, BLOCKIVA_UNDER_CONSTRUCTION, BLOCKIVA_PILOT, BLOCKIVA_PUBLISHED, EVENTTICK_UNDER_CONSTRUCTION, EVENTTICK_PILOT, EVENTTICK_PUBLISHED, TALLY_NUDGE_UNDER_CONSTRUCTION, TALLY_NUDGE_PILOT, TALLY_NUDGE_PUBLISHED, ZTL_GUARD_UNDER_CONSTRUCTION, ZTL_GUARD_PILOT, ZTL_GUARD_PUBLISHED, CONTACTS_TOOLBOX_UNDER_CONSTRUCTION, CONTACTS_TOOLBOX_PILOT, CONTACTS_TOOLBOX_PUBLISHED, TRICKYROOMS_UNDER_CONSTRUCTION, TRICKYROOMS_PILOT, TRICKYROOMS_PUBLISHED, TRIGGERLAB_UNDER_CONSTRUCTION, TRIGGERLAB_PILOT, TRIGGERLAB_PUBLISHED, DRAWINGPILOT_UNDER_CONSTRUCTION, DRAWINGPILOT_PILOT, DRAWINGPILOT_PUBLISHED, PAPERSUBS_UNDER_CONSTRUCTION, PAPERSUBS_PILOT, PAPERSUBS_PUBLISHED } from '@/lib/appPublishState';
import { routing } from '@/routing';
import { getSiteUrl } from '@/lib/hreflang';
import {
  type SitemapRouteMeta,
  joinPublicUrl,
  getDefaultSitemapLastModified,
  resolveRouteLastModified,
  buildLanguageAlternateMap,
} from '@/lib/sitemap-build';
import { getIndexedLocales } from '@/lib/appLocales';
import { HUSH_GALLERY_GUIDES_PATH, HUSH_GALLERY_GUIDE_SLUGS } from '@/lib/hushGalleryGuides';

/**
 * Static routes for sitemap generation.
 * Dynamic/private routes (e.g. /zulist/invite/[id]) are intentionally omitted.
 *
 * LastModified resolution (per URL):
 * 1. route.lastModified if set
 * 2. Else if SITEMAP_USE_GIT=true: git log -1 on route's page.tsx (or sourceFile)
 * 3. Else: SITE_LASTMOD env (ISO) or new Date()
 *
 * Git/spawnSync runs only when Next generates this module at build time; set
 * SITEMAP_USE_GIT=true on Cloudflare/CI where .git exists. Omit on hosts without git.
 */
const routes: SitemapRouteMeta[] = [
  { path: '', priority: 1.0, changefreq: 'weekly' },
  { path: '/about', priority: 0.7, changefreq: 'monthly' },
  { path: '/new-year-resolutions', priority: 0.7, changefreq: 'yearly' },
  { path: '/tools', priority: 0.8, changefreq: 'monthly' },
  { path: '/privacy', priority: 0.55, changefreq: 'yearly' },
  { path: '/accessibility', priority: 0.55, changefreq: 'yearly' },
  { path: '/zulist', priority: 0.9, changefreq: 'weekly' },
  { path: '/zulist/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/zulist/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/zulist/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/zulist/delete-account', priority: 0.3, changefreq: 'yearly' },
  { path: '/zulist/delete-data', priority: 0.3, changefreq: 'yearly' },
  { path: '/hush-gallery', priority: 0.9, changefreq: 'weekly' },
  { path: '/hush-gallery/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/hush-gallery/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/hush-gallery/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/hush-gallery/delete-account', priority: 0.3, changefreq: 'yearly' },
  { path: HUSH_GALLERY_GUIDES_PATH, priority: 0.6, changefreq: 'monthly' },
  ...HUSH_GALLERY_GUIDE_SLUGS.map(
    (slug) => ({ path: `${HUSH_GALLERY_GUIDES_PATH}/${slug}`, priority: 0.7, changefreq: 'monthly' }) satisfies SitemapRouteMeta
  ),
  { path: '/whistle-camera', priority: 0.9, changefreq: 'weekly' },
  { path: '/whistle-camera/fishing-selfies', priority: 0.8, changefreq: 'monthly' },
  { path: '/whistle-camera/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/whistle-camera/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/whistle-camera/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/power-interval-timer', priority: 0.9, changefreq: 'weekly' },
  { path: '/power-interval-timer/interval-timer', priority: 0.8, changefreq: 'monthly' },
  { path: '/power-interval-timer/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/power-interval-timer/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/power-interval-timer/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/bit-scope', priority: 0.9, changefreq: 'weekly' },
  { path: '/bit-scope/binary-hex-converter', priority: 0.8, changefreq: 'monthly' },
  { path: '/bit-scope/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/bit-scope/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/bit-scope/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/track-ledger', priority: 0.9, changefreq: 'weekly' },
  { path: '/track-ledger/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/track-ledger/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/track-ledger/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/noise-meter-shusher', priority: 0.9, changefreq: 'weekly' },
  { path: '/noise-meter-shusher/decibel-chart', priority: 0.8, changefreq: 'monthly' },
  { path: '/noise-meter-shusher/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/noise-meter-shusher/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/noise-meter-shusher/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/paratrooper-blitz', priority: 0.9, changefreq: 'weekly' },
  { path: '/paratrooper-blitz/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/paratrooper-blitz/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/paratrooper-blitz/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/sudoku-puzzle', priority: 0.9, changefreq: 'weekly' },
  { path: '/sudoku-puzzle/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/sudoku-puzzle/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/sudoku-puzzle/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/tempo-lab-pro', priority: 0.9, changefreq: 'weekly' },
  { path: '/tempo-lab-pro/tap-tempo', priority: 0.8, changefreq: 'monthly' },
  { path: '/tempo-lab-pro/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/tempo-lab-pro/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/tempo-lab-pro/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/football-trivia', priority: 0.9, changefreq: 'weekly' },
  { path: '/football-trivia/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/football-trivia/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/football-trivia/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/fun-facts-trivia', priority: 0.9, changefreq: 'weekly' },
  { path: '/fun-facts-trivia/privacy', priority: 0.5, changefreq: 'monthly' },
  { path: '/fun-facts-trivia/terms', priority: 0.5, changefreq: 'monthly' },
  { path: '/fun-facts-trivia/support', priority: 0.7, changefreq: 'monthly' },
  { path: '/dsa-compliance', priority: 0.6, changefreq: 'monthly' },
  ...(TOLDYA_PUBLISHED || TOLDYA_PILOT
    ? [
        { path: '/toldya', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        // Store compliance URLs — indexed while published.
        { path: '/toldya/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/toldya/child-safety', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/toldya/community', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/toldya/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/toldya/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/toldya/delete-account', priority: 0.35, changefreq: 'yearly' } satisfies SitemapRouteMeta,
      ]
    : []),
  ...(ZULI_COLLAGE_PUBLISHED || ZULI_COLLAGE_PILOT
    ? [
        { path: '/zuli-collage', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/zuli-collage/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/zuli-collage/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/zuli-collage/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : []),
  ...(TIMESINCE_PUBLISHED || TIMESINCE_PILOT
    ? [
        { path: '/timesince', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/timesince/days-since-calculator', priority: 0.8, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/timesince/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/timesince/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/timesince/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : TIMESINCE_UNDER_CONSTRUCTION
      ? [
          { path: '/timesince', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/timesince/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/timesince/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/timesince/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(GEO_CALC_PUBLISHED || GEO_CALC_PILOT
    ? [
        { path: '/geo-calc', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/geo-calc/coordinate-converter', priority: 0.8, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/geo-calc/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/geo-calc/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/geo-calc/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : GEO_CALC_UNDER_CONSTRUCTION
      ? [
          { path: '/geo-calc', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/geo-calc/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/geo-calc/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/geo-calc/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(ROAMGUARD_PUBLISHED || ROAMGUARD_PILOT
    ? [
        { path: '/roamguard', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/roamguard/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/roamguard/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/roamguard/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : ROAMGUARD_UNDER_CONSTRUCTION
      ? [
          { path: '/roamguard/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/roamguard/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/roamguard/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(PAPERSUBS_PUBLISHED || PAPERSUBS_PILOT
    ? [
        { path: '/papersubs', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/papersubs/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/papersubs/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/papersubs/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : PAPERSUBS_UNDER_CONSTRUCTION
      ? [
          { path: '/papersubs/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/papersubs/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/papersubs/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(QUESTIVO_PUBLISHED || QUESTIVO_PILOT
    ? [
        { path: '/questivo', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/questivo/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/questivo/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/questivo/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/questivo/delete-account', priority: 0.3, changefreq: 'yearly' } satisfies SitemapRouteMeta,
      ]
    : QUESTIVO_UNDER_CONSTRUCTION
      ? [
          { path: '/questivo/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/questivo/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/questivo/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/questivo/delete-account', priority: 0.3, changefreq: 'yearly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(COLORING_MY_PHOTO_PUBLISHED || COLORING_MY_PHOTO_PILOT
    ? [
        { path: '/coloring-my-photo', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/coloring-my-photo/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/coloring-my-photo/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/coloring-my-photo/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : COLORING_MY_PHOTO_UNDER_CONSTRUCTION
      ? [
          { path: '/coloring-my-photo', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/coloring-my-photo/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/coloring-my-photo/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/coloring-my-photo/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(PHOTO_STAMP_PUBLISHED || PHOTO_STAMP_PILOT
    ? [
        { path: '/photo-stamp', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/photo-stamp/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/photo-stamp/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/photo-stamp/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : PHOTO_STAMP_UNDER_CONSTRUCTION
      ? [
          { path: '/photo-stamp', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/photo-stamp/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/photo-stamp/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/photo-stamp/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(BLOCKIVA_PUBLISHED || BLOCKIVA_PILOT
    ? [
        { path: '/blockiva', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/blockiva/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/blockiva/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/blockiva/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : BLOCKIVA_UNDER_CONSTRUCTION
      ? [
          { path: '/blockiva', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/blockiva/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/blockiva/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/blockiva/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(EVENTTICK_PUBLISHED || EVENTTICK_PILOT
    ? [
        { path: '/eventtick', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/eventtick/countdown-calculator', priority: 0.8, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/eventtick/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/eventtick/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/eventtick/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : EVENTTICK_UNDER_CONSTRUCTION
      ? [
          { path: '/eventtick', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/eventtick/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/eventtick/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/eventtick/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(TALLY_NUDGE_PUBLISHED || TALLY_NUDGE_PILOT
    ? [
        { path: '/tally-nudge', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/tally-nudge/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/tally-nudge/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/tally-nudge/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : TALLY_NUDGE_UNDER_CONSTRUCTION
      ? [
          { path: '/tally-nudge', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/tally-nudge/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/tally-nudge/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/tally-nudge/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(ZTL_GUARD_PUBLISHED || ZTL_GUARD_PILOT
    ? [
        { path: '/ztl-guard', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/ztl-guard/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/ztl-guard/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/ztl-guard/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/ztl-guard/delete-account', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : ZTL_GUARD_UNDER_CONSTRUCTION
      ? [
          { path: '/ztl-guard', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/ztl-guard/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/ztl-guard/delete-account', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/ztl-guard/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/ztl-guard/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(CONTACTS_TOOLBOX_PUBLISHED || CONTACTS_TOOLBOX_PILOT
    ? [
        { path: '/contacts-toolbox', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/contacts-toolbox/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/contacts-toolbox/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/contacts-toolbox/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : CONTACTS_TOOLBOX_UNDER_CONSTRUCTION
      ? [
          { path: '/contacts-toolbox', priority: 0.55, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/contacts-toolbox/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/contacts-toolbox/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/contacts-toolbox/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(TRICKYROOMS_PUBLISHED || TRICKYROOMS_PILOT
    ? [
        { path: '/trickyrooms', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/trickyrooms/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/trickyrooms/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/trickyrooms/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : TRICKYROOMS_UNDER_CONSTRUCTION
      ? [
          { path: '/trickyrooms/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/trickyrooms/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/trickyrooms/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(TRIGGERLAB_PUBLISHED || TRIGGERLAB_PILOT
    ? [
        { path: '/triggerlab', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/triggerlab/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/triggerlab/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/triggerlab/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : TRIGGERLAB_UNDER_CONSTRUCTION
      ? [
          { path: '/triggerlab/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/triggerlab/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/triggerlab/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  ...(DRAWINGPILOT_PUBLISHED || DRAWINGPILOT_PILOT
    ? [
        { path: '/drawingpilot', priority: 0.9, changefreq: 'weekly' } satisfies SitemapRouteMeta,
        { path: '/drawingpilot/support', priority: 0.7, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/drawingpilot/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        { path: '/drawingpilot/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
      ]
    : DRAWINGPILOT_UNDER_CONSTRUCTION
      ? [
          { path: '/drawingpilot/privacy', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/drawingpilot/terms', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
          { path: '/drawingpilot/support', priority: 0.5, changefreq: 'monthly' } satisfies SitemapRouteMeta,
        ]
      : []),
  { path: '/dreambit-legacy', priority: 0.55, changefreq: 'yearly' },
  { path: '/dreambit-legacy/privacy', priority: 0.4, changefreq: 'yearly' },
  { path: '/dreambit-legacy/terms', priority: 0.4, changefreq: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const defaultLastModified = getDefaultSitemapLastModified();
  const sitemapEntries: MetadataRoute.Sitemap = [];

  routing.locales.forEach((locale) => {
    const localeSegment =
      locale === routing.defaultLocale && routing.localePrefix === 'as-needed'
        ? ''
        : locale;

    routes.forEach((route) => {
      const pathLocales = getIndexedLocales(route.path, routing.locales);
      if (!pathLocales.includes(locale)) return;
      const url = joinPublicUrl(baseUrl, localeSegment, route.path);
      const lastModified = resolveRouteLastModified(route, defaultLastModified);
      const alternates = buildLanguageAlternateMap(
        baseUrl,
        pathLocales,
        routing.defaultLocale,
        routing.localePrefix,
        route.path
      );

      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency: route.changefreq,
        priority: route.priority,
        alternates: {
          languages: alternates,
        },
      });
    });
  });

  return sitemapEntries;
}
