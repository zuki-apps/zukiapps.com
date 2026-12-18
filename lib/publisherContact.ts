/** Public trader / publisher contact — single source of truth for site + schema. */
export const PUBLISHER_EMAIL = 'zuki.apps.dev@gmail.com';
export const PUBLISHER_SUPPORT_EMAIL = 'zuki.apps@gmail.com';

/** Display form shown in UI and copy. Primary line. */
export const PUBLISHER_PHONE_DISPLAY = '+972-50-6566393';

/** E.164 for tel: links and schema.org telephone. Primary line. */
export const PUBLISHER_PHONE_E164 = '+972506566393';

/** Second active business line. */
export const PUBLISHER_PHONE_2_DISPLAY = '+972-50-6823501';

/** E.164 for the second business line. */
export const PUBLISHER_PHONE_2_E164 = '+972506823501';

export const PUBLISHER_PHONES = [
  { display: PUBLISHER_PHONE_DISPLAY, e164: PUBLISHER_PHONE_E164 },
  { display: PUBLISHER_PHONE_2_DISPLAY, e164: PUBLISHER_PHONE_2_E164 },
] as const;

export const PUBLISHER_ADDRESS =
  'Nachshol 36, SAAR, p.o. 22805, ISRAEL';

/** schema.org PostalAddress — matches the address published on About and legal pages. */
export const PUBLISHER_POSTAL_ADDRESS = {
  '@type': 'PostalAddress' as const,
  streetAddress: 'Nachshol 36',
  addressLocality: 'SAAR',
  postalCode: '22805',
  addressCountry: 'IL',
};

/** Verified Google Business Profile (Zuki apps, Sa'ar). */
export const PUBLISHER_MAPS_URL =
  'https://www.google.com/maps?cid=17312936242061696933';

/** Profiles that identify the same publisher. Used by Organization JSON-LD. */
export const PUBLISHER_SAME_AS = [
  'https://play.google.com/store/apps/dev?id=7972373639235841172',
  'https://apps.apple.com/us/developer/lior-zukman/id1845410217',
  'https://x.com/zuki_apps',
  'https://www.instagram.com/zuki.apps/',
  'https://www.facebook.com/profile.php?id=61581736876235',
  'https://www.tiktok.com/@zukiapps',
  'https://www.youtube.com/@ZukiApps',
  'https://whatsapp.com/channel/0029VbCgjkcDzgTDclgLLR0T',
  PUBLISHER_MAPS_URL,
] as const;

/** Year the Zuki Apps name started (DreamBit Apps ran 2012–2016). */
export const PUBLISHER_FOUNDING_YEAR = '2021';

/** schema.org Person for Organization.founder. One-person studio. */
export const PUBLISHER_FOUNDER = {
  '@type': 'Person' as const,
  name: 'Lior Zukman',
  jobTitle: 'Founder and developer',
  sameAs: ['https://apps.apple.com/us/developer/lior-zukman/id1845410217'],
};
