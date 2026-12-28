import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import { LIMITED_LOCALE_APPS, getIndexedLocales, getPathLocales } from '@/lib/appLocales';
import { deepMergeMessages } from '@/lib/deepMergeMessages';
import { buildCanonical, buildLanguageAlternates, openGraphLocale, pageRobots } from '@/lib/hreflang';
import { dismissLanguageSuggestion, languageSuggestionDismissed } from '@/lib/languageSuggestion';
import { localePath, localePrefix } from '@/lib/localePath';
import {
  campaignFromPath,
  classifyOutboundHref,
  installOutboundClickTracking,
  withStoreCampaign,
} from '@/lib/outboundAnalytics';
import { readAnalyticsConsent, writeAnalyticsConsent } from '@/lib/analyticsConsent';
import { routing } from '@/routing';

const all = routing.locales;

describe('appLocales', () => {
  it('gives every locale to apps that are not limited', () => {
    assert.deepEqual(getPathLocales('/ztl-guard/privacy', all), all);
    assert.deepEqual(getPathLocales('', all), all);
  });
  it('limits every page of a limited app', () => {
    for (const [app, locales] of Object.entries(LIMITED_LOCALE_APPS)) {
      for (const page of [app, `${app}/privacy`]) {
        assert.deepEqual([...getPathLocales(page, all)].sort(), [...locales].sort(), page);
      }
      assert.ok(locales.includes('en'), `${app} must keep English`);
    }
  });
  it('does not match apps by partial name', () => {
    assert.deepEqual(getPathLocales('/roamguard-two', all), all);
  });
  it('limits a section without limiting the rest of its app', () => {
    withEnglishOnly('/hush-gallery/guides', () => {
      assert.deepEqual(getPathLocales('/hush-gallery/guides/hide-whatsapp-photos', all), ['en']);
      assert.deepEqual(getPathLocales('/hush-gallery', all), all);
      assert.deepEqual(getPathLocales('/hush-gallery/support', all), all);
      assert.deepEqual(getPathLocales('/hush-gallery/guidesx', all), all);
    });
  });
  it('offers the Hush Gallery guides in every locale', () => {
    assert.deepEqual(getPathLocales('/hush-gallery/guides/hide-whatsapp-photos', all), all);
  });
});

describe('deepMergeMessages', () => {
  it('keeps English where the translation is missing or blank', () => {
    const merged = deepMergeMessages({ a: 'A', b: { c: 'C', d: 'D' } }, { a: ' ', b: { c: 'X', d: null } });
    assert.deepEqual(merged, { a: 'A', b: { c: 'X', d: 'D' } });
  });
  it('replaces whole lists and keeps extra keys', () => {
    assert.deepEqual(deepMergeMessages({ l: [1, 2] }, { l: [3], n: 1 }), { l: [3], n: 1 });
  });
  it('handles missing sides', () => {
    assert.equal(deepMergeMessages('x', undefined), 'x');
    assert.equal(deepMergeMessages(undefined, 'y'), 'y');
    assert.equal(deepMergeMessages(null, ''), '');
  });
});

/** Runs `fn` while `app` is listed as English-only, as an untranslated app would be. */
function withEnglishOnly(app, fn) {
  LIMITED_LOCALE_APPS[app] = ['en'];
  try {
    fn();
  } finally {
    delete LIMITED_LOCALE_APPS[app];
  }
}

describe('locale URLs', () => {
  it('leaves English unprefixed', () => {
    assert.equal(localePrefix('en'), '');
    assert.equal(localePath('en'), '/');
    assert.equal(localePath('he'), '/he');
  });
  it('builds canonicals, and points untranslated pages at English', () => {
    assert.equal(buildCanonical('en', ''), 'https://zukiapps.com');
    assert.equal(buildCanonical('he', 'ztl-guard'), 'https://zukiapps.com/he/ztl-guard');
    withEnglishOnly('/demo-app', () =>
      assert.equal(buildCanonical('he', '/demo-app'), 'https://zukiapps.com/demo-app'),
    );
  });
  it('lists only real translations in hreflang', () => {
    withEnglishOnly('/demo-app', () =>
      assert.deepEqual(Object.keys(buildLanguageAlternates('/demo-app')).sort(), ['en', 'x-default']),
    );
    const full = buildLanguageAlternates('ztl-guard');
    assert.equal(Object.keys(full).length, all.length + 1);
    assert.equal(full.ar, 'https://zukiapps.com/ar/ztl-guard');
    assert.equal(full['x-default'], full.en);
  });
  it('indexes legal pages in English only and keeps their own canonical', () => {
    for (const path of ['/privacy', '/zulist/terms', '/toldya/child-safety', '/zulist/delete-data']) {
      assert.deepEqual(getIndexedLocales(path, all), ['en'], path);
      assert.deepEqual(pageRobots('he', path), { index: false, follow: true });
      assert.deepEqual(pageRobots('en', path), { index: true, follow: true });
      assert.deepEqual(Object.keys(buildLanguageAlternates(path)).sort(), ['en', 'x-default']);
      assert.equal(buildCanonical('he', path), `https://zukiapps.com/he${path}`);
    }
    for (const path of ['', '/zulist', '/zulist/support', '/tools']) {
      assert.deepEqual(getIndexedLocales(path, all), all, path);
    }
  });
  it('maps Open Graph locales', () => {
    assert.equal(openGraphLocale('pt'), 'pt_BR');
    assert.equal(openGraphLocale('xx'), 'xx');
  });
});

describe('classifyOutboundHref', () => {
  const cases = {
    'https://apps.apple.com/app/id1': 'store_click',
    'https://play.google.com/store/apps/details?id=x': 'store_click',
    'https://wa.me/123': 'whatsapp_click',
    'tel:+1': 'phone_click',
    'mailto:a@b.c': null,
    '#faq': null,
    '': null,
    'https://example.com': null,
  };
  for (const [href, want] of Object.entries(cases)) {
    it(`${href || '(empty)'} → ${want}`, () => assert.equal(classifyOutboundHref(href), want));
  }
});

describe('store campaign tags', () => {
  it('names the campaign after the page, without the locale', () => {
    assert.equal(campaignFromPath('/he/hush-gallery'), 'hush-gallery');
    assert.equal(campaignFromPath('/whistle-camera/'), 'whistle-camera');
    assert.equal(campaignFromPath('/'), 'home');
    assert.equal(campaignFromPath('/ar'), 'home');
  });
  it('tags a Play app link with an encoded UTM referrer', () => {
    const url = new URL(withStoreCampaign('https://play.google.com/store/apps/details?id=com.x', 'hush-gallery'));
    assert.equal(url.searchParams.get('id'), 'com.x');
    assert.equal(
      url.searchParams.get('referrer'),
      'utm_source=zukiapps.com&utm_medium=website&utm_campaign=hush-gallery',
    );
  });
  it('tags an App Store app link with the provider token and campaign', () => {
    const url = new URL(withStoreCampaign('https://apps.apple.com/il/app/hush-gallery/id6756169045', 'hush-gallery'));
    assert.equal(url.pathname, '/il/app/hush-gallery/id6756169045');
    assert.equal(url.searchParams.get('pt'), '128208738');
    assert.equal(url.searchParams.get('ct'), 'web-hush-gallery');
    assert.equal(url.searchParams.get('mt'), '8');
  });
  it('leaves tagged, non-app and bad links unchanged', () => {
    for (const href of [
      'https://play.google.com/store/apps/details?id=com.x&referrer=keep',
      'https://play.google.com/store/apps/dev?id=1',
      'https://apps.apple.com/app/id1?ct=keep',
      'https://apps.apple.com/us/developer/lior-zukman/id1845410217',
      'https://wa.me/1',
      'not a url',
    ]) {
      assert.equal(withStoreCampaign(href, 'home'), href);
    }
  });
});

describe('browser storage helpers', () => {
  afterEach(() => {
    delete globalThis.localStorage;
    delete globalThis.document;
    delete globalThis.window;
  });
  function fakeBrowser(store = new Map()) {
    const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
    set('localStorage', { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) });
    const listeners = new Set();
    set('document', {
      cookie: '',
      addEventListener: (_, fn) => listeners.add(fn),
      removeEventListener: (_, fn) => listeners.delete(fn),
    });
    set('window', { location: { hostname: 'zukiapps.com', protocol: 'https:' }, localStorage: globalThis.localStorage });
    return { store, listeners };
  }

  it('remembers that the language bar was dismissed', () => {
    fakeBrowser();
    assert.equal(languageSuggestionDismissed(), false);
    dismissLanguageSuggestion();
    assert.equal(languageSuggestionDismissed(), true);
  });
  it('survives blocked storage', () => {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('blocked');
      },
    });
    assert.doesNotThrow(dismissLanguageSuggestion);
    assert.equal(languageSuggestionDismissed(), false);
  });
  it('writes the consent cookie as Secure and SameSite', () => {
    fakeBrowser();
    assert.equal(readAnalyticsConsent(), null);
    writeAnalyticsConsent('rejected');
    assert.match(document.cookie, /=rejected;.*SameSite=Lax; Secure; Domain=\.zukiapps\.com/);
    assert.equal(readAnalyticsConsent(), 'rejected');
  });
  it('ignores a tampered consent value', () => {
    const { store } = fakeBrowser();
    store.set('zuki-analytics-consent', '<script>');
    assert.equal(readAnalyticsConsent(), null);
  });
  it('removes its click listener on cleanup', () => {
    const { listeners } = fakeBrowser();
    const stop = installOutboundClickTracking();
    assert.equal(listeners.size, 1);
    stop();
    assert.equal(listeners.size, 0);
  });
});
