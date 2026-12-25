import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { localePrefix } from '@/lib/localePath';
import { HOME_APP_ICON_WEBP } from '@/lib/homeAppIcons';
import { FREE_TOOLS, FREE_TOOLS_PATH } from '@/lib/freeTools';

/**
 * "More free tools" on each tool page: links the other tools and /tools (growth plan 3.7).
 * Without `currentPath` (home page) it lists every tool under the "Free online tools" title.
 */
export default async function RelatedTools({ locale, currentPath }: { locale: string; currentPath?: string }) {
  const t = await getTranslations({ locale, namespace: 'tools' });
  const tRoot = await getTranslations({ locale });
  const prefix = localePrefix(locale);
  const others = FREE_TOOLS.filter((tool) => tool.path !== currentPath);

  return (
    <section className="mt-14" aria-labelledby="related-tools">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <h2 id="related-tools" className="text-2xl md:text-3xl font-bold text-white">
          {t(currentPath ? 'related' : 'title')}
        </h2>
        <Link
          href={`${prefix}${FREE_TOOLS_PATH}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-300 hover:text-indigo-200"
        >
          {t('all')}
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
      <ul className="grid sm:grid-cols-2 gap-3">
        {others.map((tool) => (
          <li key={tool.path}>
            <Link
              href={`${prefix}${tool.path}`}
              prefetch={currentPath ? undefined : false}
              className="flex items-center gap-3 rounded-xl bg-gray-900/70 border border-gray-800 hover:border-indigo-400/60 transition-colors p-4 h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HOME_APP_ICON_WEBP[tool.icon]}
                alt=""
                width={40}
                height={40}
                className="w-10 h-10 rounded-[22%] shrink-0"
                loading="lazy"
              />
              <span>
                <span className="block font-semibold text-white">{tRoot(`${tool.namespace}.cardTitle`)}</span>
                <span className="block text-sm text-gray-400">{tRoot(`${tool.namespace}.cardText`)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
