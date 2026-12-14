import { expect, test } from '@playwright/test';

const bar = '[data-nosnippet][role=region]';

async function open(browser, baseURL, languages, path) {
  const context = await browser.newContext({ baseURL, locale: languages[0] });
  await context.addInitScript((list) => Object.defineProperty(navigator, 'languages', { get: () => list }), languages);
  const page = await context.newPage();
  await page.goto(path);
  return page;
}

for (const [languages, path, href] of [
  [['ar-EG', 'en'], '/ztl-guard', '/ar/ztl-guard'],
  [['iw'], '/ztl-guard/privacy', '/he/ztl-guard/privacy'],
  [['nl', 'fr'], '/', '/fr'],
  [['en-US'], '/de/ztl-guard', '/ztl-guard'],
]) {
  test(`${languages} on ${path} is offered ${href}`, async ({ browser, baseURL }) => {
    const page = await open(browser, baseURL, languages, path);
    await expect(page.locator(`${bar} a`)).toHaveAttribute('href', href);
    // A real click fails if the page background covers the bar.
    await page.locator(`${bar} a`).click();
    await expect(page).toHaveURL(baseURL + (href === '/' ? '' : href));
    await expect(page.locator(bar)).toHaveCount(0);
    await page.context().close();
  });
}

for (const [languages, path] of [
  [['en-US', 'he'], '/ztl-guard'],
  [['he', 'en'], '/roamguard'],
  [['nl'], '/'],
]) {
  test(`${languages} on ${path} gets no bar`, async ({ browser, baseURL }) => {
    const page = await open(browser, baseURL, languages, path);
    await page.waitForLoadState('networkidle');
    await expect(page.locator(bar)).toHaveCount(0);
    await page.context().close();
  });
}

test('stays closed after it is dismissed', async ({ browser, baseURL }) => {
  const page = await open(browser, baseURL, ['he'], '/');
  await page.locator(`${bar} button`).click();
  await expect(page.locator(bar)).toHaveCount(0);
  await page.goto('/ztl-guard');
  await page.waitForLoadState('networkidle');
  await expect(page.locator(bar)).toHaveCount(0);
  await page.context().close();
});
