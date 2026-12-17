/**
 * Calendar maths for the free "days since" (/timesince/days-since-calculator) and
 * "days until" (/eventtick/countdown-calculator) tools. Dates are plain calendar days (YYYY-MM-DD);
 * day counts use UTC so daylight-saving changes never add or lose a day.
 */

export type YMD = { y: number; m: number; d: number }; // m is 1–12
export type Breakdown = { years: number; months: number; days: number };

const DAY_MS = 86_400_000;

export function parseYmd(s: string): YMD | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > daysInMonth(y, mo)) return null;
  return { y, m: mo, d };
}

export const formatYmd = ({ y, m, d }: YMD) =>
  `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

export function daysInMonth(y: number, m: number): number {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

const utc = ({ y, m, d }: YMD) => Date.UTC(y, m - 1, d);

/** Whole days from `a` to `b` (negative when `b` is earlier). */
export function daysBetween(a: YMD, b: YMD): number {
  return Math.round((utc(b) - utc(a)) / DAY_MS);
}

export function addDays(a: YMD, n: number): YMD {
  const t = new Date(utc(a) + n * DAY_MS);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export function compare(a: YMD, b: YMD): number {
  return utc(a) - utc(b);
}

/**
 * Years, months and days from `from` to `to` (from ≤ to), counted the way people do:
 * Jan 31 → Feb 28 is 28 days, Jan 31 → Mar 1 is 1 month 1 day.
 */
export function breakdown(from: YMD, to: YMD): Breakdown {
  if (compare(from, to) > 0) return breakdown(to, from);
  let years = to.y - from.y;
  let months = to.m - from.m;
  let days = to.d - from.d;
  if (days < 0) {
    months -= 1;
    // Borrow the length of the month before `to`.
    const pm = to.m === 1 ? 12 : to.m - 1;
    const py = to.m === 1 ? to.y - 1 : to.y;
    days += daysInMonth(py, pm);
    // Clamp when `from` is a later day than that month has (e.g. the 31st).
    if (from.d > daysInMonth(py, pm)) days = to.d;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export const MILESTONES = [7, 30, 50, 100, 200, 365, 500, 730, 1000, 1500, 2000, 2500, 3000, 3650, 5000, 7300, 10000];

/** The next round day number after `elapsed` days, and the date it falls on. */
export function nextMilestone(start: YMD, elapsed: number): { day: number; date: YMD } | null {
  const day = MILESTONES.find((n) => n > elapsed);
  return day ? { day, date: addDays(start, day) } : null;
}

/** Local "today" as a calendar day. */
export function today(now = new Date()): YMD {
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

/** Milliseconds between local midnight + time on `date` and `now` (positive when `now` is later). */
export function msSince(date: YMD, time: string, now: Date): number {
  const [h = 0, min = 0] = time.split(':').map(Number);
  return now.getTime() - new Date(date.y, date.m - 1, date.d, h || 0, min || 0).getTime();
}

/** Split a duration into days, hours, minutes and seconds (absolute value). */
export function splitMs(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
  const s = Math.floor(Math.abs(ms) / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}
