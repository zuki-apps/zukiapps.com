import type { HOME_APP_ICON_WEBP } from '@/lib/homeAppIcons';

/**
 * The free browser tools, listed on /tools and in "More free tools" on each tool page.
 * Add a new tool here. `namespace` must have cardTitle, cardText and metaDescription.
 */
export const FREE_TOOLS = [
  { path: '/geo-calc/coordinate-converter', namespace: 'geoCalc.converter', app: 'GEO Calc', appPath: '/geo-calc', icon: 'geo-calc' },
  { path: '/bit-scope/binary-hex-converter', namespace: 'bitScope.converter', app: 'Bit Scope', appPath: '/bit-scope', icon: 'bit-scope' },
  { path: '/tempo-lab-pro/tap-tempo', namespace: 'tempoLabPro.tapTempo', app: 'TempoLab Pro', appPath: '/tempo-lab-pro', icon: 'tempo-lab-pro' },
  { path: '/power-interval-timer/interval-timer', namespace: 'powerIntervalTimer.intervalTimer', app: 'Power Interval Timer', appPath: '/power-interval-timer', icon: 'power-interval-timer' },
  { path: '/noise-meter-shusher/decibel-chart', namespace: 'noiseMeterShusher.decibelChart', app: 'Noise Meter', appPath: '/noise-meter-shusher', icon: 'noise-meter-shusher' },
  { path: '/timesince/days-since-calculator', namespace: 'timeSince.calculator', app: 'Time Since', appPath: '/timesince', icon: 'timesince' },
  { path: '/eventtick/countdown-calculator', namespace: 'eventTick.calculator', app: 'EventTick', appPath: '/eventtick', icon: 'eventtick' },
] as const satisfies readonly {
  path: string;
  namespace: string;
  app: string;
  appPath: string;
  icon: keyof typeof HOME_APP_ICON_WEBP;
}[];

export const FREE_TOOLS_PATH = '/tools';
