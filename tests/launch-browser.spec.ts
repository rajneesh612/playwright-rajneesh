import { test, expect } from '@playwright/test';

test('Launch browser and check title', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Example Domain/);
});

