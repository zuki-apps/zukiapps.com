'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  breakdown,
  compare,
  daysBetween,
  formatYmd,
  msSince,
  nextMilestone,
  parseYmd,
  splitMs,
  today as todayYmd,
  type YMD,
} from '@/lib/dateDiff';

type Props = {
  /** 'since': days from a past date to today. 'until': days from today to a future date. */
  mode: 'since' | 'until';
  /** Message namespace holding the `tool` strings, e.g. 'timeSince.calculator.tool'. */
  namespace: string;
  /** Link to the other calculator, shown when the date is on the wrong side of today. */
  otherHref: string;
  accent: keyof typeof ACCENT;
};

const ACCENT = {
  orange: { border: 'border-orange-500/30', text: 'text-orange-300', ring: 'focus:border-orange-400 focus:ring-orange-400/40', chip: 'bg-orange-500/15 border-orange-500/30' },
  sky: { border: 'border-sky-500/30', text: 'text-sky-300', ring: 'focus:border-sky-400 focus:ring-sky-400/40', chip: 'bg-sky-500/15 border-sky-500/30' },
};

export default function DayCountCalculator({ mode, namespace, otherHref, accent }: Props) {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const a = ACCENT[accent];
  // Dates depend on the visitor's clock, so they are set after mount (no hydration mismatch).
  const [now, setNow] = useState<Date | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [useOther, setUseOther] = useState(false);
  const [other, setOther] = useState('');

  useEffect(() => {
    const n = new Date();
    const td = todayYmd(n);
    setNow(n);
    setDate(formatYmd(mode === 'since' ? { y: td.y, m: 1, d: 1 } : { y: td.y + 1, m: 1, d: 1 }));
    setOther(formatYmd(td));
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [mode]);

  const fmt = (v: YMD) =>
    new Intl.DateTimeFormat(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(
      new Date(Date.UTC(v.y, v.m - 1, v.d)),
    );
  const num = (n: number) => new Intl.NumberFormat(locale).format(n);

  const main = parseYmd(date);
  const ref = now ? (useOther ? parseYmd(other) : todayYmd(now)) : null;
  // "since" counts main → ref; "until" counts ref → main.
  const from = main && ref ? (mode === 'since' ? main : ref) : null;
  const to = main && ref ? (mode === 'since' ? ref : main) : null;
  const wrongSide = from && to ? compare(from, to) > 0 : false;
  const total = from && to ? daysBetween(from, to) : null;
  const parts = from && to && !wrongSide ? breakdown(from, to) : null;
  const live = main && now && !useOther ? splitMs(mode === 'since' ? msSince(main, time, now) : -msSince(main, time, now)) : null;
  const milestone = mode === 'since' && main && total !== null && !wrongSide ? nextMilestone(main, total) : null;

  const inputClass = `w-full rounded-lg bg-gray-950 border border-gray-700 ${a.ring} focus:outline-none focus:ring-2 px-4 py-2.5 text-lg text-white [color-scheme:dark]`;

  return (
    <div className={`bg-gray-900/80 border-2 ${a.border} rounded-xl p-5 md:p-8 backdrop-blur-sm`}>
      <div className="grid sm:grid-cols-[1fr_auto] gap-4">
        <div>
          <label htmlFor="day-count-date" className={`block text-sm font-semibold ${a.text} mb-2`}>
            {t('dateLabel')}
          </label>
          <input id="day-count-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="day-count-time" className="block text-sm font-semibold text-gray-400 mb-2">
            {t('timeLabel')}
          </label>
          <input id="day-count-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} />
        </div>
      </div>
      {main ? <p className="mt-2 text-sm text-gray-400">{fmt(main)}</p> : null}

      <label className="mt-4 inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
        <input type="checkbox" checked={useOther} onChange={(e) => setUseOther(e.target.checked)} className="w-4 h-4" />
        {t('useOtherDate')}
      </label>
      {useOther ? (
        <div className="mt-3">
          <label htmlFor="day-count-other" className="block text-sm font-semibold text-gray-400 mb-2">
            {t('otherDateLabel')}
          </label>
          <input id="day-count-other" type="date" value={other} onChange={(e) => setOther(e.target.value)} className={inputClass} />
        </div>
      ) : null}

      <div role="status" aria-live="polite" className="mt-6">
        {!now ? null : wrongSide ? (
          <p className="text-amber-200">
            {t('wrongSide')}{' '}
            <Link href={otherHref} className="underline hover:text-white">
              {t('otherTool')}
            </Link>
          </p>
        ) : total !== null && parts ? (
          <>
            <div className={`rounded-xl border ${a.chip} p-5 text-center`}>
              <p className="text-sm text-gray-300">{t('totalDays')}</p>
              <p className="text-5xl md:text-6xl font-extrabold text-white tabular-nums">{num(total)}</p>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              {(['years', 'months', 'days'] as const).map((k) => (
                <div key={k} className="rounded-lg bg-gray-950/70 border border-gray-800 p-3">
                  <dd className="text-2xl font-bold text-white tabular-nums">{num(parts[k])}</dd>
                  <dt className="text-xs text-gray-400">{t(k)}</dt>
                </div>
              ))}
            </dl>
            <dl className={`mt-3 grid ${live ? 'grid-cols-1' : 'grid-cols-2'} gap-3 text-center`}>
              <div className="rounded-lg bg-gray-950/70 border border-gray-800 p-3">
                <dd className="text-xl font-bold text-white tabular-nums">
                  {num(Math.floor(total / 7))}
                  {total % 7 ? <span className="text-sm text-gray-400"> + {num(total % 7)}</span> : null}
                </dd>
                <dt className="text-xs text-gray-400">{t('weeks')}</dt>
              </div>
              {/* Between two dates only: with "today" the live counter gives the exact hours. */}
              {live ? null : (
                <div className="rounded-lg bg-gray-950/70 border border-gray-800 p-3">
                  <dd className="text-xl font-bold text-white tabular-nums">{num(total * 24)}</dd>
                  <dt className="text-xs text-gray-400">{t('hours')}</dt>
                </div>
              )}
            </dl>
            {live ? (
              <div className="mt-5">
                <p className="text-sm text-gray-400 mb-2">{t('live')}</p>
                <div dir="ltr" className="grid grid-cols-4 gap-2 text-center">
                  {(['days', 'hours', 'minutes', 'seconds'] as const).map((k) => (
                    <div key={k} className="rounded-lg bg-gray-950/70 border border-gray-800 p-2">
                      <div className="text-xl md:text-2xl font-bold text-white tabular-nums">
                        {k === 'days' ? num(live[k]) : String(live[k]).padStart(2, '0')}
                      </div>
                      <div className="text-[11px] text-gray-400">{t(`liveUnits.${k}`)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            {milestone ? (
              <p className={`mt-5 ${a.text}`}>{t('milestone', { day: num(milestone.day), date: fmt(milestone.date) })}</p>
            ) : null}
            {mode === 'until' && to ? (
              <p className={`mt-5 ${a.text}`}>{t('eventDay', { date: fmt(to) })}</p>
            ) : null}
          </>
        ) : main === null ? (
          <p className="text-gray-400">{t('pickDate')}</p>
        ) : null}
      </div>
      <p className="mt-6 text-xs text-gray-500">{t('privacy')}</p>
    </div>
  );
}

