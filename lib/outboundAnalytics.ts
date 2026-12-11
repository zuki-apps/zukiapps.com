import { readAnalyticsConsent } from '@/lib/analyticsConsent';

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

/** One document listener so every store, WhatsApp, and phone link is counted. */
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
    trackOutbound(name, href);
  };

  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
