import Link from 'next/link';

/**
 * Card linking an app page to /new-year-resolutions.
 * That page is English-only (lib/appLocales.ts), so the card renders only for `en`;
 * its text is English for the same reason.
 */
export default function NewYearResolutionsLink({ locale }: { locale: string }) {
  if (locale !== 'en') return null;
  return (
    <section className="relative z-10 px-4 py-6">
      <Link
        href="/new-year-resolutions"
        className="mx-auto block max-w-4xl rounded-xl border-2 border-amber-400/40 bg-gray-900/90 p-5 text-left shadow-lg transition-shadow hover:shadow-xl"
      >
        <span className="block text-lg font-semibold text-white">New Year&apos;s resolutions for 2027 that actually last</span>
        <span className="mt-1 block text-sm text-gray-300">
          A 5-step plan, and which free Zuki app fits your resolution: quit, streak, count, train or count down.
        </span>
      </Link>
    </section>
  );
}
