import type { Page } from '@playwright/test';

export async function ensurePageLoaded(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}
