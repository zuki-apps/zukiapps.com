'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { withStoreUtm } from '@/lib/withStoreUtm';

type Props = {
  appName: string;
  iconSrc: string;
  googlePlayUrl: string;
  ctaLabel: string;
  closeLabel: string;
  utmContent?: string;
};

const DISMISS_KEY = 'zuki-android-banner-dismissed';

/**
 * Android counterpart of Safari's Smart App Banner (iOS gets the native one from `apple-itunes-app`).
 * Shown only on Android; links to the Play listing, which offers Open when installed and Install otherwise.
 * Fixed overlay, so it causes no layout shift.
 */
export default function AndroidAppBanner({
  appName,
  iconSrc,
  googlePlayUrl,
  ctaLabel,
  closeLabel,
  utmContent,
}: Props) {
  const [show, setShow] = useState(false);
  const href = withStoreUtm(googlePlayUrl, { campaign: 'android-banner', content: utmContent });

  useEffect(() => {
    if (!href || !/Android/i.test(navigator.userAgent)) return;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* storage blocked: still show */
    }
    setShow(true);
  }, [href]);

  if (!show) return null;

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      role="region"
      aria-label={appName}
      className="fixed top-0 inset-x-0 z-[95] flex items-center gap-3 bg-gray-950/95 border-b border-gray-700 px-3 py-2 shadow-lg backdrop-blur-sm pt-[max(0.5rem,env(safe-area-inset-top))]"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label={closeLabel}
        className="inline-flex min-h-[44px] min-w-[44px] -ms-2 items-center justify-center text-gray-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-full"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>
      <Image src={iconSrc} alt="" width={44} height={44} className="rounded-xl shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white truncate">{appName}</p>
        <p className="text-xs text-gray-400 truncate">Zuki Apps · Google Play</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center rounded-full bg-blue-600 hover:bg-blue-500 px-5 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
      >
        {ctaLabel}
      </a>
    </div>
  );
}
