import { expect, test } from '@playwright/test';

// Expects a review build (SITE_MODE=review).
test.describe('advocates and about', () => {
  test('summary opens, Escape closes it and focus returns', async ({ page }) => {
    await page.goto('/advocates');
    const show = page.getByRole('button', { name: 'Show summary' }).first();
    await show.click();
    await expect(page.getByRole('heading', { level: 2, name: 'Mukund Madekar' })).toBeFocused();
    await expect(page.getByRole('button', { name: 'Close summary' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(show).toBeFocused();
  });

  test('full profile opens with the portrait settled in place', async ({ page }) => {
    await page.goto('/advocates');
    await page.getByRole('link', { name: 'Full profile' }).first().click();
    await expect(page).toHaveURL(/\/advocates\/mukund-madekar$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Mukund Madekar' })).toBeVisible();
    const portrait = page.getByText('Portrait: Mukund Madekar');
    await expect(portrait).toHaveCount(1);
    await page.getByRole('link', { name: 'View profile' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Devika Madekar' })).toBeVisible();
  });

  test('an unknown advocate is not found', async ({ page }) => {
    const response = await page.goto('/advocates/nobody');
    expect(response?.status()).toBe(404);
  });

  test('about shows the firm today table', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { level: 1, name: 'Established in 1963' })).toBeVisible();
    await expect(page.getByRole('rowheader', { name: 'Legal services' })).toBeVisible();
  });
});
