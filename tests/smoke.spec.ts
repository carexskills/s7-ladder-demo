import { expect, test } from '@playwright/test';

// @smoke proves the environment is alive: the app answers its health check and serves its home page.
test('health endpoint and home page respond', { tag: '@smoke' }, async ({ page, request }) => {
  expect((await request.get('/api/health')).ok()).toBeTruthy();
  expect((await page.goto('/'))?.ok()).toBeTruthy();
});
