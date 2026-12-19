import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { localePrefix } from '@/lib/localePath';

/** Card linking an app page to /new-year-resolutions, in the page's language. */
export default function NewYearResolutionsLink({ locale }: { locale: string }) {
  const t = useTranslations('newYear');
  return (
    <section className="relative z-10 px-4 py-6">
      <Link
        href={`${localePrefix(locale)}/new-year-resolutions`}
        className="mx-auto block max-w-4xl rounded-xl border-2 border-amber-400/40 bg-gray-900/90 p-5 text-start shadow-lg transition-shadow hover:shadow-xl"
      >
        <span className="block text-lg font-semibold text-white">{t('title')}</span>
        <span className="mt-1 block text-sm text-gray-300">{t('metaDescription')}</span>
      </Link>
    </section>
  );
}
