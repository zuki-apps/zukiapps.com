'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { RotateCcw } from 'lucide-react';
import { addTap, bpmFromTaps, noteDelays, parseBpm, tempoMarking, RESET_AFTER_MS } from '@/lib/tapTempo';

const DELAY_KEYS = ['whole', 'half', 'quarter', 'dottedEighth', 'eighth', 'eighthTriplet', 'sixteenth'] as const;

/** Tap tempo / BPM counter (growth plan 2.2). Copy: tempoLabPro.tapTempo.tool. */
export default function TapTempo() {
  const t = useTranslations('tempoLabPro.tapTempo.tool');
  const locale = useLocale();
  const [taps, setTaps] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [typed, setTyped] = useState('');
  const [flash, setFlash] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const bpm = bpmFromTaps(taps);
  const one = (n: number) => n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const int = (n: number) => Math.round(n).toLocaleString(locale);

  const tap = useCallback(() => {
    const now = performance.now();
    setTaps((prev) => {
      const next = addTap(prev, now);
      const b = bpmFromTaps(next);
      if (b) setTyped(String(Math.round(b)));
      return next;
    });
    setPaused(false);
    setFlash(true);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(false), 90);
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => setPaused(true), RESET_AFTER_MS);
  }, []);

  const reset = () => {
    if (idle.current) clearTimeout(idle.current);
    setTaps([]);
    setPaused(false);
    setTyped('');
  };

  // T or Space taps from anywhere on the page, except while typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (el?.tagName === 'BUTTON' && e.key !== 't' && e.key !== 'T') return; // Space/Enter press the focused button
      if (e.key === 't' || e.key === 'T' || e.key === ' ') {
        e.preventDefault();
        tap();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (idle.current) clearTimeout(idle.current);
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, [tap]);

  const delayBpm = parseBpm(typed);
  const delays = delayBpm ? noteDelays(delayBpm) : null;
  const status = paused ? t('paused') : taps.length === 1 ? t('keepTapping') : taps.length === 0 ? t('tapHint') : t('taps', { count: taps.length });

  return (
    <div className="bg-gray-900/80 border-2 border-violet-500/30 rounded-xl p-5 md:p-8 backdrop-blur-sm">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <button
          type="button"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.preventDefault(); // tap on press, not on release, for timing
            tap();
          }}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              if (!e.repeat) tap();
            }
          }}
          className={`select-none touch-manipulation aspect-square w-full max-w-[18rem] mx-auto rounded-full border-4 text-3xl font-extrabold text-white shadow-2xl transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300/60 ${
            flash ? 'scale-95 bg-violet-500 border-violet-200' : 'bg-violet-700 border-violet-400 hover:bg-violet-600'
          }`}
        >
          {t('tap')}
        </button>

        <div role="status" aria-live="polite" className="text-center">
          <p className="text-sm text-gray-400">{t('bpm')}</p>
          <p className="text-7xl md:text-8xl font-extrabold text-white tabular-nums leading-none my-2">
            {bpm ? int(bpm) : '–'}
          </p>
          {bpm ? (
            <>
              <p className="text-gray-300 tabular-nums">{t('exact', { bpm: one(bpm) })}</p>
              <p className="mt-3 inline-block rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-1 text-violet-200 text-sm">
                {t(`markings.${tempoMarking(bpm)}`)}
              </p>
              <p className="mt-3 text-sm text-gray-400 tabular-nums">
                {t('halfDouble', { half: int(bpm / 2), double: int(bpm * 2) })}
              </p>
            </>
          ) : null}
          <p className="mt-4 text-sm text-gray-400">{status}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:border-violet-400 hover:text-white"
          >
            <RotateCcw className="w-4 h-4" aria-hidden />
            {t('reset')}
          </button>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-800 pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
          <h3 className="text-lg font-semibold text-violet-300">{t('delaysTitle')}</h3>
          <label className="flex items-center gap-2 text-sm text-gray-300">
            {t('bpmInput')}
            <input
              type="text"
              inputMode="decimal"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="120"
              className="w-24 rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-white tabular-nums focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/40"
            />
          </label>
        </div>
        {delays ? (
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {DELAY_KEYS.map((k) => (
              <div key={k} className="rounded-lg bg-gray-950/70 border border-gray-800 p-3">
                <dd className="text-xl font-bold text-white tabular-nums">
                  {one(delays[k])} <span className="text-sm font-normal text-gray-400">{t('ms')}</span>
                </dd>
                <dt className="text-xs text-gray-400">{t(`delays.${k}`)}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-gray-400">{typed.trim() ? t('bpmRange') : t('delaysHint')}</p>
        )}
      </div>

      <p className="mt-6 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}
