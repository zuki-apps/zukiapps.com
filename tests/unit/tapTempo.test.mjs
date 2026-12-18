import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addTap,
  bpmFromTaps,
  msPerBeat,
  noteDelays,
  tempoMarking,
  parseBpm,
  MAX_TAPS,
  RESET_AFTER_MS,
} from '@/lib/tapTempo';

const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

test('one tap gives no BPM; steady 500 ms taps give 120 BPM', () => {
  assert.equal(bpmFromTaps([1000]), null);
  near(bpmFromTaps([0, 500, 1000, 1500]), 120);
});

test('uneven taps average out to the underlying tempo', () => {
  // 100 BPM = 600 ms, with ±20 ms jitter that cancels out.
  const taps = [0, 620, 1180, 1820, 2380, 3000];
  near(bpmFromTaps(taps), 100, 0.6);
});

test('a long pause starts a new count', () => {
  let taps = addTap([], 0);
  taps = addTap(taps, 500);
  assert.equal(taps.length, 2);
  taps = addTap(taps, 500 + RESET_AFTER_MS + 1);
  assert.deepEqual(taps, [500 + RESET_AFTER_MS + 1]);
});

test('only the last MAX_TAPS taps are kept', () => {
  let taps = [];
  for (let i = 0; i < MAX_TAPS + 5; i++) taps = addTap(taps, i * 400);
  assert.equal(taps.length, MAX_TAPS);
  near(bpmFromTaps(taps), 150);
});

test('a tap at the same or an earlier time starts over', () => {
  assert.deepEqual(addTap([100, 600], 600), [600]);
});

test('ms per beat and note delays', () => {
  near(msPerBeat(120), 500);
  const d = noteDelays(120);
  near(d.quarter, 500);
  near(d.eighth, 250);
  near(d.dottedEighth, 375);
  near(d.sixteenth, 125);
  near(d.whole, 2000);
  near(d.eighthTriplet, 500 / 3);
});

test('tempo markings', () => {
  assert.equal(tempoMarking(50), 'largo');
  assert.equal(tempoMarking(90), 'andante');
  assert.equal(tempoMarking(120), 'allegro');
  assert.equal(tempoMarking(128), 'allegro');
  assert.equal(tempoMarking(240), 'prestissimo');
});

test('parseBpm accepts 20 to 400, with a decimal comma', () => {
  assert.equal(parseBpm('128'), 128);
  assert.equal(parseBpm(' 93,5 '), 93.5);
  assert.equal(parseBpm('10'), null);
  assert.equal(parseBpm('abc'), null);
  assert.equal(parseBpm(''), null);
});
