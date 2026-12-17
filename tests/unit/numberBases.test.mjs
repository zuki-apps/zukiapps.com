import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bytes, formatNumber, isBitSet, limits, parseNumber, toValue, toggleBit, truncate } from '@/lib/numberBases';

const bits = (text, base, width = 8, signed = false) => {
  const r = parseNumber(text, base, width, signed);
  if (!r.ok) assert.fail(`${text} (${base}) should parse: ${r.error}`);
  return r.bits;
};

describe('parseNumber', () => {
  it('reads every base, with or without prefixes and spaces', () => {
    assert.equal(bits('255', 'dec'), 255n);
    assert.equal(bits('0xFF', 'hex'), 255n);
    assert.equal(bits('ff', 'hex'), 255n);
    assert.equal(bits('#ff', 'hex'), 255n);
    assert.equal(bits('1111 1111', 'bin'), 255n);
    assert.equal(bits('0b1010_1010', 'bin'), 170n);
    assert.equal(bits('0o377', 'oct'), 255n);
  });

  it("stores negative decimals as two's complement", () => {
    assert.equal(bits('-1', 'dec', 8, true), 255n);
    assert.equal(bits('-128', 'dec', 8, true), 128n);
    assert.equal(bits('-1', 'dec', 64, true), 2n ** 64n - 1n);
  });

  it('refuses values that do not fit the width', () => {
    assert.deepEqual(parseNumber('256', 'dec', 8, false), { ok: false, error: 'range' });
    assert.deepEqual(parseNumber('128', 'dec', 8, true), { ok: false, error: 'range' });
    assert.deepEqual(parseNumber('-1', 'dec', 8, false), { ok: false, error: 'range' });
    assert.deepEqual(parseNumber('1FF', 'hex', 8, false), { ok: false, error: 'range' });
    assert.ok(parseNumber('18446744073709551615', 'dec', 64, false).ok);
    assert.deepEqual(parseNumber('18446744073709551616', 'dec', 64, false), { ok: false, error: 'range' });
  });

  it('rejects wrong digits and empty input', () => {
    assert.deepEqual(parseNumber('102', 'bin', 8, false), { ok: false, error: 'invalid' });
    assert.deepEqual(parseNumber('8', 'oct', 8, false), { ok: false, error: 'invalid' });
    assert.deepEqual(parseNumber('xyz', 'hex', 8, false), { ok: false, error: 'invalid' });
    assert.deepEqual(parseNumber('1.5', 'dec', 8, false), { ok: false, error: 'invalid' });
    assert.deepEqual(parseNumber('  ', 'dec', 8, false), { ok: false, error: 'empty' });
  });
});

describe('formatting', () => {
  it('pads binary and hex to the width, grouped by 4', () => {
    assert.equal(formatNumber(10n, 'bin', 8, false), '0000 1010');
    assert.equal(formatNumber(255n, 'hex', 16, false), '00FF');
    assert.equal(formatNumber(0xdeadbeefn, 'hex', 32, false), 'DEAD BEEF');
    assert.equal(formatNumber(8n, 'oct', 8, false), '10');
  });

  it('shows the signed or unsigned value', () => {
    assert.equal(formatNumber(255n, 'dec', 8, true), '-1');
    assert.equal(formatNumber(255n, 'dec', 8, false), '255');
    assert.equal(toValue(0x8000n, 16, true), -32768n);
  });

  it('lists bytes in both orders', () => {
    assert.equal(bytes(0x12345678n, 32, 'big'), '12 34 56 78');
    assert.equal(bytes(0x12345678n, 32, 'little'), '78 56 34 12');
  });
});

describe('bits', () => {
  it('toggles, reads and truncates bits', () => {
    assert.equal(toggleBit(0n, 7), 128n);
    assert.equal(toggleBit(128n, 7), 0n);
    assert.equal(isBitSet(5n, 2), true);
    assert.equal(isBitSet(5n, 1), false);
    assert.equal(truncate(0x1ffn, 8), 0xffn);
  });

  it('gives the right limits', () => {
    assert.deepEqual(limits(8, true), { min: -128n, max: 127n });
    assert.deepEqual(limits(16, false), { min: 0n, max: 65535n });
  });
});
