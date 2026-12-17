/**
 * Fixed-width integer conversion for the free web converter (/bit-scope/binary-hex-converter).
 * Pure functions on BigInt: binary, octal, decimal and hex, 8 to 64 bits, unsigned or two's complement.
 */

export type Base = 'bin' | 'oct' | 'dec' | 'hex';
export type Width = 8 | 16 | 32 | 64;
export const WIDTHS: readonly Width[] = [8, 16, 32, 64];
export const BASES: readonly Base[] = ['bin', 'oct', 'dec', 'hex'];

export type ParseResult =
  | { ok: true; bits: bigint }
  | { ok: false; error: 'empty' | 'invalid' | 'range' };

const RADIX: Record<Base, number> = { bin: 2, oct: 8, dec: 10, hex: 16 };
const DIGITS: Record<Base, RegExp> = {
  bin: /^[01]+$/,
  oct: /^[0-7]+$/,
  dec: /^-?\d+$/,
  hex: /^[0-9a-f]+$/i,
};
const PREFIX: Partial<Record<Base, RegExp>> = { bin: /^0b/i, oct: /^0o/i, hex: /^(0x|#|\$|&h)/i };

const one = BigInt(1);
const zero = BigInt(0);
const pow2 = (n: number) => one << BigInt(n);

/** Range of values a width can hold. */
export function limits(width: Width, signed: boolean): { min: bigint; max: bigint } {
  return signed
    ? { min: -pow2(width - 1), max: pow2(width - 1) - one }
    : { min: zero, max: pow2(width) - one };
}

/**
 * Reads `text` in `base` and returns the raw bit pattern for `width`.
 * Binary, octal and hex are bit patterns (they must fit in `width` bits); decimal is a value
 * that must fit the signed or unsigned range. Spaces, underscores and 0x / 0b / 0o prefixes are ignored.
 */
export function parseNumber(text: string, base: Base, width: Width, signed: boolean): ParseResult {
  let s = text.replace(/[\s_']/g, '');
  if (!s) return { ok: false, error: 'empty' };
  const prefix = PREFIX[base];
  if (prefix) s = s.replace(prefix, '');
  if (!DIGITS[base].test(s)) return { ok: false, error: 'invalid' };

  if (base === 'dec') {
    const v = BigInt(s);
    const { min, max } = limits(width, signed);
    if (v < min || v > max) return { ok: false, error: 'range' };
    return { ok: true, bits: v < zero ? v + pow2(width) : v };
  }
  let v = zero;
  const r = BigInt(RADIX[base]);
  for (const ch of s.toLowerCase()) v = v * r + BigInt(parseInt(ch, 16));
  if (v >= pow2(width)) return { ok: false, error: 'range' };
  return { ok: true, bits: v };
}

/** The value a bit pattern stands for. */
export function toValue(bits: bigint, width: Width, signed: boolean): bigint {
  return signed && bits >= pow2(width - 1) ? bits - pow2(width) : bits;
}

const group = (s: string, size: number) => s.replace(new RegExp(`(?=(?:.{${size}})+$)`, 'g'), ' ').trim();

export function formatNumber(bits: bigint, base: Base, width: Width, signed: boolean): string {
  switch (base) {
    case 'bin':
      return group(bits.toString(2).padStart(width, '0'), 4);
    case 'hex':
      return group(bits.toString(16).toUpperCase().padStart(width / 4, '0'), 4);
    case 'oct':
      return bits.toString(8);
    case 'dec':
      return toValue(bits, width, signed).toString();
  }
}

/** Bytes of the pattern as hex, most significant first or last. */
export function bytes(bits: bigint, width: Width, order: 'big' | 'little'): string {
  const out: string[] = [];
  for (let i = width / 8 - 1; i >= 0; i--) {
    out.push(((bits >> BigInt(i * 8)) & BigInt(255)).toString(16).toUpperCase().padStart(2, '0'));
  }
  return (order === 'big' ? out : out.reverse()).join(' ');
}

/** Flip one bit; index 0 is the least significant bit. */
export function toggleBit(bits: bigint, index: number): bigint {
  return bits ^ (one << BigInt(index));
}

export function isBitSet(bits: bigint, index: number): boolean {
  return ((bits >> BigInt(index)) & one) === one;
}

/** Keep the low `width` bits (used when the width shrinks). */
export function truncate(bits: bigint, width: Width): bigint {
  return bits & (pow2(width) - one);
}
