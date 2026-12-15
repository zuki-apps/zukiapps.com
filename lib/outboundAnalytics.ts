import { readAnalyticsConsent } from '@/lib/analyticsConsent';
import { routing } from '@/routing';

/** GA4 key-event names. Mark the same names in the zukiapps.com property. */
export const OUTBOUND_EVENTS = {
  store: 'store_click',
  whatsapp: 'whatsapp_click',
  phone: 'phone_click',
} as const;

export type OutboundEventName = (typeof OUTBOUND_EVENTS)[keyof typeof OUTBOUND_EVENTS];

function hostnameOf(href: string): string {
  try {
    return new URL(href, 'https://zukiapps.com').hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/** Store, WhatsApp, and phone links are the site's conversions. */
export function classifyOutboundHref(href: string): OutboundEventName | null {
  const value = href.trim().toLowerCase();
  if (!value || value.startsWith('#') || value.startsWith('mailto:')) return null;
  if (value.startsWith('tel:')) return OUTBOUND_EVENTS.phone;
  if (
    value.includes('wa.me') ||
    value.includes('whatsapp.com') ||
    value.includes('api.whatsapp.com') ||
    value.includes('l.wl.co')
  ) {
    return OUTBOUND_EVENTS.whatsapp;
  }
  if (
    value.includes('apps.apple.com') ||
    value.includes('itunes.apple.com') ||
    value.includes('play.google.com')
  ) {
    return OUTBOUND_EVENTS.store;
  }
  return null;
}

function trackOutbound(name: OutboundEventName, href: string): void {
  if (typeof window === 'undefined') return;
  if (readAnalyticsConsent() !== 'accepted') return;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  if (!window.gtag) return;
  window.gtag('event', name, {
    link_url: href.slice(0, 100),
    link_domain: hostnameOf(href).slice(0, 100),
    page_path: window.location.pathname.slice(0, 100),
  });
}

/**
 * App Store Connect provider token (Analytics → Campaigns → "pt" in a generated link).
 * Apple ignores `ct` without it, so App Store links stay untagged while this is empty.
 */
const APPLE_PROVIDER_TOKEN = '';

/** Campaign name for a page: '/he/hush-gallery' → 'hush-gallery', '/' → 'home'. */
export function campaignFromPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] && (routing.locales as readonly string[]).includes(parts[0])) parts.shift();
  return (parts[0] ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30) || 'home';
}

/**
 * Adds website campaign tags to a store app link, so Play Console and App Store Connect
 * credit the install to zukiapps.com. Other links and links already tagged come back unchanged.
 */
export function withStoreCampaign(href: string, campaign: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'play.google.com' && url.pathname.startsWith('/store/apps/details')) {
    if (url.searchParams.has('referrer')) return href;
    url.searchParams.set('referrer', `utm_source=zukiapps.com&utm_medium=website&utm_campaign=${campaign}`);
    return url.toString();
  }
  if (
    APPLE_PROVIDER_TOKEN &&
    host === 'apps.apple.com' &&
    url.pathname.includes('/app/') &&
    /\/id\d+$/.test(url.pathname)
  ) {
    if (url.searchParams.has('ct')) return href;
    url.searchParams.set('pt', APPLE_PROVIDER_TOKEN);
    url.searchParams.set('ct', `web-${campaign}`.slice(0, 40));
    url.searchParams.set('mt', '8');
    return url.toString();
  }
  return href;
}

/** One document listener so every store, WhatsApp, and phone link is counted and store links are tagged. */
export function installOutboundClickTracking(): () => void {
  if (typeof document === 'undefined') return () => {};

  const onClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const href = anchor.href || anchor.getAttribute('href') || '';
    const name = classifyOutboundHref(href);
    if (!name) return;
    if (name === OUTBOUND_EVENTS.store) {
      const tagged = withStoreCampaign(href, campaignFromPath(window.location.pathname));
      if (tagged !== href) anchor.href = tagged;
    }
    // Middle-click opens the store too: tag it, but count only primary clicks as before.
    if (event.type === 'click') trackOutbound(name, href);
  };

  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('auxclick', onClick, true);
  };
}
