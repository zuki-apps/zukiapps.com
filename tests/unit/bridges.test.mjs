/** Deep-link pages take text from the URL, so they are the site's injection surface. */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { onRequest as invite } from '../../functions/zulist/invite/[id].js';
import { onRequest as questivo } from '../../functions/questivo/join.js';
import { onRequest as arena } from '../../functions/arena/[id].js';
import { onRequest as room } from '../../functions/rooms/[id].js';
import { onRequest as join } from '../../functions/join.js';
import { extractJoinCode } from '../../functions/_lib/questivoJoinBridge.js';

const ATTACKS = ['<img src=x onerror=alert(1)>', '"><script>alert(1)</script>', "'-alert(1)-'", '</script><script>alert(1)//', 'javascript:alert(1)'];
const get = (handler, url) => handler({ request: new Request(`https://zukiapps.com${url}`) });
const routes = {
  invite: [invite, (x) => `/zulist/invite/${x}?listName=${x}`],
  questivo: [questivo, (x) => `/questivo/join?code=${x}`],
  arena: [arena, (x) => `/arena/${x}`],
  rooms: [room, (x) => `/rooms/${x}`],
  join: [join, (x) => `/join?code=${x}`],
};

for (const [name, [handler, url]] of Object.entries(routes)) {
  describe(`${name} link page`, () => {
    it('sends the security headers', async () => {
      const res = await get(handler, url('ABCD'));
      assert.equal(res.status, 200);
      assert.match(res.headers.get('content-security-policy'), /default-src 'none'.*frame-ancestors 'none'/);
      assert.equal(res.headers.get('x-frame-options'), 'DENY');
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.match(res.headers.get('strict-transport-security'), /max-age=\d{8}/);
      assert.match(res.headers.get('x-robots-tag'), /noindex/);
    });
    it('never turns URL text into markup', async () => {
      const clean = await (await get(handler, url('ABCD'))).text();
      const tags = (html) => (html.match(/<[a-z/!][^>]*/gi) ?? []).map((t) => t.split(/[\s>]/)[0]).filter((t) => !/^<\/?(p|strong)$/.test(t));
      for (const attack of ATTACKS) {
        for (const text of [attack, encodeURIComponent(attack)]) {
          const html = await (await get(handler, url(text))).text();
          assert.deepEqual(tags(html), tags(clean), `${name}: ${text}`);
          assert.doesNotMatch(html, /href="javascript:/i);
        }
      }
    });
  });
}

describe('extractJoinCode', () => {
  const code = (path) => extractJoinCode(new URL(`https://zukiapps.com${path}`));
  it('reads the code from the query or the path', () => {
    assert.equal(code('/questivo/join?code=ab12'), 'AB12');
    assert.equal(code('/he/questivo/join/xy99'), 'XY99');
  });
  it('rejects anything that is not a code', () => {
    for (const path of ['/questivo/join', '/questivo/join?code=abc', '/questivo/join?code=TOOLONG123', '/questivo/join?code=AB%22C']) {
      assert.equal(code(path), '', path);
    }
  });
});

describe('ZuList invite language', () => {
  const page = async (path, lang) =>
    (await invite({ request: new Request(`https://zukiapps.com${path}`, { headers: lang ? { 'accept-language': lang } : {} }) })).text();

  it('uses the locale in the URL', async () => {
    assert.match(await page('/fr/zulist/invite/ABC', 'he'), /<html lang="fr" dir="ltr">/);
  });
  it('falls back to the browser language, by preference', async () => {
    assert.match(await page('/zulist/invite/ABC', 'he-IL,he;q=0.9,en;q=0.8'), /<html lang="he" dir="rtl">/);
    assert.match(await page('/zulist/invite/ABC', 'en;q=0.5, iw'), /<html lang="he" dir="rtl">/);
    assert.match(await page('/zulist/invite/ABC', 'nl, de;q=0.7'), /<html lang="de" dir="ltr">/);
  });
  it('is English when nothing matches', async () => {
    assert.match(await page('/zulist/invite/ABC'), /<html lang="en" dir="ltr">/);
    assert.match(await page('/zulist/invite/ABC', 'constructor'), /<html lang="en" dir="ltr">/);
  });
  it('links to both stores', async () => {
    const html = await page('/zulist/invite/ABC', 'en');
    assert.match(html, /apps\.apple\.com\/app\/zulist\/id6753878439/);
    assert.match(html, /play\.google\.com\/store\/apps\/details\?id=com\.zuki\.apps\.zulist/);
  });
});
