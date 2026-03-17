import { test, expect } from '@playwright/test';

test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
  test('navbar is visible with links', async ({ page }) => {
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
    const links = nav.locator('a');
    await expect(links.first()).toBeVisible();
  });
});
