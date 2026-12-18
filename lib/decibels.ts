/**
 * Decibel maths for /noise-meter-shusher/decibel-chart (growth plan 2.6). Pure functions, no DOM.
 * Levels are A-weighted dB (dBA), as on most sound meters and noise charts.
 */

export const MIN_DB = 0;
export const MAX_DB = 140;

/** NIOSH recommended exposure limit: 85 dBA for 8 hours, halved for every 3 dB more. */
export const NIOSH_LIMIT_DB = 85;
export const NIOSH_EXCHANGE_DB = 3;
const NIOSH_MINUTES = 8 * 60;

/** Reference levels for the chart. Labels live in messages (noiseMeterShusher.decibelChart.tool.levels). */
export const REFERENCE_LEVELS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 85, 90, 100, 110, 120, 130, 140] as const;
export type ReferenceLevel = (typeof REFERENCE_LEVELS)[number];

export const BANDS = [
  { key: 'quiet', max: 40 },
  { key: 'moderate', max: 60 },
  { key: 'loud', max: 85 },
  { key: 'veryLoud', max: 100 },
  { key: 'dangerous', max: 120 },
  { key: 'painful', max: Infinity },
] as const;
export type Band = (typeof BANDS)[number]['key'];

/** Band for a level: up to 40 quiet, up to 60 moderate, under 85 loud, under 100 very loud, under 120 dangerous. */
export function band(db: number): Band {
  if (db <= 40) return 'quiet';
  if (db <= 60) return 'moderate';
  return BANDS.find((b) => db < b.max)?.key ?? 'painful';
}

/**
 * NIOSH recommended maximum daily exposure in minutes, or null below 85 dBA
 * (no limit for an 8-hour day). 88 dBA → 240, 94 dBA → 60, 100 dBA → 15.
 */
export function safeMinutes(db: number): number | null {
  if (db < NIOSH_LIMIT_DB) return null;
  return NIOSH_MINUTES / 2 ** ((db - NIOSH_LIMIT_DB) / NIOSH_EXCHANGE_DB);
}

/** Sound energy (intensity) ratio: +10 dB = 10 times the energy, +3 dB ≈ twice. */
export function energyRatio(db: number, reference: number): number {
  return 10 ** ((db - reference) / 10);
}

/** Perceived loudness ratio, by the common rule that +10 dB sounds about twice as loud. */
export function loudnessRatio(db: number, reference: number): number {
  return 2 ** ((db - reference) / 10);
}

/** Closest reference level (ties go to the lower one). */
export function nearestLevel(db: number): ReferenceLevel {
  return REFERENCE_LEVELS.reduce((best, l) => (Math.abs(l - db) < Math.abs(best - db) ? l : best), REFERENCE_LEVELS[0]);
}

/** Splits minutes into hours, minutes and seconds for display. */
export function splitMinutes(minutes: number): { h: number; m: number; s: number } {
  const total = Math.round(minutes * 60);
  return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}

/** Parses a typed level; null unless it is a number from MIN_DB to MAX_DB. */
export function parseDb(text: string): number | null {
  const t = text.trim().replace(',', '.');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < MIN_DB || n > MAX_DB) return null;
  return n;
}
