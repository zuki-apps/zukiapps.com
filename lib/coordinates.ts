/**
 * WGS84 coordinate parsing and conversion for the free web converter (/geo-calc/coordinate-converter).
 * Pure functions, no dependencies. UTM uses the Krüger series (n³), accurate to well under a metre inside a zone.
 */

export type LatLon = { lat: number; lon: number };
export type InputFormat = 'dd' | 'ddm' | 'dms' | 'utm';
export type Utm = { zone: number; band: string; easting: number; northing: number };
export type ParseResult =
  | { ok: true; format: InputFormat; point: LatLon }
  | { ok: false; error: 'empty' | 'invalid' | 'range' };

const A = 6378137;
const F = 1 / 298.257223563;
const K0 = 0.9996;
const N = F / (2 - F);
const A_RECT = (A / (1 + N)) * (1 + N ** 2 / 4 + N ** 4 / 64);
const ALPHA = [N / 2 - (2 * N ** 2) / 3 + (5 * N ** 3) / 16, (13 * N ** 2) / 48 - (3 * N ** 3) / 5, (61 * N ** 3) / 240];
const BETA = [N / 2 - (2 * N ** 2) / 3 + (37 * N ** 3) / 96, N ** 2 / 48 + N ** 3 / 15, (17 * N ** 3) / 480];
const DELTA = [2 * N - (2 * N ** 2) / 3 - 2 * N ** 3, (7 * N ** 2) / 3 - (8 * N ** 3) / 5, (56 * N ** 3) / 15];
const BANDS = 'CDEFGHJKLMNPQRSTUVWX';
const RAD = Math.PI / 180;

/** UTM covers 80°S to 84°N; the poles use UPS, which this tool does not do. */
export const inUtmRange = (lat: number) => lat >= -80 && lat <= 84;

function utmZone(lat: number, lon: number): number {
  let zone = Math.floor((lon + 180) / 6) + 1;
  if (lon >= 180) zone = 60;
  if (lat >= 56 && lat < 64 && lon >= 3 && lon < 12) zone = 32; // Norway
  if (lat >= 72 && lat <= 84 && lon >= 0 && lon < 42) {
    zone = lon < 9 ? 31 : lon < 21 ? 33 : lon < 33 ? 35 : 37; // Svalbard
  }
  return zone;
}

function utmBand(lat: number): string {
  return BANDS[Math.min(Math.floor((lat + 80) / 8), BANDS.length - 1)];
}

export function toUtm({ lat, lon }: LatLon): Utm | null {
  if (!inUtmRange(lat)) return null;
  const zone = utmZone(lat, lon);
  const lon0 = (zone - 1) * 6 - 180 + 3;
  const phi = lat * RAD;
  const dLam = (lon - lon0) * RAD;
  const c = (2 * Math.sqrt(N)) / (1 + N);
  const t = Math.sinh(Math.atanh(Math.sin(phi)) - c * Math.atanh(c * Math.sin(phi)));
  const xiP = Math.atan2(t, Math.cos(dLam));
  const etaP = Math.atanh(Math.sin(dLam) / Math.sqrt(1 + t * t));
  let xi = xiP;
  let eta = etaP;
  ALPHA.forEach((a, i) => {
    const j = 2 * (i + 1);
    xi += a * Math.sin(j * xiP) * Math.cosh(j * etaP);
    eta += a * Math.cos(j * xiP) * Math.sinh(j * etaP);
  });
  const easting = 500000 + K0 * A_RECT * eta;
  const northing = (lat < 0 ? 10000000 : 0) + K0 * A_RECT * xi;
  return { zone, band: utmBand(lat), easting, northing };
}

export function fromUtm({ zone, band, easting, northing }: Utm): LatLon {
  const south = band.toUpperCase() < 'N';
  const xi = (northing - (south ? 10000000 : 0)) / (K0 * A_RECT);
  const eta = (easting - 500000) / (K0 * A_RECT);
  let xiP = xi;
  let etaP = eta;
  BETA.forEach((b, i) => {
    const j = 2 * (i + 1);
    xiP -= b * Math.sin(j * xi) * Math.cosh(j * eta);
    etaP -= b * Math.cos(j * xi) * Math.sinh(j * eta);
  });
  const chi = Math.asin(Math.sin(xiP) / Math.cosh(etaP));
  let phi = chi;
  DELTA.forEach((d, i) => {
    phi += d * Math.sin(2 * (i + 1) * chi);
  });
  const lon0 = (zone - 1) * 6 - 180 + 3;
  return { lat: phi / RAD, lon: lon0 + Math.atan2(Math.sinh(etaP), Math.cos(xiP)) / RAD };
}

const UTM_RE = /^(\d{1,2})\s*([C-HJ-NP-X])\s+(\d+(?:\.\d+)?)\s*(?:m\s*)?E?\s*[,;\s]\s*(\d+(?:\.\d+)?)\s*(?:m\s*)?N?$/i;

/** Accepts DD, DDM, DMS (with or without symbols, N/S/E/W or signs) and UTM ("33T 291952 4640623"). */
export function parseCoordinates(raw: string): ParseResult {
  let s = raw.trim();
  if (!s) return { ok: false, error: 'empty' };

  const utm = s.match(UTM_RE);
  if (utm) {
    const zone = Number(utm[1]);
    const band = utm[2].toUpperCase();
    const easting = Number(utm[3]);
    const northing = Number(utm[4]);
    if (zone < 1 || zone > 60 || easting < 100000 || easting > 900000 || northing < 0 || northing > 10000000) {
      return { ok: false, error: 'range' };
    }
    return { ok: true, format: 'utm', point: fromUtm({ zone, band, easting, northing }) };
  }

  // Normalise symbols. A decimal comma (41,9028 12,4964) is accepted when no point is used anywhere.
  s = s
    .replace(/[′’‘`´]/g, "'")
    .replace(/[″“”]|''/g, '"')
    .replace(/º|˚/g, '°');
  if (!s.includes('.') && /\d,\d/.test(s)) s = s.replace(/(\d),(\d)/g, '$1.$2');

  // Hemisphere letters, in order of appearance (O = Ovest / Oeste, i.e. West).
  const hemis = [...s.toUpperCase().matchAll(/(?<![A-Z])[NSEWO](?![A-Z])/g)].map((m) => m[0]);
  if (/[A-DF-MPQRT-VX-Z]/i.test(s.replace(/(?<![A-Z])[NSEWO](?![A-Z])/gi, ''))) {
    return { ok: false, error: 'invalid' };
  }
  const nums = [...s.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => m[0]);
  if (![2, 4, 6].includes(nums.length)) return { ok: false, error: 'invalid' };

  const per = nums.length / 2;
  const part = (list: string[]) => {
    const neg = list[0].startsWith('-');
    const [d, m = '0', sec = '0'] = list.map((x) => x.replace('-', ''));
    if (Number(m) >= 60 || Number(sec) >= 60) return NaN;
    if (per > 1 && d.includes('.')) return NaN;
    if (per === 3 && m.includes('.')) return NaN;
    const v = Number(d) + Number(m) / 60 + Number(sec) / 3600;
    return neg ? -v : v;
  };
  let first = part(nums.slice(0, per));
  let second = part(nums.slice(per));
  if (Number.isNaN(first) || Number.isNaN(second)) return { ok: false, error: 'invalid' };

  // Either no hemisphere letters (signs only) or one for each half: "41°N 12°E" or "12°E 41°N".
  if (hemis.length === 1 || hemis.length > 2) return { ok: false, error: 'invalid' };
  if (hemis.length === 2) {
    const latFirst = /[NS]/.test(hemis[0]) && /[EWO]/.test(hemis[1]);
    const lonFirst = /[EWO]/.test(hemis[0]) && /[NS]/.test(hemis[1]);
    if (!latFirst && !lonFirst) return { ok: false, error: 'invalid' };
    if (lonFirst) [first, second] = [second, first];
    const [latH, lonH] = lonFirst ? [hemis[1], hemis[0]] : hemis;
    if (latH === 'S') first = -Math.abs(first);
    if (lonH === 'W' || lonH === 'O') second = -Math.abs(second);
  }

  const lat = first;
  const lon = second;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return { ok: false, error: 'range' };
  return { ok: true, format: per === 1 ? 'dd' : per === 2 ? 'ddm' : 'dms', point: { lat, lon } };
}

const hemi = (v: number, pos: string, neg: string) => (v < 0 ? neg : pos);

export function formatDd({ lat, lon }: LatLon): string {
  return `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
}

function ddm(v: number, pos: string, neg: string): string {
  const a = Math.abs(v);
  let d = Math.floor(a);
  let m = Number(((a - d) * 60).toFixed(4));
  if (m >= 60) {
    d += 1;
    m = 0;
  }
  return `${d}°${m.toFixed(4)}'${hemi(v, pos, neg)}`;
}

function dms(v: number, pos: string, neg: string): string {
  const a = Math.abs(v);
  let d = Math.floor(a);
  let m = Math.floor((a - d) * 60);
  let sec = Number(((a - d - m / 60) * 3600).toFixed(2));
  if (sec >= 60) {
    sec = 0;
    m += 1;
  }
  if (m >= 60) {
    m = 0;
    d += 1;
  }
  return `${d}°${m}'${sec.toFixed(2)}"${hemi(v, pos, neg)}`;
}

export const formatDdm = ({ lat, lon }: LatLon) => `${ddm(lat, 'N', 'S')} ${ddm(lon, 'E', 'W')}`;
export const formatDms = ({ lat, lon }: LatLon) => `${dms(lat, 'N', 'S')} ${dms(lon, 'E', 'W')}`;

export function formatUtm(p: LatLon): string | null {
  const u = toUtm(p);
  return u ? `${u.zone}${u.band} ${Math.round(u.easting)} ${Math.round(u.northing)}` : null;
}
