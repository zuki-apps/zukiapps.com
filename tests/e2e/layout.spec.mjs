import { expect, test } from '@playwright/test';
import { LOCALES, pagesFor } from './pages.mjs';

/** Text that sticks out of the screen, even where the page hides its sideways scroll. */
function findOverflow() {
  const width = document.documentElement.clientWidth;
  const bad = [];
  if (document.documentElement.scrollWidth > width + 1) bad.push(`page scrolls sideways: ${document.documentElement.scrollWidth}px`);
  const inScroller = (el) => {
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/auto|scroll/.test(s.overflowX) || p.getAttribute('aria-hidden') === 'true' || p.classList.contains('sr-only')) return true;
    }
    return false;
  };
  for (const el of document.querySelectorAll('body *')) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    if (box.width && (box.right > width + 1 || box.left < -1) && !inScroller(el)) {
      bad.push(`<${el.tagName.toLowerCase()}> "${el.textContent.trim().slice(0, 50)}" ${Math.round(box.left)}..${Math.round(box.right)} of ${width}`);
    }
  }
  if (bad.length) {
    // Name the widest element that sticks out and has no child sticking out further: usually the real cause.
    const leaves = [...document.querySelectorAll('body *')].filter((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || r.right <= width + 1 || inScroller(el)) return false;
      return ![...el.children].some((c) => c.getBoundingClientRect().right >= r.right - 1);
    });
    for (const el of leaves.slice(0, 2)) {
      const r = el.getBoundingClientRect();
      bad.push(`cause? <${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 80)}"> ${Math.round(r.left)}..${Math.round(r.right)}`);
    }
  }
  return bad.slice(0, 6);
}

for (const locale of LOCALES) {
  for (const width of [320, 1280]) {
    test(`no overflow: ${locale} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      const paths = pagesFor(locale);
      expect(paths.length).toBeGreaterThan(50);
      const failures = {};
      for (const path of paths) {
        await page.goto(path, { waitUntil: 'domcontentloaded' });
        const bad = await page.evaluate(findOverflow);
        if (bad.length) failures[path] = bad;
      }
      expect(failures).toEqual({});
    });
  }
}

for (const locale of ['he', 'ar']) {
  test(`right-to-left layout: ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const failures = {};
    for (const path of pagesFor(locale)) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      const bad = await page.evaluate(() => {
        const out = [];
        if (document.documentElement.dir !== 'rtl') out.push('html is not rtl');
        for (const el of document.querySelectorAll('main p, main h1, main h2, main h3, main li')) {
          const s = getComputedStyle(el);
          if (s.direction === 'rtl' && s.textAlign === 'left' && /[֐-ۿ]{3}/.test(el.textContent)) out.push(`left-aligned: ${el.textContent.slice(0, 40)}`);
        }
        for (const el of document.querySelectorAll('.flex-row-reverse')) out.push(`row reversed twice: ${el.textContent.slice(0, 40)}`);
        for (const el of document.querySelectorAll('main svg.lucide-arrow-left')) {
          if (getComputedStyle(el).transform === 'none') out.push('back arrow points the wrong way');
        }
        const floating = [...document.querySelectorAll('body *')].filter((el) => {
          const s = getComputedStyle(el);
          return s.position === 'fixed' && s.visibility !== 'hidden' && el.querySelector('a, button, svg') && el.getBoundingClientRect().width < innerWidth / 2;
        });
        for (const a of floating) {
          for (const b of floating) {
            const [x, y] = [a.getBoundingClientRect(), b.getBoundingClientRect()];
            if (a !== b && !a.contains(b) && !b.contains(a) && x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom) {
              out.push(`floating buttons overlap: ${a.textContent.trim().slice(0, 20) || a.className.slice(0, 40)}`);
            }
          }
        }
        return out.slice(0, 4);
      });
      if (bad.length) failures[path] = bad;
    }
    expect(failures).toEqual({});
  });
}

for (const path of ['/', '/he', '/ar']) {
  test(`home carousel moves: ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.locator('[aria-roledescription="carousel"], .min-h-\\[200px\\]').first().scrollIntoViewIfNeeded();
    const carousel = page.locator('[aria-roledescription="carousel"]');
    const slideInView = () =>
      carousel.evaluate((el) => {
        const slides = [...el.querySelectorAll('[data-slide]')];
        const mid = slides[0].parentElement.parentElement.getBoundingClientRect();
        return slides.findIndex((s) => Math.abs(s.getBoundingClientRect().left - mid.left) < 5);
      });
    const dots = carousel.locator('button[aria-label]').filter({ has: page.locator('span[aria-hidden]') });
    // Dots are a sliding window (at most 7) around a random start slide: read the slide number from the label.
    const slideOf = (label) => Number(label.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).match(/\d+/)[0]) - 1;
    // Wait until the carousel has jumped to its random start slide, so the dots no longer change under the click.
    const settled = async () => {
      const current = await carousel.locator('button[aria-current="true"]').getAttribute('aria-label').catch(() => null);
      return current !== null && slideOf(current) === (await slideInView());
    };
    await expect.poll(settled, { timeout: 10_000 }).toBe(true);
    for (const pick of ['last', 'first']) {
      const label = await (pick === 'last' ? dots.last() : dots.first()).getAttribute('aria-label');
      await carousel.locator(`button[aria-label="${label}"]`).click();
      await expect.poll(slideInView).toBe(slideOf(label));
      await page.waitForTimeout(700);
      await expect(carousel.locator(`button[aria-label="${label}"]`)).toHaveAttribute('aria-current', 'true');
    }
  });
}
