import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export interface ContactFormData {
  forename: string;
  surname?: string;
  email: string;
  telephone?: string;
  message: string;
}

export class ContactPage extends BasePage {
  readonly url = 'https://jupiter.cloud.planittesting.com/#/contact';
  readonly forenameInput: Locator;
  readonly surnameInput: Locator;
  readonly emailInput: Locator;
  readonly telephoneInput: Locator;
  readonly messageInput: Locator;
  readonly submitLink: Locator;

  constructor(page: Page) {
    super(page);
    this.forenameInput = this.page.locator('#forename');
    this.surnameInput = this.page.locator('#surname');
    this.emailInput = this.page.locator('#email');
    this.telephoneInput = this.page.locator('#telephone');
    this.messageInput = this.page.locator('#message');
    this.submitLink = this.page.getByRole('link', { name: 'Submit' });
  }

  async goto(): Promise<void> {
    await super.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async expectContactFields(): Promise<void> {
    await expect(this.forenameInput).toBeVisible();
    await expect(this.surnameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.telephoneInput).toBeVisible();
    await expect(this.messageInput).toBeVisible();
    await expect(this.submitLink).toBeVisible();
  }

  async fillContactForm(data: ContactFormData): Promise<void> {
    await this.forenameInput.fill(data.forename);
    if (data.surname) await this.surnameInput.fill(data.surname);
    await this.emailInput.fill(data.email);
    if (data.telephone) await this.telephoneInput.fill(data.telephone);
    await this.messageInput.fill(data.message);
  }

  async submit(): Promise<void> {
    await this.submitLink.click();
  }

  async expectFieldInvalid(field: Locator, validationClass: string): Promise<void> {
    await expect(field).toHaveClass(new RegExp(validationClass));
  }

  async expectRequiredFieldValidation(): Promise<void> {
    await this.expectFieldInvalid(this.forenameInput, 'ng-invalid-required');
    await this.expectFieldInvalid(this.emailInput, 'ng-invalid-required');
    await this.expectFieldInvalid(this.messageInput, 'ng-invalid-required');
  }

  async expectEmailFormatValidation(): Promise<void> {
    await this.expectFieldInvalid(this.emailInput, 'ng-invalid-email');
  }
}
