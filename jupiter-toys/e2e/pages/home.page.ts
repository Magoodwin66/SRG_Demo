import { BasePage } from './base.page';
import type { Page } from '@playwright/test';

export class HomePage extends BasePage {
  private readonly url = 'https://jupiter.cloud.planittesting.com/#/';

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(this.url);
  }
}
