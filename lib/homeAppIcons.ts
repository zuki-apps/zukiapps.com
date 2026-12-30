import type { HomeAppId } from '@/lib/homeApps';

/** WebP grid/carousel icons (256px) — bump ?v= after re-running scripts/optimize-home-images.mjs */
const v = '8';

export const HOME_APP_ICON_WEBP: Record<HomeAppId, string> = {
  zulist: `/images/zulist-icon.webp?v=${v}`,
  'hush-gallery': `/images/hush-gallery-icon.webp?v=${v}`,
  'whistle-camera': `/images/whistle-camera-icon.webp?v=${v}`,
  'geo-calc': `/images/geo-calc-icon.webp?v=${v}`,
  'power-interval-timer': `/images/power-interval-timer-icon.webp?v=${v}`,
  'bit-scope': `/images/bit-scope-icon.webp?v=${v}`,
  'track-ledger': `/images/track-ledger-icon.webp?v=${v}`,
  'noise-meter-shusher': `/images/noise-meter-shusher-icon.webp?v=${v}`,
  'paratrooper-blitz': `/images/paratrooper-blitz-icon.webp?v=${v}`,
  'sudoku-puzzle': `/images/sudoku-puzzle-icon.webp?v=${v}`,
  'tempo-lab-pro': `/images/tempo-lab-pro-icon.webp?v=${v}`,
  'football-trivia': `/images/football-trivia-icon.webp?v=${v}`,
  'fun-facts-trivia': `/images/fun-facts-trivia-icon.webp?v=${v}`,
  'zuli-collage': `/images/zuli-collage-icon.webp?v=${v}`,
  timesince: `/images/timesince-icon.webp?v=${v}`,
  toldya: `/images/toldya-icon.webp?v=${v}`,
  eventtick: `/images/eventtick-icon.webp?v=${v}`,
  'tally-nudge': `/images/tally-nudge-icon.webp?v=${v}`,
  blockiva: `/images/blockiva-icon.webp?v=${v}`,
  'photo-stamp': `/images/photo-stamp-icon.webp?v=${v}`,
  'contacts-toolbox': `/images/contacts-toolbox-icon.webp?v=${v}`,
  'coloring-my-photo': `/images/coloring-my-photo-icon.webp?v=${v}`,
  'ztl-guard': `/images/ztl-guard-icon.webp?v=${v}`,
  questivo: `/images/questivo-icon.webp?v=${v}`,
  drawingpilot: `/images/drawingpilot-icon.webp?v=${v}`,
  trickyrooms: `/images/trickyrooms-icon.webp?v=${v}`,
  triggerlab: `/images/triggerlab-icon.webp?v=${v}`,
};
