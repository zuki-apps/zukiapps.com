'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Copy } from 'lucide-react';
import {
  BASES,
  WIDTHS,
  bytes,
  formatNumber,
  isBitSet,
  limits,
  parseNumber,
  toValue,
  toggleBit,
  truncate,
  type Base,
  type Width,
} from '@/lib/numberBases';

type Edit = { base: Base; text: string; error: 'empty' | 'invalid' | 'range' | null };

export default function NumberBaseConverter() {
  const t = useTranslations('bitScope.converter.tool');
  const [bits, setBits] = useState<bigint>(BigInt(42));
  const [width, setWidth] = useState<Width>(8);
  const [signed, setSigned] = useState(false);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const onType = (base: Base, text: string) => {
    const r = parseNumber(text, base, width, signed);
    setEdit({ base, text, error: r.ok ? null : r.error });
    if (r.ok) setBits(r.bits);
  };

  const changeWidth = (w: Width) => {
    const value = toValue(bits, width, signed);
    const { min, max } = limits(w, signed);
    // Keep the value when it fits (sign-extends negatives); otherwise keep the low bits.
    const next = value >= min && value <= max ? (value < BigInt(0) ? value + (BigInt(1) << BigInt(w)) : value) : truncate(bits, w);
    setWidth(w);
    setBits(next);
    setEdit(null);
  };

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value.replace(/ /g, ''));
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1500);
    } catch {
      /* clipboard blocked: the value stays selectable */
    }
  };

  const unsignedValue = toValue(bits, width, false).toString();
  const signedValue = toValue(bits, width, true).toString();
  const rows: number[][] = [];
  for (let start = width - 1; start >= 0; start -= 8) {
    rows.push(Array.from({ length: 8 }, (_, i) => start - i));
  }

  return (
    <div className="bg-gray-900/80 border-2 border-cyan-500/30 rounded-xl p-5 md:p-8 backdrop-blur-sm">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
        <fieldset className="flex min-w-0 flex-wrap items-center gap-2">
          <legend className="sr-only">{t('width')}</legend>
          <span className="text-sm text-gray-400" aria-hidden>
            {t('width')}
          </span>
          {WIDTHS.map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={w === width}
              onClick={() => changeWidth(w)}
              className={`rounded-md px-3 py-1.5 text-sm font-semibold border ${
                w === width ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'border-gray-700 text-gray-300 hover:border-cyan-400'
              }`}
            >
              {w}
            </button>
          ))}
        </fieldset>
        <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={signed}
            onChange={(e) => {
              setSigned(e.target.checked);
              setEdit(null);
            }}
            className="w-4 h-4 accent-cyan-400"
          />
          {t('signed')}
        </label>
      </div>

      <div className="grid gap-4">
        {BASES.map((base) => {
          const active = edit?.base === base;
          const value = active ? edit.text : formatNumber(bits, base, width, signed);
          const id = `base-${base}`;
          return (
            <div key={base} className="min-w-0">
              <div className="flex items-center justify-between gap-3 mb-1">
                <label htmlFor={id} className="min-w-0 break-words text-sm font-semibold text-cyan-300">
                  {t(`names.${base}`)}
                </label>
                <button
                  type="button"
                  onClick={() => copy(base, formatNumber(bits, base, width, signed))}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-cyan-500/40 px-3 py-1 text-sm text-cyan-200 hover:bg-cyan-500/10"
                >
                  {copied === base ? <Check className="w-4 h-4" aria-hidden /> : <Copy className="w-4 h-4" aria-hidden />}
                  {copied === base ? t('copied') : t('copy')}
                </button>
              </div>
              <input
                id={id}
                type="text"
                dir="ltr"
                inputMode={base === 'dec' || base === 'bin' || base === 'oct' ? 'numeric' : 'text'}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={value}
                onChange={(e) => onType(base, e.target.value)}
                onBlur={() => {
                  if (!edit?.error) setEdit(null);
                }}
                aria-invalid={active && edit.error !== null && edit.error !== 'empty'}
                aria-describedby={active && edit.error ? `${id}-error` : undefined}
                className="w-full min-w-0 rounded-lg bg-gray-950 border border-gray-700 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 px-4 py-2.5 text-base md:text-lg text-white font-mono"
              />
              {active && edit.error && edit.error !== 'empty' ? (
                <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-rose-300">
                  {edit.error === 'range'
                    ? t('range', {
                        min: limits(width, signed).min.toString(),
                        max: limits(width, signed).max.toString(),
                        width,
                      })
                    : t('invalid')}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-cyan-300 mb-3">{t('bitsTitle')}</h3>
        <div dir="ltr" className="flex flex-wrap gap-x-6 gap-y-3">
          {rows.map((row) => (
            <div key={row[0]} className="flex gap-1">
              {row.map((i) => {
                const on = isBitSet(bits, i);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setBits(toggleBit(bits, i));
                      setEdit(null);
                    }}
                    aria-pressed={on}
                    aria-label={t('bitLabel', { index: i })}
                    className={`flex flex-col items-center shrink-0 w-7 sm:w-8 ${
                      i % 4 === 3 && i !== row[0] ? 'ms-2' : ''
                    }`}
                  >
                    <span
                      className={`w-full h-8 sm:h-9 rounded font-mono text-sm sm:text-base flex items-center justify-center border ${
                        on ? 'bg-cyan-500/30 border-cyan-400 text-white' : 'bg-gray-950 border-gray-700 text-gray-500'
                      }`}
                    >
                      {on ? 1 : 0}
                    </span>
                    {i % 4 === 0 ? <span className="text-[10px] text-gray-500 mt-0.5">{i}</span> : <span className="text-[10px] mt-0.5">&nbsp;</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <dl className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
        {[
          ['unsignedValue', unsignedValue],
          ['signedValue', signedValue],
          ['bigEndian', bytes(bits, width, 'big')],
          ['littleEndian', bytes(bits, width, 'little')],
        ].map(([key, value]) => (
          <div key={key} className="flex flex-wrap gap-x-2">
            <dt className="text-gray-400">{t(key)}:</dt>
            <dd dir="ltr" className="font-mono text-white break-all">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}
