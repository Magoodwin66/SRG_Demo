import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/contact.page';

test.describe('Jupiter Toys Contact page', () => {
  test('JT-002 — should load the contact page and display all form fields', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.goto();

    await expect(page).toHaveTitle('Jupiter Toys');
    await expect(page).toHaveURL(/#\/contact$/);
    await contactPage.expectContactFields();
  });

  test('JT-003 — should complete and submit the contact form', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.goto();

    await contactPage.fillContactForm({
      forename: 'Jane',
      surname: 'Doe',
      email: 'jane.doe@example.com',
      telephone: '0412345678',
      message: 'This is a Playwright contact form submission test.',
    });

    await expect(contactPage.submitLink).toBeEnabled();
    await contactPage.submit();

    await expect(page).toHaveURL(/#\/contact$/);
  });

  test('JT-004 — should show validation state for missing required fields', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.goto();

    await contactPage.submit();
    await contactPage.expectRequiredFieldValidation();
  });

  test('JT-005 — should show email format validation for invalid email entry', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.goto();

    await contactPage.fillContactForm({
      forename: 'Jane',
      surname: 'Doe',
      email: 'invalid-email',
      telephone: '0412345678',
      message: 'Testing invalid email validation.',
    });

    await contactPage.submit();
    await contactPage.expectEmailFormatValidation();
  });
});
