import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { addDays, breakdown, daysBetween, msSince, nextMilestone, parseYmd, splitMs } from '@/lib/dateDiff';

const d = (s) => {
  const r = parseYmd(s);
  assert.ok(r, `${s} should parse`);
  return r;
};

describe('parseYmd', () => {
  it('accepts real dates only', () => {
    assert.deepEqual(parseYmd('2024-02-29'), { y: 2024, m: 2, d: 29 });
    assert.equal(parseYmd('2023-02-29'), null);
    assert.equal(parseYmd('2024-13-01'), null);
    assert.equal(parseYmd('1/2/2024'), null);
  });
});

describe('daysBetween', () => {
  it('counts calendar days, leap years included', () => {
    assert.equal(daysBetween(d('2024-01-01'), d('2025-01-01')), 366);
    assert.equal(daysBetween(d('2025-01-01'), d('2026-01-01')), 365);
    assert.equal(daysBetween(d('2026-12-17'), d('2027-01-01')), 15);
    assert.equal(daysBetween(d('2027-01-01'), d('2026-12-17')), -15);
  });

  it('ignores daylight-saving changes', () => {
    assert.equal(daysBetween(d('2026-03-28'), d('2026-03-30')), 2);
    assert.equal(daysBetween(d('2026-10-24'), d('2026-10-26')), 2);
  });
});

describe('breakdown', () => {
  it('counts years, months and days like a person would', () => {
    assert.deepEqual(breakdown(d('2020-05-15'), d('2026-12-17')), { years: 6, months: 7, days: 2 });
    assert.deepEqual(breakdown(d('2026-01-31'), d('2026-02-28')), { years: 0, months: 0, days: 28 });
    assert.deepEqual(breakdown(d('2026-01-31'), d('2026-03-01')), { years: 0, months: 1, days: 1 });
    assert.deepEqual(breakdown(d('2024-02-29'), d('2025-02-28')), { years: 0, months: 11, days: 30 });
    assert.deepEqual(breakdown(d('2026-12-17'), d('2026-12-17')), { years: 0, months: 0, days: 0 });
  });

  it('is symmetric', () => {
    assert.deepEqual(breakdown(d('2027-01-01'), d('2026-12-17')), breakdown(d('2026-12-17'), d('2027-01-01')));
  });
});

describe('milestones and timers', () => {
  it('finds the next round day', () => {
    assert.deepEqual(nextMilestone(d('2026-01-01'), 99), { day: 100, date: d('2026-04-11') });
    assert.equal(nextMilestone(d('2026-01-01'), 99999), null);
  });

  it('adds days across months and years', () => {
    assert.deepEqual(addDays(d('2026-12-31'), 1), d('2027-01-01'));
  });

  it('splits durations', () => {
    assert.deepEqual(splitMs(((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000), { days: 2, hours: 3, minutes: 4, seconds: 5 });
    assert.deepEqual(splitMs(-61000), { days: 0, hours: 0, minutes: 1, seconds: 1 });
  });

  it('measures from local midnight or a set time', () => {
    const now = new Date(2026, 11, 17, 12, 0, 0);
    assert.equal(msSince(d('2026-12-17'), '', now), 12 * 3600 * 1000);
    assert.equal(msSince(d('2026-12-17'), '10:30', now), 1.5 * 3600 * 1000);
    assert.ok(msSince(d('2027-01-01'), '', now) < 0);
  });
});
