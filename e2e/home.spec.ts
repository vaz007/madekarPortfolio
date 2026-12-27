import { expect, test } from '@playwright/test';

test.describe('home', () => {
  test('serves the hero text without script', async ({ request }) => {
    const html = await (await request.get('/')).text();
    for (const line of ['ESTABLISHED 1963', 'Madekar', 'Civil Litigation', 'Practising before the Bombay High Court']) {
      expect(html).toContain(line);
    }
  });

  test('has no horizontal scroll and one h1 at every preview width', async ({ page }) => {
    for (const width of [375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `width ${width}`).toBeLessThanOrEqual(width);
    }
  });

  test('shows the walking advocate and no motion buttons', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.walk svg')).toBeVisible();
    await expect(page.getByText('Justice served.')).toHaveCSS('opacity', '1', { timeout: 20_000 });
    await expect(page.getByRole('button', { name: /motion/i })).toHaveCount(0);
  });
});
