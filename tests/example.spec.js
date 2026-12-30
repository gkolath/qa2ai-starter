import { test, expect } from '@playwright/test';

test('the shop greets visitors', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Gear for rainy days' })).toBeVisible();
});
