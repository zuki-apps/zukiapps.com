/**
 * Feature flags for apps that exist on the site but are not yet public on the home page / catalog.
 * Set `TOLDYA_PUBLISHED` to true when the product page should appear on home, sitemap `/toldya`, and JSON-LD.
 * `TOLDYA_PILOT` — leftover gate for an invite-only landing (indexed, not on home). Pilot is finished; use published.
 * Legal/support sitemap URLs (privacy, terms, child-safety, delete-account, support) are included only when
 * `TOLDYA_PUBLISHED || TOLDYA_PILOT`.
 */
export const TOLDYA_PILOT = false;
export const TOLDYA_PUBLISHED = true;

export const TOLDYA_APP_PATH = '/toldya' as const;

/** Google Play “Child safety standards” URL (public HTML, not a PDF). */
export const TOLDYA_CHILD_SAFETY_PATH = '/toldya/child-safety' as const;
/** Store / in-app alias — same content as {@link TOLDYA_CHILD_SAFETY_PATH}. */
export const TOLDYA_SAFETY_PATH = '/toldya/safety' as const;
/** Community Guidelines (in-app Settings + store listings). */
export const TOLDYA_COMMUNITY_PATH = '/toldya/community' as const;

/**
 * Zuli Collage is on the home grid when `ZULI_COLLAGE_PUBLISHED` is true.
 * `ZULI_COLLAGE_PILOT` — indexed landing page without home grid when not published.
 * Privacy/terms/support sitemap entries follow the same pilot/published gate in `app/sitemap.ts`.
 */
export const ZULI_COLLAGE_PILOT = true;
export const ZULI_COLLAGE_PUBLISHED = true;

export const ZULI_COLLAGE_APP_PATH = '/zuli-collage' as const;

/**
 * Time Since is on the home grid when `TIMESINCE_PUBLISHED` is true.
 * `TIMESINCE_PILOT` — indexed full landing when live on stores (not on home grid until published).
 * `TIMESINCE_UNDER_CONSTRUCTION` — minimal landing + privacy/terms/support in sitemap only.
 */
export const TIMESINCE_UNDER_CONSTRUCTION = false;
export const TIMESINCE_PILOT = true;
export const TIMESINCE_PUBLISHED = true;

export const TIMESINCE_APP_PATH = '/timesince' as const;

/**
 * GEO Calc is on the home grid when `GEO_CALC_PUBLISHED` is true.
 * `GEO_CALC_PILOT` — indexed full landing when live on stores.
 * `GEO_CALC_UNDER_CONSTRUCTION` — minimal landing + privacy/terms/support in sitemap only.
 */
export const GEO_CALC_UNDER_CONSTRUCTION = false;
export const GEO_CALC_PILOT = true;
export const GEO_CALC_PUBLISHED = true;

export const GEO_CALC_APP_PATH = '/geo-calc' as const;

/** Roam Guard — hidden until published; legal pages for Play Store compliance. */
export const ROAMGUARD_UNDER_CONSTRUCTION = true;
export const ROAMGUARD_PILOT = false;
export const ROAMGUARD_PUBLISHED = false;
export const ROAMGUARD_APP_PATH = '/roamguard' as const;

/** Questivo — live on the App Store and Google Play. */
export const QUESTIVO_UNDER_CONSTRUCTION = false;
export const QUESTIVO_PILOT = true;
export const QUESTIVO_PUBLISHED = true;
export const QUESTIVO_APP_PATH = '/questivo' as const;

/** Coloring My Photo — on home when published. Live on App Store and Google Play. */
export const COLORING_MY_PHOTO_UNDER_CONSTRUCTION = false;
export const COLORING_MY_PHOTO_PILOT = true;
export const COLORING_MY_PHOTO_PUBLISHED = true;
export const COLORING_MY_PHOTO_APP_PATH = '/coloring-my-photo' as const;

/** Photo Stamp — on home when published. iOS live; Play coming soon. */
export const PHOTO_STAMP_UNDER_CONSTRUCTION = false;
export const PHOTO_STAMP_PILOT = true;
export const PHOTO_STAMP_PUBLISHED = true;
export const PHOTO_STAMP_APP_PATH = '/photo-stamp' as const;

/** Blockiva – Block Puzzle — on home when published. Live on App Store and Google Play. */
export const BLOCKIVA_UNDER_CONSTRUCTION = false;
export const BLOCKIVA_PILOT = true;
export const BLOCKIVA_PUBLISHED = true;
export const BLOCKIVA_APP_PATH = '/blockiva' as const;

/** EventTick — on home when published. iOS live; Play coming soon. */
export const EVENTTICK_UNDER_CONSTRUCTION = false;
export const EVENTTICK_PILOT = true;
export const EVENTTICK_PUBLISHED = true;
export const EVENTTICK_APP_PATH = '/eventtick' as const;

/** TallyNudge — on home when published. iOS live; Play coming soon. */
export const TALLY_NUDGE_UNDER_CONSTRUCTION = false;
export const TALLY_NUDGE_PILOT = true;
export const TALLY_NUDGE_PUBLISHED = true;
export const TALLY_NUDGE_APP_PATH = '/tally-nudge' as const;

/** ZTLGuard — live on App Store and Google Play. */
export const ZTL_GUARD_UNDER_CONSTRUCTION = false;
export const ZTL_GUARD_PILOT = true;
export const ZTL_GUARD_PUBLISHED = true;
export const ZTL_GUARD_APP_PATH = '/ztl-guard' as const;

/** Tricky Rooms — live on the App Store. Google Play is not listed yet. */
export const TRICKYROOMS_UNDER_CONSTRUCTION = false;
export const TRICKYROOMS_PILOT = true;
export const TRICKYROOMS_PUBLISHED = true;
export const TRICKYROOMS_APP_PATH = '/trickyrooms' as const;

/** DrawingPilot — live on the App Store and Google Play. */
export const DRAWINGPILOT_UNDER_CONSTRUCTION = false;
export const DRAWINGPILOT_PILOT = true;
export const DRAWINGPILOT_PUBLISHED = true;
export const DRAWINGPILOT_APP_PATH = '/drawingpilot' as const;

/** TriggerLab — live on Google Play. The iOS version is waiting for App Store review. */
export const TRIGGERLAB_UNDER_CONSTRUCTION = false;
export const TRIGGERLAB_PILOT = true;
export const TRIGGERLAB_PUBLISHED = true;
export const TRIGGERLAB_APP_PATH = '/triggerlab' as const;

/** Contacts Toolbox — dual-store live. */
export const CONTACTS_TOOLBOX_UNDER_CONSTRUCTION = false;
export const CONTACTS_TOOLBOX_PILOT = true;
export const CONTACTS_TOOLBOX_PUBLISHED = true;
export const CONTACTS_TOOLBOX_APP_PATH = '/contacts-toolbox' as const;

/** Paper Subs — hidden until published; legal pages for store review. */
export const PAPERSUBS_UNDER_CONSTRUCTION = true;
export const PAPERSUBS_PILOT = false;
export const PAPERSUBS_PUBLISHED = false;
export const PAPERSUBS_APP_PATH = '/papersubs' as const;
