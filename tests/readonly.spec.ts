import { expect, test } from '@playwright/test';

// @readonly never writes: GET requests only. It is the only tag allowed on prod-sim.
test('home page can be read without creating data', { tag: '@readonly' }, async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('body')).toBeVisible();
});
