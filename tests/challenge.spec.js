// The 7-day challenge, one test a day. Each test starts as test.fixme, which Playwright skips.
// On the day, change test.fixme to test, write the steps, and run: npx playwright test
import { test, expect } from '@playwright/test';
import { ShopPage } from '../pages/ShopPage.js';

test.fixme('day 3: searching for "boots" shows only rain boots', async ({ page }) => {
  // Manual test case: open the shop, type "boots" in search, check that exactly one product shows.
  await page.goto('/');
  // Your steps here
});

test.fixme('day 5: adding two umbrellas makes the cart total ₹998', async ({ page }) => {
  // Convert this manual case: add the Umbrella (₹499), open the cart, set quantity to 2,
  // and check the total. Tip: the total has data-testid="total".
});

test.fixme('day 6: a customer can add the raincoat using the ShopPage class', async ({ page }) => {
  const shop = new ShopPage(page);
  await shop.open();
  // Use shop.addToCart(...) and check that the cart link says Cart (1)
});

test.fixme('day 7: a customer can buy an umbrella from start to finish', async ({ page }) => {
  // Your first end-to-end test: add, go to checkout, fill name and email, agree to the terms,
  // place the order, and check the confirmation shows the customer's name and the amount paid.
});
