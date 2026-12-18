/**
 * Interval timer plan maths for /power-interval-timer/interval-timer (growth plan 2.4).
 * Pure functions, no DOM. Durations are whole seconds; elapsed time is milliseconds.
 */

export type PhaseKind = 'prepare' | 'work' | 'rest' | 'cooldown';
export type Phase = { kind: PhaseKind; round: number; seconds: number };
export type TimerConfig = { prepare: number; work: number; rest: number; rounds: number; cooldown: number };

export const PRESETS = {
  /** Classic Tabata: 20 s work, 10 s rest, 8 rounds (4 minutes). */
  tabata: { prepare: 10, work: 20, rest: 10, rounds: 8, cooldown: 0 },
  /** A common HIIT block: 40 s work, 20 s rest, 10 rounds. */
  hiit: { prepare: 10, work: 40, rest: 20, rounds: 10, cooldown: 0 },
  /** Every minute on the minute: a new round starts each minute; rest is whatever is left of it. */
  emom: { prepare: 10, work: 60, rest: 0, rounds: 10, cooldown: 0 },
} as const satisfies Record<string, TimerConfig>;
export type PresetKey = keyof typeof PRESETS;

export const LIMITS = {
  prepare: { min: 0, max: 600 },
  work: { min: 1, max: 3600 },
  rest: { min: 0, max: 3600 },
  rounds: { min: 1, max: 99 },
  cooldown: { min: 0, max: 3600 },
} as const satisfies Record<keyof TimerConfig, { min: number; max: number }>;

/** Clamps every field to LIMITS and whole numbers. */
export function clampConfig(c: TimerConfig): TimerConfig {
  const out = { ...c };
  (Object.keys(LIMITS) as (keyof TimerConfig)[]).forEach((k) => {
    const v = Math.round(Number.isFinite(c[k]) ? c[k] : LIMITS[k].min);
    out[k] = Math.min(LIMITS[k].max, Math.max(LIMITS[k].min, v));
  });
  return out;
}

/** The phases in order. Zero-length phases are left out, and there is no rest after the last round. */
export function buildPlan(config: TimerConfig): Phase[] {
  const c = clampConfig(config);
  const plan: Phase[] = [];
  if (c.prepare > 0) plan.push({ kind: 'prepare', round: 0, seconds: c.prepare });
  for (let r = 1; r <= c.rounds; r++) {
    plan.push({ kind: 'work', round: r, seconds: c.work });
    if (c.rest > 0 && r < c.rounds) plan.push({ kind: 'rest', round: r, seconds: c.rest });
  }
  if (c.cooldown > 0) plan.push({ kind: 'cooldown', round: c.rounds, seconds: c.cooldown });
  return plan;
}

export function totalSeconds(plan: readonly Phase[]): number {
  return plan.reduce((a, p) => a + p.seconds, 0);
}

export type TimerState =
  | { done: false; index: number; phase: Phase; remainingMs: number; phaseProgress: number; totalProgress: number }
  | { done: true; index: number; totalProgress: 1 };

/** Where the timer is after `elapsedMs`. */
export function stateAt(plan: readonly Phase[], elapsedMs: number): TimerState {
  const totalMs = totalSeconds(plan) * 1000;
  if (plan.length === 0 || elapsedMs >= totalMs) return { done: true, index: plan.length, totalProgress: 1 };
  let start = 0;
  const t = Math.max(0, elapsedMs);
  for (let i = 0; i < plan.length; i++) {
    const len = plan[i].seconds * 1000;
    if (t < start + len) {
      return {
        done: false,
        index: i,
        phase: plan[i],
        remainingMs: start + len - t,
        phaseProgress: (t - start) / len,
        totalProgress: t / totalMs,
      };
    }
    start += len;
  }
  return { done: true, index: plan.length, totalProgress: 1 };
}

/** Elapsed ms at the start of phase `index` (used by Skip). */
export function phaseStartMs(plan: readonly Phase[], index: number): number {
  return plan.slice(0, index).reduce((a, p) => a + p.seconds * 1000, 0);
}

/** Seconds shown on the clock: rounded up, so it reads 3, 2, 1 and the phase ends at 0. */
export function displaySeconds(remainingMs: number): number {
  return Math.ceil(remainingMs / 1000);
}

/** m:ss, or h:mm:ss from one hour. */
export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.round(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
