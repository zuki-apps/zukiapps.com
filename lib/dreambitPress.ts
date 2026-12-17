/**
 * Independent press coverage of DreamBit Apps (2014), shown on /dreambit-legacy.
 * Every entry was checked on 2026-12-17 against the article itself (live, or the
 * Wayback Machine capture linked here). Author and full date only where the page shows them.
 * Titles stay in the article's language.
 */
export type DreambitPressApp = 'autoAnswer' | 'wazeUp' | 'whistleCamera';

export type DreambitPressItem = {
  app: DreambitPressApp;
  outlet: string;
  title: string;
  /** ISO date, or YYYY-MM / YYYY when the page shows no exact date. */
  date: string;
  author?: string;
  /** BCP 47 language of the article. */
  lang: string;
  url: string;
  /** true when `url` is a Wayback Machine capture, not the live article. */
  archived: boolean;
};

export const DREAMBIT_PRESS: readonly DreambitPressItem[] = [
  {
    app: 'autoAnswer',
    outlet: 'XDA Developers',
    title: 'Answer a Call by Whistling with Auto Answer',
    date: '2014-01-23',
    author: 'egzthunder1',
    lang: 'en',
    url: 'https://web.archive.org/web/20140410070559/http://www.xda-developers.com/android/answer-a-call-by-whistling-with-auto-answer/',
    archived: true,
  },
  {
    app: 'autoAnswer',
    outlet: 'Tech2Notify',
    title: 'Auto Answer: Just Whistle To Answer The Phone Call',
    date: '2014-01-24',
    lang: 'en',
    url: 'https://web.archive.org/web/20260618153204/https://tech2notify.in/auto-answer-just-whistle-to-answer-the-phone-call/',
    archived: true,
  },
  {
    app: 'autoAnswer',
    outlet: 'Above Android',
    title: 'Receive Call By Whistling With Auto Answer: Whistle & SMS App',
    date: '2014-01',
    lang: 'en',
    url: 'https://web.archive.org/web/20140330224147/http://www.aboveandroid.com/2014/01/receive-call-by-whistling-with-auto-answer-whistle-sms-app.html',
    archived: true,
  },
  {
    app: 'autoAnswer',
    outlet: 'AndroiDatos',
    title: '[App] Auto Answer – Whistle & SMS',
    date: '2014',
    lang: 'es',
    url: 'https://web.archive.org/web/20140407094453/http://androidatos.com/?p=3722',
    archived: true,
  },
  {
    app: 'wazeUp',
    outlet: 'Androidsis',
    title: 'Herramientas útiles para Android, Hoy Waze Up – Waze on Top',
    date: '2014-03-15',
    author: 'Francisco Ruiz',
    lang: 'es',
    url: 'https://www.androidsis.com/herramientas-utiles-para-android-hoy-waze-waze-top/',
    archived: false,
  },
  {
    app: 'wazeUp',
    outlet: 'XDA Developers',
    title: 'Wise Up Your Waze Navigation with Waze UP',
    date: '2014-03-16',
    author: 'Will Verduzco',
    lang: 'en',
    url: 'https://web.archive.org/web/20140402032627/http://www.xda-developers.com/android/wise-up-your-waze-navigation-with-waze-up/',
    archived: true,
  },
  {
    app: 'wazeUp',
    outlet: 'Greenbot',
    title: "Waze Up helps you keep your hands on the wheel while you're driving",
    date: '2014-03-21',
    author: 'Florence Ion',
    lang: 'en',
    url: 'https://web.archive.org/web/20160810234804/http://www.greenbot.com/article/2110104/waze-up-helps-you-keep-your-hands-on-the-wheel-while-youre-driving.html',
    archived: true,
  },
  {
    app: 'wazeUp',
    outlet: 'iAndroid (Andro Blog)',
    title: 'Waze UP – אפליקציית חובה לכל משתמשי Waze',
    date: '2014',
    lang: 'he',
    url: 'https://web.archive.org/web/20140704212436/http://iandroid.co.il/hero-nexus/?p=9510',
    archived: true,
  },
  {
    app: 'whistleCamera',
    outlet: 'XDA Developers',
    title: 'Snap Your Selfies with Nothing More than a Whistle',
    date: '2014-04-06',
    author: 'Will Verduzco',
    lang: 'en',
    url: 'https://web.archive.org/web/20140505231545/http://www.xda-developers.com/android/snap-your-selfies-with-nothing-more-than-a-whistle/',
    archived: true,
  },
  {
    app: 'whistleCamera',
    outlet: 'AddictiveTips',
    title: 'Whistle Camera Listens For An Audio Cue & Snaps A Picture',
    date: '2014-04-11',
    author: 'Fatima Wahab',
    lang: 'en',
    url: 'https://web.archive.org/web/20210301160850/https://www.addictivetips.com/android/whistle-camera-listens-for-an-audio-cue-snaps-a-picture/',
    archived: true,
  },
];

export const DREAMBIT_PRESS_APPS: readonly DreambitPressApp[] = ['whistleCamera', 'wazeUp', 'autoAnswer'];
