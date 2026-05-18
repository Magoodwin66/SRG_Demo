# Test Plan

This test plan documents the current Playwright test cases for the Jupiter Toys demo.

- **JT-001 — should load the home page and show correct title**
  - Verifies that the Jupiter Toys home page can be opened and that the browser title is `Jupiter Toys`.

- **JT-002 — should load the contact page and display all form fields**
  - Verifies that the Contact page opens successfully, the URL ends with `#/contact`, the page title is `Jupiter Toys`, and all expected contact form fields are visible.

- **JT-003 — should complete and submit the contact form**
  - Verifies that the contact form can be filled with valid data, the submit action is available, and that submission keeps the user on the Contact page.

- **JT-004 — should show validation state for missing required fields**
  - Verifies that submitting the contact form with required fields empty causes the required field validation state to appear for `Forename`, `Email`, and `Message`.

- **JT-005 — should show email format validation for invalid email entry**
  - Verifies that submitting the contact form with an invalid email address triggers email-format validation state on the `Email` field.
