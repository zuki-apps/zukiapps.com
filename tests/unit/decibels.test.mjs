import { test } from 'node:test';
import assert from 'node:assert/strict';
import { band, safeMinutes, energyRatio, loudnessRatio, nearestLevel, splitMinutes, parseDb } from '@/lib/decibels';

const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

test('bands', () => {
  assert.equal(band(30), 'quiet');
  assert.equal(band(40), 'quiet');
  assert.equal(band(60), 'moderate');
  assert.equal(band(70), 'loud');
  assert.equal(band(85), 'veryLoud');
  assert.equal(band(100), 'dangerous');
  assert.equal(band(120), 'painful');
});

test('NIOSH safe time: 85 dBA = 8 h, halved every 3 dB', () => {
  assert.equal(safeMinutes(84), null);
  near(safeMinutes(85), 480);
  near(safeMinutes(88), 240);
  near(safeMinutes(94), 60);
  near(safeMinutes(100), 15);
  near(safeMinutes(112), 480 / 512);
});

test('energy and loudness ratios', () => {
  near(energyRatio(70, 60), 10);
  near(energyRatio(80, 60), 100);
  assert.ok(Math.abs(energyRatio(63, 60) - 2) < 0.01);
  near(loudnessRatio(70, 60), 2);
  near(loudnessRatio(90, 60), 8);
  near(loudnessRatio(50, 60), 0.5);
});

test('nearest reference level', () => {
  assert.equal(nearestLevel(62), 60);
  assert.equal(nearestLevel(83), 85);
  assert.equal(nearestLevel(87), 85);
  assert.equal(nearestLevel(95), 90);
  assert.equal(nearestLevel(140), 140);
});

test('splitMinutes', () => {
  assert.deepEqual(splitMinutes(480), { h: 8, m: 0, s: 0 });
  assert.deepEqual(splitMinutes(7.5), { h: 0, m: 7, s: 30 });
  assert.deepEqual(splitMinutes(480 / 512), { h: 0, m: 0, s: 56 });
});

test('parseDb accepts 0 to 140, with a decimal comma', () => {
  assert.equal(parseDb('85'), 85);
  assert.equal(parseDb(' 72,5 '), 72.5);
  assert.equal(parseDb('0'), 0);
  assert.equal(parseDb(''), null);
  assert.equal(parseDb('150'), null);
  assert.equal(parseDb('loud'), null);
});
