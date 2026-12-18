'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  REFERENCE_LEVELS,
  MIN_DB,
  MAX_DB,
  band,
  energyRatio,
  loudnessRatio,
  nearestLevel,
  parseDb,
  safeMinutes,
  splitMinutes,
  type Band,
} from '@/lib/decibels';

const CONVERSATION_DB = 60;

const BAND_STYLE: Record<Band, { chip: string; bar: string }> = {
  quiet: { chip: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200', bar: 'bg-emerald-400' },
  moderate: { chip: 'bg-lime-500/15 border-lime-500/40 text-lime-200', bar: 'bg-lime-400' },
  loud: { chip: 'bg-yellow-500/15 border-yellow-500/40 text-yellow-200', bar: 'bg-yellow-400' },
  veryLoud: { chip: 'bg-orange-500/15 border-orange-500/40 text-orange-200', bar: 'bg-orange-400' },
  dangerous: { chip: 'bg-red-500/15 border-red-500/40 text-red-200', bar: 'bg-red-500' },
  painful: { chip: 'bg-rose-600/20 border-rose-500/50 text-rose-200', bar: 'bg-rose-600' },
};

/** Interactive decibel chart (growth plan 2.6). Copy: noiseMeterShusher.decibelChart.tool. */
export default function DecibelChart() {
  const t = useTranslations('noiseMeterShusher.decibelChart.tool');
  const locale = useLocale();
  const [text, setText] = useState('70');
  const db = parseDb(text);
  const level = db ?? 70;

  const num = (n: number, digits = 0) => n.toLocaleString(locale, { maximumFractionDigits: digits });
  const ratio = (n: number) => num(n, n < 10 ? 1 : 0);
  const duration = (minutes: number) => {
    const { h, m, s } = splitMinutes(minutes);
    return [h ? t('hours', { h }) : '', m ? t('minutes', { m }) : '', s && !h ? t('seconds', { s }) : '']
      .filter(Boolean)
      .join(' ');
  };

  const b = band(level);
  const nearest = nearestLevel(level);
  const safe = safeMinutes(level);
  const comparison =
    level === CONVERSATION_DB
      ? t('same')
      : level > CONVERSATION_DB
        ? t('louder', {
            times: ratio(loudnessRatio(level, CONVERSATION_DB)),
            energy: num(energyRatio(level, CONVERSATION_DB)),
          })
        : t('quieter', { times: ratio(1 / loudnessRatio(level, CONVERSATION_DB)) });

  return (
    <div className="bg-gray-900/80 border-2 border-fuchsia-500/30 rounded-xl p-5 md:p-8 backdrop-blur-sm">
      <div className="flex flex-wrap items-end gap-4">
        <label className="block flex-1 min-w-[12rem]">
          <span className="block text-sm font-semibold text-fuchsia-300 mb-2">{t('levelLabel')}</span>
          <input
            type="range"
            min={MIN_DB}
            max={MAX_DB}
            step={1}
            value={Math.round(level)}
            onChange={(e) => setText(e.target.value)}
            className="w-full accent-fuchsia-400"
            aria-valuetext={`${num(level, 1)} dB`}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-300">
          <input
            type="text"
            inputMode="decimal"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label={t('levelLabel')}
            className="w-20 rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-white tabular-nums focus:outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/40"
          />
          dB
        </label>
      </div>

      <div role="status" aria-live="polite" className="mt-6">
        {db === null ? (
          <p className="text-amber-200">{t('range')}</p>
        ) : (
          <div className="rounded-xl border border-gray-800 bg-gray-950/70 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-5xl md:text-6xl font-extrabold text-white tabular-nums">
                {num(level, 1)} <span className="text-2xl text-gray-400">dB</span>
              </p>
              <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${BAND_STYLE[b].chip}`}>
                {t(`bands.${b}`)}
              </span>
            </div>
            <p className="mt-3 text-gray-200">{t('soundsLike', { sound: t(`levels.db${nearest}`) })}</p>
            <p className="mt-2 text-gray-300">{comparison}</p>
            <p className={`mt-2 ${safe === null ? 'text-gray-300' : 'text-amber-200'}`}>
              {safe === null ? t('safeNone') : t('safe', { time: duration(safe) })}
            </p>
          </div>
        )}
      </div>

      <h3 className="mt-8 text-lg font-semibold text-fuchsia-300">{t('chartTitle')}</h3>
      <p className="text-sm text-gray-400 mb-3">{t('chartHint')}</p>
      <ol className="space-y-1.5">
        {REFERENCE_LEVELS.map((l) => {
          const active = db !== null && l === nearest;
          return (
            <li key={l}>
              <button
                type="button"
                onClick={() => setText(String(l))}
                aria-current={active ? 'true' : undefined}
                className={`w-full grid grid-cols-[3.5rem_1fr] items-center gap-3 rounded-lg px-3 py-2 text-start transition-colors ${
                  active ? 'bg-fuchsia-500/20 ring-1 ring-fuchsia-400/60' : 'hover:bg-gray-800/70'
                }`}
              >
                <span className="font-bold text-white tabular-nums">{l} dB</span>
                <span className="min-w-0">
                  <span className="block text-sm text-gray-200">{t(`levels.db${l}`)}</span>
                  <span className="mt-1 block h-1.5 rounded-full bg-gray-800 overflow-hidden" aria-hidden>
                    <span className={`block h-full ${BAND_STYLE[band(l)].bar}`} style={{ width: `${Math.max(2, (l / MAX_DB) * 100)}%` }} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 text-xs text-gray-500">{t('note')}</p>
      <p className="mt-1 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}
