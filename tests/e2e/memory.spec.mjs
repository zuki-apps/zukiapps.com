import { expect, test } from '@playwright/test';

/** Repeats an action and checks that listeners and DOM nodes return to where they started. */
async function measure(page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  return async () => {
    for (let i = 0; i < 3; i++) await cdp.send('HeapProfiler.collectGarbage');
    const { metrics } = await cdp.send('Performance.getMetrics');
    const value = (name) => metrics.find((m) => m.name === name).value;
    return { listeners: value('JSEventListeners'), nodes: value('Nodes'), heapMb: value('JSHeapUsedSize') / 1e6 };
  };
}

async function expectNoLeak(page, action, rounds = 25) {
  const read = await measure(page);
  for (let i = 0; i < 5; i++) await action();
  const before = await read();
  for (let i = 0; i < rounds; i++) await action();
  const after = await read();
  const growth = `before ${JSON.stringify(before)}, after ${JSON.stringify(after)}`;
  expect(after.listeners - before.listeners, growth).toBeLessThan(rounds);
  expect(after.nodes - before.nodes, growth).toBeLessThan(rounds * 10);
  expect(after.heapMb - before.heapMb, growth).toBeLessThan(5);
}

test('language menu', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('button[aria-haspopup="listbox"]').first();
  await expectNoLeak(page, async () => {
    await button.click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.waitForTimeout(20);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toHaveCount(0);
  });
});

test('screenshot viewer', async ({ page }) => {
  await page.goto('/ztl-guard');
  const shot = page.locator('main button:has(img)').first();
  await shot.scrollIntoViewIfNeeded();
  await expectNoLeak(page, async () => {
    await shot.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('moving between pages', async ({ page }) => {
  await page.goto('/ztl-guard');
  await expectNoLeak(
    page,
    async () => {
      await page.locator('a[href="/ztl-guard/privacy"]').first().click();
      await page.waitForURL('**/ztl-guard/privacy');
      await page.goBack();
      await page.waitForURL('**/ztl-guard');
      await expect(page.locator('#download')).toBeVisible();
    },
    15,
  );
});
