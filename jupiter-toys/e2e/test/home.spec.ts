import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Jupiter Toys Home', () => {
  test('JT-001 — should load the home page and show correct title', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await expect(page).toHaveTitle('Jupiter Toys');
  });
});
