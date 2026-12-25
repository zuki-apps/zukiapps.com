import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found (404) | Zuki Apps' };

/** Exported as 404.html, which Cloudflare Pages serves for every unknown URL. */
export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.webp" alt="Zuki Apps" width={160} height={160} className="mx-auto mb-8 h-40 w-auto" />
        <h1 className="text-3xl font-bold text-white mb-4">404: This page could not be found</h1>
        <p className="text-gray-300 mb-8">The link may be old, or the address has a typo.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/" className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
            All Zuki Apps
          </a>
          <a href="/tools" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10">
            Free tools
          </a>
        </div>
      </div>
    </main>
  );
}
