/**
 * Tap tempo maths for /tempo-lab-pro/tap-tempo (growth plan 2.2). Pure functions, no DOM.
 * Times are milliseconds (e.g. performance.now()).
 */

/** A pause longer than this starts a new count. */
export const RESET_AFTER_MS = 2000;
/** Only the most recent taps count, so the BPM follows a tempo change. */
export const MAX_TAPS = 16;
export const MIN_BPM = 20;
export const MAX_BPM = 400;

/** Adds a tap and returns the taps to keep: a long pause starts over; only the last MAX_TAPS stay. */
export function addTap(taps: readonly number[], now: number): number[] {
  const last = taps[taps.length - 1];
  if (last === undefined || now - last > RESET_AFTER_MS || now <= last) return [now];
  return [...taps, now].slice(-MAX_TAPS);
}

/**
 * BPM from tap times: the least-squares slope of tap time against tap number,
 * which steadies the result more than averaging the intervals. Null with fewer than 2 taps.
 */
export function bpmFromTaps(taps: readonly number[]): number | null {
  const n = taps.length;
  if (n < 2) return null;
  const meanI = (n - 1) / 2;
  const meanT = taps.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  taps.forEach((t, i) => {
    num += (i - meanI) * (t - meanT);
    den += (i - meanI) ** 2;
  });
  const msPerBeat = num / den;
  if (!(msPerBeat > 0)) return null;
  return 60000 / msPerBeat;
}

/** Milliseconds per beat (quarter note) at a BPM. */
export function msPerBeat(bpm: number): number {
  return 60000 / bpm;
}

/** Delay times for common note values, in ms (for delay and reverb settings). */
export function noteDelays(bpm: number) {
  const q = msPerBeat(bpm);
  return {
    whole: q * 4,
    half: q * 2,
    quarter: q,
    dottedEighth: q * 0.75,
    eighth: q / 2,
    eighthTriplet: q / 3,
    sixteenth: q / 4,
  };
}

/**
 * Classical tempo marking for a BPM. Sources differ by a few BPM; these are common modern ranges.
 * Keys match the copy in messages (tempoLabPro.tapTempo.tool.markings).
 */
export const TEMPO_MARKINGS = [
  { key: 'larghissimo', max: 24 },
  { key: 'grave', max: 40 },
  { key: 'largo', max: 60 },
  { key: 'adagio', max: 76 },
  { key: 'andante', max: 108 },
  { key: 'moderato', max: 120 },
  { key: 'allegro', max: 156 },
  { key: 'vivace', max: 176 },
  { key: 'presto', max: 200 },
  { key: 'prestissimo', max: Infinity },
] as const;

export type TempoMarking = (typeof TEMPO_MARKINGS)[number]['key'];

export function tempoMarking(bpm: number): TempoMarking {
  return TEMPO_MARKINGS.find((m) => bpm < m.max)?.key ?? 'prestissimo';
}

/** Parses a typed BPM; null unless it is a number from MIN_BPM to MAX_BPM. */
export function parseBpm(text: string): number | null {
  const n = Number(text.trim().replace(',', '.'));
  if (!Number.isFinite(n) || n < MIN_BPM || n > MAX_BPM) return null;
  return n;
}
