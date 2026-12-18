'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import {
  PRESETS,
  LIMITS,
  buildPlan,
  clampConfig,
  displaySeconds,
  formatClock,
  phaseStartMs,
  stateAt,
  totalSeconds,
  type PhaseKind,
  type PresetKey,
  type TimerConfig,
} from '@/lib/intervalTimer';

const FIELDS = ['prepare', 'work', 'rest', 'rounds', 'cooldown'] as const;
type Fields = Record<(typeof FIELDS)[number], string>;

const PHASE_STYLE: Record<PhaseKind | 'done', { ring: string; text: string; bar: string }> = {
  prepare: { ring: 'border-amber-400', text: 'text-amber-300', bar: 'bg-amber-400' },
  work: { ring: 'border-red-500', text: 'text-red-300', bar: 'bg-red-500' },
  rest: { ring: 'border-sky-400', text: 'text-sky-300', bar: 'bg-sky-400' },
  cooldown: { ring: 'border-indigo-400', text: 'text-indigo-300', bar: 'bg-indigo-400' },
  done: { ring: 'border-emerald-400', text: 'text-emerald-300', bar: 'bg-emerald-400' },
};

const toFields = (c: TimerConfig): Fields =>
  Object.fromEntries(FIELDS.map((k) => [k, String(c[k])])) as Fields;
const toConfig = (f: Fields): TimerConfig =>
  clampConfig(Object.fromEntries(FIELDS.map((k) => [k, Number(f[k] || 0)])) as TimerConfig);

type WakeLock = { release: () => Promise<void> };

/** Interval timer with Tabata / HIIT / EMOM presets (growth plan 2.4). Copy: powerIntervalTimer.intervalTimer.tool. */
export default function IntervalTimer() {
  const t = useTranslations('powerIntervalTimer.intervalTimer.tool');
  const [fields, setFields] = useState<Fields>(toFields(PRESETS.tabata));
  const [preset, setPreset] = useState<PresetKey | null>('tabata');
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // ms, while paused or idle
  const [, setTick] = useState(0);
  const [sound, setSound] = useState(true);
  const startedAt = useRef<number | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const lastIndex = useRef(-1);
  const lastSecond = useRef(-1);
  const wake = useRef<WakeLock | null>(null);

  const config = toConfig(fields);
  const plan = buildPlan(config);
  const now = running && startedAt.current !== null ? elapsed + (performance.now() - startedAt.current) : elapsed;
  const state = stateAt(plan, now);
  const started = running || elapsed > 0;

  const beep = useCallback(
    (freq: number, ms: number, delay = 0) => {
      const ctx = audio.current;
      if (!sound || !ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const at = ctx.currentTime + delay / 1000;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.3, at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + ms / 1000);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + ms / 1000 + 0.02);
    },
    [sound],
  );

  const releaseWake = () => {
    wake.current?.release().catch(() => {});
    wake.current = null;
  };

  const start = () => {
    if (state.done) return;
    if (!audio.current) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) audio.current = new Ctx();
    }
    audio.current?.resume().catch(() => {});
    const nav = navigator as Navigator & { wakeLock?: { request: (type: 'screen') => Promise<WakeLock> } };
    nav.wakeLock?.request('screen').then((w) => (wake.current = w)).catch(() => {});
    startedAt.current = performance.now();
    setRunning(true);
  };

  const pause = () => {
    if (startedAt.current !== null) setElapsed((e) => e + performance.now() - startedAt.current!);
    startedAt.current = null;
    setRunning(false);
    releaseWake();
  };

  const toggle = () => (running ? pause() : start());

  const reset = () => {
    startedAt.current = null;
    setRunning(false);
    setElapsed(0);
    lastIndex.current = -1;
    lastSecond.current = -1;
    releaseWake();
  };

  const skip = () => {
    if (state.done) return;
    const next = phaseStartMs(plan, state.index + 1);
    setElapsed(next);
    if (running) startedAt.current = performance.now();
  };

  // Repaint about 10 times a second while running.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((n) => n + 1), 100);
    return () => clearInterval(id);
  }, [running]);

  // Beeps: a long one when a phase starts, short ones on the last 3 seconds, three at the end.
  const done = state.done;
  const index = state.index;
  const kind = state.done ? null : state.phase.kind;
  const sec = state.done ? -1 : displaySeconds(state.remainingMs);
  const totalMs = totalSeconds(plan) * 1000;
  useEffect(() => {
    if (!running) return;
    if (done) {
      beep(880, 250);
      beep(880, 250, 350);
      beep(1175, 500, 700);
      startedAt.current = null;
      setElapsed(totalMs);
      setRunning(false);
      releaseWake();
      return;
    }
    if (index !== lastIndex.current) {
      lastIndex.current = index;
      lastSecond.current = sec;
      beep(kind === 'work' ? 880 : 520, 400);
      return;
    }
    if (sec !== lastSecond.current) {
      lastSecond.current = sec;
      if (sec <= 3 && sec >= 1) beep(660, 120);
    }
  }, [running, done, index, kind, sec, totalMs, beep]);

  // Space starts and pauses, unless typing in a field or pressing a button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== ' ' || e.repeat) return;
      const el = e.target as HTMLElement | null;
      if (el && ['INPUT', 'TEXTAREA', 'BUTTON', 'SELECT'].includes(el.tagName)) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => () => releaseWake(), []);

  const applyPreset = (key: PresetKey) => {
    reset();
    setPreset(key);
    setFields(toFields(PRESETS[key]));
  };

  const style = PHASE_STYLE[state.done ? 'done' : state.phase.kind];
  const clock = state.done ? 0 : displaySeconds(state.remainingMs);
  const roundLabel =
    !state.done && (state.phase.kind === 'work' || state.phase.kind === 'rest')
      ? t('round', { round: state.phase.round, rounds: config.rounds })
      : !state.done && state.phase.kind === 'prepare'
        ? t('rounds', { rounds: config.rounds })
        : '';

  return (
    <div className="bg-gray-900/80 border-2 border-orange-500/30 rounded-xl p-5 md:p-8 backdrop-blur-sm">
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label={t('presets')}>
        {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            aria-pressed={preset === key}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
              preset === key ? 'bg-orange-500 border-orange-400 text-white' : 'border-gray-700 text-gray-300 hover:border-orange-400'
            }`}
          >
            {t(`presetNames.${key}`)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {FIELDS.map((k) => (
          <label key={k} className="block">
            <span className="block text-xs font-semibold text-gray-400 mb-1">{t(`fields.${k}`)}</span>
            <input
              type="number"
              inputMode="numeric"
              min={LIMITS[k].min}
              max={LIMITS[k].max}
              value={fields[k]}
              disabled={started}
              onChange={(e) => {
                setPreset(null);
                setFields((f) => ({ ...f, [k]: e.target.value }));
              }}
              className="w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-white tabular-nums disabled:opacity-50 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40"
            />
          </label>
        ))}
      </div>
      <p className="mt-3 text-sm text-gray-400 tabular-nums">{t('total', { time: formatClock(totalSeconds(plan)) })}</p>

      <button
        type="button"
        onClick={toggle}
        className={`mt-6 w-full rounded-2xl border-4 ${style.ring} bg-gray-950/80 px-4 py-8 text-center select-none touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50`}
      >
        <span role="timer" aria-live="off" className="block">
          <span className={`block text-xl md:text-2xl font-bold uppercase tracking-wide ${style.text}`}>
            {state.done ? t('done') : t(`phases.${state.phase.kind}`)}
          </span>
          <span className="block text-7xl md:text-9xl font-extrabold text-white tabular-nums leading-none my-3">
            {formatClock(clock)}
          </span>
          <span className="block text-gray-300 min-h-[1.5rem]">{roundLabel}</span>
        </span>
        <span className="mt-4 block h-2 rounded-full bg-gray-800 overflow-hidden" aria-hidden>
          <span className={`block h-full ${style.bar}`} style={{ width: `${state.totalProgress * 100}%` }} />
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {state.done ? t('done') : `${t(`phases.${state.phase.kind}`)} ${roundLabel}`}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggle}
          disabled={state.done}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 hover:bg-orange-400 disabled:opacity-40 px-5 py-2.5 font-semibold text-white"
        >
          {running ? <Pause className="w-4 h-4" aria-hidden /> : <Play className="w-4 h-4 rtl:rotate-180" aria-hidden />}
          {running ? t('pause') : started ? t('resume') : t('start')}
        </button>
        <button
          type="button"
          onClick={skip}
          disabled={!started || state.done}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2.5 text-gray-300 hover:border-orange-400 disabled:opacity-40"
        >
          <SkipForward className="w-4 h-4 rtl:rotate-180" aria-hidden />
          {t('skip')}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2.5 text-gray-300 hover:border-orange-400"
        >
          <RotateCcw className="w-4 h-4" aria-hidden />
          {t('reset')}
        </button>
        <button
          type="button"
          onClick={() => setSound((s) => !s)}
          aria-pressed={sound}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2.5 text-gray-300 hover:border-orange-400"
        >
          {sound ? <Volume2 className="w-4 h-4" aria-hidden /> : <VolumeX className="w-4 h-4" aria-hidden />}
          {t('sound')}
        </button>
      </div>

      <p className="mt-5 text-sm text-gray-400 text-center">{t('tapHint')}</p>
      <p className="mt-4 text-xs text-gray-500">{t('keepOpen')}</p>
      <p className="mt-1 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}
