# Jupiter Toys E2E

This repository contains a Playwright + TypeScript end-to-end test suite for the Jupiter Toys demo site.

## Setup

1. Open a terminal in `jupiter-toys/e2e`
2. Run `npm install`
3. Run `npx playwright install`

## Run tests

- `npm test`

When adding new tests, include a unique test ID in the title using the `JT-xxx` format (for example: `JT-006 — should verify ...`).

The test suite is configured to run on Chromium, Firefox, and WebKit.
