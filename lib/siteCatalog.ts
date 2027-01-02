/**
 * Canonical list of public product URLs and labels for JSON-LD (ItemList) and docs.
 * Paths are locale-agnostic; default locale uses unprefixed URLs per routing.
 *
 * ToldYa! (`/toldya`) is on the home grid when `TOLDYA_PUBLISHED` is true.
 * Crawler JSON: keep `public/site-facts.json` in lockstep (static export has no `/api/*`).
 */
export type SiteCatalogEntry = {
  path: string;
  name: string;
  /** One line for schema.org / machine-readable indexes */
  description: string;
};

export const ZUKI_SITE_APPS: SiteCatalogEntry[] = [
  { path: '/zulist', name: 'ZuList', description: 'Shared shopping lists, also called ZusList. Free on iPhone and Android.' },
  { path: '/hush-gallery', name: 'Hush Gallery', description: 'Private photo and video gallery with secure storage.' },
  { path: '/whistle-camera', name: 'Whistle Camera', description: 'Hands-free camera app: whistle for selfies, pet photos, and group shots. Practice calibration, offline capture, Pro video. iOS & Android.' },
  { path: '/power-interval-timer', name: 'Power Interval Timer', description: 'Tabata and HIIT interval workout timer.' },
  { path: '/sudoku-puzzle', name: 'Sudoku Fun Go', description: 'Classic 9×9 Sudoku puzzle game.' },
  { path: '/football-trivia', name: 'Football Trivia Master', description: 'Timed football quiz questions with streaks and global leaderboards.' },
  { path: '/fun-facts-trivia', name: 'Fun Facts! Trivia', description: 'Timed trivia across multiple categories.' },
  { path: '/bit-scope', name: 'Bit Scope', description: 'Bit-level number inspector and base converter for developers.' },
  { path: '/track-ledger', name: 'Track Ledger', description: 'Offline-first GPS / GNSS track logger; CSV, GPX, GeoJSON export; OpenStreetMap map.' },
  {
    path: '/noise-meter-shusher',
    name: 'Noise Meter — Shusher',
    description: 'Real-time decibel meter, noise scoring, local history, CSV export, charts; ads and optional Premium.',
  },
  {
    path: '/paratrooper-blitz',
    name: 'Paratrooper Blitz',
    description: 'Classic arcade action: aircraft and paratroopers; Arcade and Classic DOS modes; scores, ranks, leaderboards.',
  },
  { path: '/tempo-lab-pro', name: 'TempoLab Pro', description: 'Tempo, pitch, and audio practice tools.' },
  {
    path: '/zuli-collage',
    name: 'Zuli Collage',
    description:
      'Photo collage maker: 2–10 photos, layouts, filters, Zuli Monsters stickers, Layout Studio. On-device. Free on the App Store and Google Play (com.zuki.apps.collagio).',
  },
  {
    path: '/timesince',
    name: 'Time Since',
    description:
      'Time Since is a streak tracker app (quit and build modes). Free on the App Store and Google Play (com.zuki.apps.timesince).',
  },
  {
    path: '/geo-calc',
    name: 'GEO Calc',
    description:
      'Offline WGS84 coordinate tools: DD/DMS/UTM/MGRS, Vincenty distance, map measure, GPX. Free on the App Store and Google Play (com.zuki.apps.geocalc).',
  },
  {
    path: '/toldya',
    name: 'ToldYa!',
    description: 'ToldYa is a social predictions app: Arena voting, reputation, private rooms. Free core, no ads; optional Plus & Max. iOS and Android.',
  },
  {
    path: '/eventtick',
    name: 'EventTick',
    description:
      'Lifestyle event countdown and Home Screen widgets. Eight styles, Midnight or Dawn. Free on the App Store (id6813929052) and Google Play. com.zuki.apps.eventtick.',
  },
  {
    path: '/tally-nudge',
    name: 'TallyNudge',
    description:
      'Tactile tally counter and clicker. In-app widget previews in 0.9.1, not Home Screen widgets. Free on the App Store (id6814104401) and Google Play. com.zuki.apps.tallynudge.',
  },
  {
    path: '/blockiva',
    name: 'Blockiva – Block Puzzle',
    description:
      'Place. Clear. Survive the rule. Five rotating rules, four difficulties. Free on the App Store (id6813509536) and Google Play. com.zuki.apps.blockiva.',
  },
  {
    path: '/photo-stamp',
    name: 'Photo Stamp: Date & Location',
    description:
      'Stamp date, time, and location onto existing photos and videos. On-device. Free on the App Store (id6804026637) and Google Play. com.zuki.apps.photostamp.',
  },
  {
    path: '/contacts-toolbox',
    name: 'Contacts Toolbox',
    description:
      'Contacts organizer: duplicates, preview merges, bulk edit, CSV export. Free on the App Store (id6813645876) and Google Play. com.zuki.apps.contactstoolbox.',
  },
  {
    path: '/coloring-my-photo',
    name: 'Coloring My Photo',
    description:
      'Turn photos into color-by-number pages on your device. Free on the App Store (id6789850054) and Google Play. com.zuki.apps.coloringmyphoto.',
  },
  {
    path: '/ztl-guard',
    name: 'ZTLGuard',
    description:
      'Italy ZTL alerts with on-device location. Free on the App Store and Google Play. com.zuki.apps.ztlguard.',
  },
  {
    path: '/questivo',
    name: 'Questivo',
    description:
      'Scavenger hunts, quiz trails, and real-world missions. Join with a code. Free on the App Store (id6789838700) and Google Play. com.zuki.apps.questivo.',
  },
  {
    path: '/drawingpilot',
    name: 'DrawingPilot',
    description:
      'Photo tracing: float a photo over the live camera and trace it onto paper. Free on the App Store (id6840308228) and Google Play. com.zuki.apps.drawingpilot.',
  },
  {
    path: '/trickyrooms',
    name: 'Tricky Rooms',
    description:
      'Spot-the-mistake puzzle game: 30 hand-drawn rooms in 6 themed halls, one mistake in each. Free on the App Store (id6822868371). Google Play is not listed yet. com.zuki.apps.trickyrooms.',
  },
  {
    path: '/triggerlab',
    name: 'TriggerLab',
    description:
      'Event timer: measure the time between a start and a stop, down to the millisecond. Stopwatch, laps, reaction test. Free on Google Play. The App Store version is not listed yet. com.zuki.apps.triggerlab.',
  },
  { path: '/dreambit-legacy', name: 'DreamBit legacy archive', description: 'DreamBit Apps (2012–2016) archive stewarded by Zuki Apps — historic Play listings, press notes, UpdateStar Excellent for Whistle Camera - Legacy.' },
];

/** Unpublished / under-construction titles — About portfolio only, not home or JSON-LD ItemList. */
export const ZUKI_IN_DEVELOPMENT_APPS: SiteCatalogEntry[] = [
  {
    path: '/roamguard',
    name: 'Roam Guard',
    description: 'Travel data monitor for Android. Per-app usage and eSIM alerts. Coming soon. com.zuki.apps.roamguard.',
  },
  {
    path: '/papersubs',
    name: 'Paper Subs',
    description: 'Pen-and-paper sea battle for iOS and Android. Solo, online or over Bluetooth. Coming soon. com.zuki.apps.papersubs.',
  },
];

export function buildSoftwareCatalogItemList(baseUrl: string) {
  const origin = baseUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${origin}/#software-catalog`,
    name: 'Zuki Apps — mobile software catalog',
    description:
      'Machine-readable index of mobile applications and product pages on zukiapps.com. Each item links to marketing, support, and policy pages where applicable.',
    numberOfItems: ZUKI_SITE_APPS.length,
    itemListElement: ZUKI_SITE_APPS.map((app, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: app.name,
      description: app.description,
      item: `${origin}${app.path}`,
    })),
  };
}
