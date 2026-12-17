import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formatDd, formatDdm, formatDms, formatUtm, fromUtm, parseCoordinates, toUtm } from '@/lib/coordinates';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

describe('UTM', () => {
  it('matches the reference point on the equator at 0°', () => {
    const u = toUtm({ lat: 0, lon: 0 });
    assert.equal(u.zone, 31);
    assert.equal(u.band, 'N');
    near(u.easting, 166021.4431, 0.01, 'easting');
    near(u.northing, 0, 0.01, 'northing');
  });

  it('puts a central meridian at easting 500000', () => {
    const u = toUtm({ lat: 45, lon: 9 });
    assert.equal(u.zone, 32);
    near(u.easting, 500000, 0.001, 'easting');
  });

  it('round-trips across the globe to under a millimetre', () => {
    for (const p of [
      { lat: 41.8902, lon: 12.4922 },
      { lat: -33.8568, lon: 151.2153 },
      { lat: 64.1466, lon: -21.9426 },
      { lat: -54.8019, lon: -68.303 },
      { lat: 0.0001, lon: 179.9 },
    ]) {
      const back = fromUtm(toUtm(p));
      near(back.lat, p.lat, 1e-8, 'lat');
      near(back.lon, p.lon, 1e-8, 'lon');
    }
  });

  it('applies the Norway and Svalbard zone exceptions', () => {
    assert.equal(toUtm({ lat: 60, lon: 5 }).zone, 32);
    assert.equal(toUtm({ lat: 78, lon: 15 }).zone, 33);
  });

  it('refuses the polar regions', () => {
    assert.equal(toUtm({ lat: 85, lon: 0 }), null);
    assert.equal(formatUtm({ lat: -81, lon: 0 }), null);
  });
});

describe('parseCoordinates', () => {
  const ok = (input, format, lat, lon) => {
    const r = parseCoordinates(input);
    assert.ok(r.ok, `${input} should parse`);
    assert.equal(r.format, format, input);
    near(r.point.lat, lat, 1e-6, `${input} lat`);
    near(r.point.lon, lon, 1e-6, `${input} lon`);
  };

  it('reads decimal degrees', () => {
    ok('41.9028, 12.4964', 'dd', 41.9028, 12.4964);
    ok('-33.8568 151.2153', 'dd', -33.8568, 151.2153);
    ok('41,9028 12,4964', 'dd', 41.9028, 12.4964);
    ok('41.9028N 12.4964W', 'dd', 41.9028, -12.4964);
  });

  it('reads degrees, minutes and seconds in many spellings', () => {
    const lat = 41 + 54 / 60 + 10.08 / 3600;
    const lon = 12 + 29 / 60 + 47.04 / 3600;
    ok(`41°54'10.08"N 12°29'47.04"E`, 'dms', lat, lon);
    ok('41° 54′ 10.08″ N, 12° 29′ 47.04″ E', 'dms', lat, lon);
    ok('N 41 54 10.08 E 12 29 47.04', 'dms', lat, lon);
    ok(`12°29'47.04"E 41°54'10.08"N`, 'dms', lat, lon);
    ok(`41°54'10.08"N 12°29'47.04"O`, 'dms', lat, -lon);
  });

  it('reads degrees and decimal minutes', () => {
    ok(`41°54.168'S 12°29.784'W`, 'ddm', -(41 + 54.168 / 60), -(12 + 29.784 / 60));
  });

  it('reads UTM', () => {
    const p = { lat: 41.8902, lon: 12.4922 };
    const r = parseCoordinates(formatUtm(p));
    assert.ok(r.ok);
    assert.equal(r.format, 'utm');
    near(r.point.lat, p.lat, 1e-5, 'lat');
    near(r.point.lon, p.lon, 1e-5, 'lon');
    assert.ok(parseCoordinates('33T 292335mE 4642015mN').ok);
  });

  it('rejects nonsense and out-of-range values', () => {
    assert.deepEqual(parseCoordinates('   '), { ok: false, error: 'empty' });
    assert.equal(parseCoordinates('hello world').ok, false);
    assert.equal(parseCoordinates('41.9').ok, false);
    assert.equal(parseCoordinates('41°61\'0"N 12°0\'0"E').ok, false);
    assert.deepEqual(parseCoordinates('95, 12'), { ok: false, error: 'range' });
    assert.equal(parseCoordinates('41.9N 12.4N').ok, false);
  });
});

describe('formatting', () => {
  const p = { lat: 41.9028, lon: -12.4964 };
  it('writes every format', () => {
    assert.equal(formatDd(p), '41.902800, -12.496400');
    assert.equal(formatDms(p), `41°54'10.08"N 12°29'47.04"W`);
    assert.equal(formatDdm(p), `41°54.1680'N 12°29.7840'W`);
  });
  it('carries rounded seconds into minutes', () => {
    assert.equal(formatDms({ lat: 10.9999999, lon: 0 }), `11°0'0.00"N 0°0'0.00"E`);
  });
});
