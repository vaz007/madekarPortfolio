import { expect, test } from '@playwright/test';

test.describe('header', () => {
  test('mega menu opens, closes on Escape and returns focus', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/about');
    const trigger = page.getByRole('button', { name: 'Practice Areas' });
    await trigger.click();
    await expect(page.getByRole('link', { name: 'View the directory' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('mobile sheet opens, navigates and closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const burger = page.getByRole('button', { name: 'Menu' });
    const box = await burger.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
    await burger.click();
    await page.locator('#mobile-menu').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('#mobile-menu')).toHaveCount(0);
  });
});

test('footer keeps the statement and reaches the privacy notice', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('not affiliated with the High Court of Bombay');
  await expect(footer).toContainText('A.Savin');
  await footer.getByRole('link', { name: 'Privacy notice' }).click();
  await expect(page).toHaveURL(/\/legal#privacy$/);
  await expect(page.getByRole('heading', { name: 'Privacy notice' })).toBeInViewport();
});
