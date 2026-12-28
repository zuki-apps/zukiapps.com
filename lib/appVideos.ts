import type { ProductAppSlug } from '@/lib/productApps';

export type AppVideo = {
  /** YouTube video id on https://www.youtube.com/@ZukiApps */
  id: string;
  /** Title as published on YouTube */
  title: string;
  /** Publish date on YouTube (UTC) */
  uploadDate: string;
};

/** One promo video per app. A new video also needs a new `public/images/{slug}/video-poster.webp`. */
export const APP_VIDEOS: Partial<Record<ProductAppSlug, AppVideo>> = {
  'bit-scope': {
    id: 'HQL6yW1mimE',
    title: "See Every Bit: Binary, Hex & IEEE 754 | Bit Scope",
    uploadDate: '2026-12-27',
  },
  'blockiva': {
    id: 'OdRMRuLsbB4',
    title: "Blockiva – Block Puzzle: Place. Clear. Survive the Rule.",
    uploadDate: '2026-12-27',
  },
  'coloring-my-photo': {
    id: '-P9m17hQ5uo',
    title: "Coloring My Photo: Turn Your Photos Into Color-by-Number Pages",
    uploadDate: '2026-12-27',
  },
  'contacts-toolbox': {
    id: 'ErtPNq8XHhY',
    title: "Contacts Toolbox: Find Duplicates & Clean Up Your Address Book",
    uploadDate: '2026-12-27',
  },
  'drawingpilot': {
    id: 'lnomAHQhe6Y',
    title: "DrawingPilot: Trace Any Photo Onto Paper With Your Camera",
    uploadDate: '2026-12-27',
  },
  'eventtick': {
    id: 'lkPr3v1Ih8g',
    title: "EventTick: Count Down to the Days That Matter | Countdown Widgets",
    uploadDate: '2026-12-27',
  },
  'football-trivia': {
    id: 'simKUBpNv34',
    title: "Football Trivia Master — 450+ Questions, Beat the Clock",
    uploadDate: '2026-12-27',
  },
  'fun-facts-trivia': {
    id: 'noOCrRASGYU',
    title: "Beat the Clock in 8 Categories | Fun Facts! Trivia",
    uploadDate: '2026-12-27',
  },
  'geo-calc': {
    id: 'FCNV3OBFmYs',
    title: "Convert Coordinates Offline: DD, DMS, UTM, MGRS — GEO Calc",
    uploadDate: '2026-12-27',
  },
  'hush-gallery': {
    id: 'ML94QnDE1NI',
    title: "Hush Gallery — Hide Photos & Videos in a Private Vault",
    uploadDate: '2026-12-28',
  },
  'noise-meter-shusher': {
    id: 'fGkXSQB6xVE',
    title: "How Loud Is It, Really? Live dB Meter | Noise Meter — Shusher",
    uploadDate: '2026-12-27',
  },
  'paratrooper-blitz': {
    id: 'MWuF_kzzFaY',
    title: "Don't Let Them Land! Classic Arcade Action | Paratrooper Blitz",
    uploadDate: '2026-12-27',
  },
  'photo-stamp': {
    id: 'Ay-7HC8uUOI',
    title: "Photo Stamp: Add Date, Time & Location to Photos You Already Took",
    uploadDate: '2026-12-27',
  },
  'power-interval-timer': {
    id: 'MMd6L1Zqo0U',
    title: "Power Interval Timer — Tabata & HIIT Timer That Keeps Time",
    uploadDate: '2026-12-28',
  },
  'questivo': {
    id: 'SfwobyoqGrA',
    title: "Questivo: Turn Any Place Into a Scavenger Hunt Quest",
    uploadDate: '2026-12-27',
  },
  'sudoku-puzzle': {
    id: 'ghTwRAtINGg',
    title: "Sudoku Fun Go — Classic 9x9 Sudoku, Easy to Expert",
    uploadDate: '2026-12-28',
  },
  'tally-nudge': {
    id: 'd9iRbxnMDLs',
    title: "TallyNudge: Stop Losing Count — Tactile Tally Counter & Clicker",
    uploadDate: '2026-12-27',
  },
  'tempo-lab-pro': {
    id: 'b8TUM6VyI8s',
    title: "Slow Down Any Song & Nail Every Note — TempoLab Pro",
    uploadDate: '2026-12-27',
  },
  'timesince': {
    id: '7LhG63zNe6U',
    title: "Don't Break the Chain — Time Since Streak Tracker",
    uploadDate: '2026-12-27',
  },
  'toldya': {
    id: 'w46ZrSbY89A',
    title: "Called It? Prove It — ToldYa! Social Predictions",
    uploadDate: '2026-12-27',
  },
  'track-ledger': {
    id: 'roqNfs3wCBc',
    title: "Raw GPS Tracks, No Smoothing, CSV Export | Track Ledger",
    uploadDate: '2026-12-27',
  },
  'trickyrooms': {
    id: 'XXTUYPMvzU8',
    title: "Tricky Rooms: Spot the One Mistake in 30 Hand-Drawn Rooms",
    uploadDate: '2026-12-27',
  },
  'triggerlab': {
    id: 'UM8qdrIuO3Q',
    title: "TriggerLab — Time Events to the Millisecond, Coming Soon",
    uploadDate: '2026-12-27',
  },
  'whistle-camera': {
    id: 'QVuYAaZkHjc',
    title: "Whistle Camera — Just Whistle, Your Phone Takes the Photo",
    uploadDate: '2026-12-28',
  },
  'ztl-guard': {
    id: 'V1GdaCiZoJ4',
    title: "ZTLGuard: Italy ZTL Alerts Before You Enter a Restricted Zone",
    uploadDate: '2026-12-27',
  },
  'zuli-collage': {
    id: 'NWcDDqMkzIo',
    title: "Turn 2–10 Photos Into a Collage in Seconds — Zuli Collage",
    uploadDate: '2026-12-27',
  },
  'zulist': {
    id: 'uisImblZh6M',
    title: "ZuList — One Shared Shopping List, Everyone in Sync",
    uploadDate: '2026-12-28',
  },
};

export function getAppVideo(slug: string): AppVideo | undefined {
  return APP_VIDEOS[slug as ProductAppSlug];
}

export const videoPosterPath = (slug: string) => `/images/${slug}/video-poster.webp?v=1`;
export const videoWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videoEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
