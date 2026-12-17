'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Copy, MapPin } from 'lucide-react';
import { formatDd, formatDdm, formatDms, formatUtm, parseCoordinates, type InputFormat } from '@/lib/coordinates';

const EXAMPLES = ['41.9028, 12.4964', `40°25'0.12"N 3°42'12.00"W`, `22°54.4080'S 43°12.5640'W`, '33T 292335 4642015'];
const FORMATS: InputFormat[] = ['dd', 'dms', 'ddm', 'utm'];

export default function CoordinateConverter() {
  const t = useTranslations('geoCalc.converter.tool');
  const [input, setInput] = useState(EXAMPLES[0]);
  const [copied, setCopied] = useState<InputFormat | null>(null);
  const result = useMemo(() => parseCoordinates(input), [input]);

  const outputs = result.ok
    ? {
        dd: formatDd(result.point),
        dms: formatDms(result.point),
        ddm: formatDdm(result.point),
        utm: formatUtm(result.point),
      }
    : null;

  const copy = async (format: InputFormat, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(format);
      setTimeout(() => setCopied((c) => (c === format ? null : c)), 1500);
    } catch {
      /* clipboard blocked: the value stays selectable */
    }
  };

  return (
    <div className="bg-gray-900/80 border-2 border-amber-500/30 rounded-xl p-5 md:p-8 backdrop-blur-sm">
      <label htmlFor="coordinate-input" className="block text-sm font-semibold text-amber-300 mb-2">
        {t('label')}
      </label>
      <input
        id="coordinate-input"
        type="text"
        dir="ltr"
        inputMode="text"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={t('placeholder')}
        aria-describedby="coordinate-status"
        className="w-full rounded-lg bg-gray-950 border border-gray-700 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 px-4 py-3 text-lg text-white font-mono"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-gray-400">{t('examplesLabel')}</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            dir="ltr"
            onClick={() => setInput(ex)}
            className="rounded-full border border-gray-700 px-3 py-1 font-mono text-gray-300 hover:border-amber-400 hover:text-amber-300"
          >
            {ex}
          </button>
        ))}
      </div>

      <p id="coordinate-status" role="status" className="mt-4 text-sm min-h-[1.25rem]">
        {result.ok ? (
          <span className="text-emerald-300">{t('detected', { format: t(`formats.${result.format}`) })}</span>
        ) : (
          <span className={result.error === 'empty' ? 'text-gray-400' : 'text-rose-300'}>{t(result.error)}</span>
        )}
      </p>

      {outputs && result.ok ? (
        <>
          <dl className="mt-4 grid gap-3">
            {FORMATS.map((format) => {
              const value = outputs[format];
              return (
                <div key={format} className="rounded-lg bg-gray-950/70 border border-gray-800 p-3 md:p-4">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <dt className="text-xs uppercase tracking-wide text-gray-400">{t(`formats.${format}`)}</dt>
                    {value ? (
                      <button
                        type="button"
                        onClick={() => copy(format, value)}
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 px-3 py-1.5 text-sm text-amber-200 hover:bg-amber-500/10"
                      >
                        {copied === format ? <Check className="w-4 h-4" aria-hidden /> : <Copy className="w-4 h-4" aria-hidden />}
                        {copied === format ? t('copied') : t('copy')}
                      </button>
                    ) : null}
                  </div>
                  <dd dir="ltr" className="font-mono text-base md:text-lg text-white break-words select-all text-start">
                    {value ?? <span className="text-gray-500 font-sans text-sm">{t('outsideUtm')}</span>}
                  </dd>
                </div>
              );
            })}
          </dl>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${result.point.lat.toFixed(6)},${result.point.lon.toFixed(6)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 underline"
          >
            <MapPin className="w-4 h-4" aria-hidden />
            {t('openMap')}
          </a>
        </>
      ) : null}
      <p className="mt-4 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}
