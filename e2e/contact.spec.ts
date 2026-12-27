import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Run against the review build (npm run start:review).
test.describe('contact page', () => {
  test('has one heading, the card and no accessibility violations', async ({ page }) => {
    await page.goto('/contact');

    await expect(page.getByRole('heading', { level: 1, name: 'Contact' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Contact details' })).toBeVisible();
    await page.waitForTimeout(2000);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('closes and opens the card, and never scrolls sideways', async ({ page }) => {
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/contact');
      await page.waitForTimeout(2000);
      await page.getByRole('button', { name: 'Close card' }).click();
      await page.getByRole('button', { name: 'Open card' }).click();
      await expect(page.getByRole('button', { name: 'Save contact' })).toBeVisible();

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, `width ${width}`).toBeLessThanOrEqual(0);
    }
  });

  test('does not load Calendly', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));

    await page.goto('/contact');
    await page.waitForLoadState('networkidle');

    expect(requests.filter((url) => url.includes('calendly'))).toEqual([]);
  });
});
