import {
  BLOCKIVA_PUBLISHED,
  COLORING_MY_PHOTO_PUBLISHED,
  CONTACTS_TOOLBOX_PUBLISHED,
  EVENTTICK_PUBLISHED,
  GEO_CALC_PUBLISHED,
  PHOTO_STAMP_PUBLISHED,
  TALLY_NUDGE_PUBLISHED,
  TIMESINCE_PUBLISHED,
  TOLDYA_PUBLISHED,
  ZTL_GUARD_PUBLISHED,
  ZULI_COLLAGE_PUBLISHED,
  QUESTIVO_PUBLISHED,
  DRAWINGPILOT_PUBLISHED,
  TRICKYROOMS_PUBLISHED,
  TRIGGERLAB_PUBLISHED,
} from '@/lib/appPublishState';

/**
 * Canonical home grid / carousel app order — keep AppsGrid and AppsCarousel maps in sync.
 * Pilots stay listed here for catalog order, but only appear on home when their `*_PUBLISHED` flag is true.
 */
export const HOME_APP_IDS = [
  'zulist',
  'hush-gallery',
  'whistle-camera',
  'geo-calc',
  'power-interval-timer',
  'bit-scope',
  'track-ledger',
  'noise-meter-shusher',
  'paratrooper-blitz',
  'sudoku-puzzle',
  'tempo-lab-pro',
  'football-trivia',
  'fun-facts-trivia',
  'zuli-collage',
  'timesince',
  'toldya',
  'eventtick',
  'tally-nudge',
  'blockiva',
  'photo-stamp',
  'contacts-toolbox',
  'coloring-my-photo',
  'ztl-guard',
  'questivo',
  'drawingpilot',
  'trickyrooms',
  'triggerlab',
] as const;

export type HomeAppId = (typeof HOME_APP_IDS)[number];

/** Apps that require an explicit publish flag before appearing on the home grid / carousel / “Other apps”. */
const HOME_PUBLISH_REQUIRED: Partial<Record<HomeAppId, boolean>> = {
  'geo-calc': GEO_CALC_PUBLISHED,
  'zuli-collage': ZULI_COLLAGE_PUBLISHED,
  timesince: TIMESINCE_PUBLISHED,
  toldya: TOLDYA_PUBLISHED,
  eventtick: EVENTTICK_PUBLISHED,
  'tally-nudge': TALLY_NUDGE_PUBLISHED,
  blockiva: BLOCKIVA_PUBLISHED,
  'photo-stamp': PHOTO_STAMP_PUBLISHED,
  'contacts-toolbox': CONTACTS_TOOLBOX_PUBLISHED,
  'coloring-my-photo': COLORING_MY_PHOTO_PUBLISHED,
  'ztl-guard': ZTL_GUARD_PUBLISHED,
  questivo: QUESTIVO_PUBLISHED,
  drawingpilot: DRAWINGPILOT_PUBLISHED,
  trickyrooms: TRICKYROOMS_PUBLISHED,
  triggerlab: TRIGGERLAB_PUBLISHED,
};

/** Home-visible apps (respects publish flags). */
export function getPublishedHomeAppIds(): HomeAppId[] {
  return HOME_APP_IDS.filter((id) => {
    const published = HOME_PUBLISH_REQUIRED[id];
    return published === undefined ? true : published;
  });
}

/** Apps shown in "Other Zuki Apps" on each product page, closest topic first (growth plan 3.7). */
const RELATED_APPS: Record<HomeAppId, readonly HomeAppId[]> = {
  zulist: ['toldya', 'contacts-toolbox', 'questivo', 'tally-nudge'],
  'hush-gallery': ['whistle-camera', 'photo-stamp', 'zuli-collage', 'contacts-toolbox'],
  'whistle-camera': ['hush-gallery', 'photo-stamp', 'zuli-collage', 'coloring-my-photo'],
  'geo-calc': ['track-ledger', 'ztl-guard', 'photo-stamp', 'bit-scope'],
  'power-interval-timer': ['tempo-lab-pro', 'triggerlab', 'timesince', 'tally-nudge'],
  'bit-scope': ['geo-calc', 'contacts-toolbox', 'noise-meter-shusher', 'track-ledger'],
  'track-ledger': ['geo-calc', 'ztl-guard', 'power-interval-timer', 'photo-stamp'],
  'noise-meter-shusher': ['tempo-lab-pro', 'power-interval-timer', 'bit-scope', 'tally-nudge'],
  'paratrooper-blitz': ['blockiva', 'sudoku-puzzle', 'trickyrooms', 'football-trivia'],
  'sudoku-puzzle': ['blockiva', 'trickyrooms', 'fun-facts-trivia', 'paratrooper-blitz'],
  'tempo-lab-pro': ['noise-meter-shusher', 'power-interval-timer', 'tally-nudge', 'timesince'],
  'football-trivia': ['fun-facts-trivia', 'questivo', 'sudoku-puzzle', 'toldya'],
  'fun-facts-trivia': ['football-trivia', 'questivo', 'trickyrooms', 'sudoku-puzzle'],
  'zuli-collage': ['coloring-my-photo', 'photo-stamp', 'drawingpilot', 'hush-gallery'],
  timesince: ['tally-nudge', 'eventtick', 'power-interval-timer', 'toldya'],
  toldya: ['questivo', 'zulist', 'timesince', 'fun-facts-trivia'],
  eventtick: ['timesince', 'tally-nudge', 'zulist', 'toldya'],
  'tally-nudge': ['timesince', 'eventtick', 'power-interval-timer', 'zulist'],
  blockiva: ['sudoku-puzzle', 'trickyrooms', 'paratrooper-blitz', 'fun-facts-trivia'],
  'photo-stamp': ['zuli-collage', 'whistle-camera', 'geo-calc', 'hush-gallery'],
  'contacts-toolbox': ['zulist', 'hush-gallery', 'bit-scope', 'toldya'],
  'coloring-my-photo': ['drawingpilot', 'zuli-collage', 'photo-stamp', 'whistle-camera'],
  'ztl-guard': ['geo-calc', 'track-ledger', 'photo-stamp', 'eventtick'],
  questivo: ['toldya', 'fun-facts-trivia', 'football-trivia', 'zulist'],
  drawingpilot: ['coloring-my-photo', 'zuli-collage', 'photo-stamp', 'whistle-camera'],
  trickyrooms: ['sudoku-puzzle', 'blockiva', 'fun-facts-trivia', 'paratrooper-blitz'],
  triggerlab: ['power-interval-timer', 'tempo-lab-pro', 'timesince', 'tally-nudge'],
};

/** Related published apps for a product page; unpublished picks are skipped and the rest filled in home order. */
export function getRelatedAppIds(currentAppId: string, limit = 4): HomeAppId[] {
  const published = getPublishedHomeAppIds().filter((id) => id !== currentAppId);
  const related = (RELATED_APPS[currentAppId as HomeAppId] ?? []).filter((id) => published.includes(id));
  return [...related, ...published.filter((id) => !related.includes(id))].slice(0, limit);
}
