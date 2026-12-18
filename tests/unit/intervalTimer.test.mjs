import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  PRESETS,
  buildPlan,
  totalSeconds,
  stateAt,
  phaseStartMs,
  displaySeconds,
  formatClock,
  clampConfig,
} from '@/lib/intervalTimer';

test('Tabata: prepare + 8 work + 7 rest = 4 min 10 s', () => {
  const plan = buildPlan(PRESETS.tabata);
  assert.equal(plan.length, 1 + 8 + 7);
  assert.equal(plan[0].kind, 'prepare');
  assert.equal(plan.at(-1).kind, 'work');
  assert.equal(plan.at(-1).round, 8);
  assert.equal(totalSeconds(plan), 10 + 8 * 20 + 7 * 10);
});

test('EMOM has no rest phases', () => {
  const plan = buildPlan(PRESETS.emom);
  assert.ok(plan.every((p) => p.kind !== 'rest'));
  assert.equal(totalSeconds(plan), 10 + 600);
});

test('zero prepare and a cooldown', () => {
  const plan = buildPlan({ prepare: 0, work: 30, rest: 15, rounds: 2, cooldown: 60 });
  assert.deepEqual(
    plan.map((p) => p.kind),
    ['work', 'rest', 'work', 'cooldown'],
  );
});

test('stateAt walks through the phases', () => {
  const plan = buildPlan(PRESETS.tabata);
  let s = stateAt(plan, 0);
  assert.equal(s.phase.kind, 'prepare');
  assert.equal(displaySeconds(s.remainingMs), 10);
  s = stateAt(plan, 10_000);
  assert.equal(s.phase.kind, 'work');
  assert.equal(s.phase.round, 1);
  s = stateAt(plan, 29_500);
  assert.equal(s.phase.kind, 'work');
  assert.equal(displaySeconds(s.remainingMs), 1);
  s = stateAt(plan, 30_000);
  assert.equal(s.phase.kind, 'rest');
  assert.equal(stateAt(plan, 250_000).done, true);
});

test('phaseStartMs lines up with stateAt', () => {
  const plan = buildPlan(PRESETS.hiit);
  for (let i = 0; i < plan.length; i++) assert.equal(stateAt(plan, phaseStartMs(plan, i)).index, i);
});

test('clampConfig keeps values in range', () => {
  assert.deepEqual(clampConfig({ prepare: -5, work: 0, rest: 2.6, rounds: 500, cooldown: NaN }), {
    prepare: 0,
    work: 1,
    rest: 3,
    rounds: 99,
    cooldown: 0,
  });
});

test('formatClock', () => {
  assert.equal(formatClock(0), '0:00');
  assert.equal(formatClock(250), '4:10');
  assert.equal(formatClock(3725), '1:02:05');
});
