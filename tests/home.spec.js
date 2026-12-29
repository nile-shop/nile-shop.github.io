const { test, expect } = require('@playwright/test');

test('homepage loads', async ({ page }) => {
  const response = await page.goto('/');
  expect(response.ok()).toBeTruthy();
  await expect(page).toHaveTitle(/.+/);
  await expect(page.locator('body')).toBeVisible();
});
