# WCAG Accessibility Test Lab

This is a single-page sample web app built for testing accessibility checks against common WCAG scenarios.

## Run on localhost:9994

1. Open a terminal in this folder.
2. Run:
   - `npm start`
3. Open:
   - `http://localhost:9994`

This project includes a lightweight Node static server (`server.js`) fixed to port `9994`.

## What you can test

- Semantic landmarks and heading structure
- Skip link and keyboard navigation
- Focus visibility and custom tab widget keyboard support
- Form labels, required fields, validation, and live error messaging
- Table semantics and status announcements (`aria-live` / `role="status"`)
- High-contrast theme toggle
- Media controls and transcript guidance

## Intentional issue mode

Use **Show Intentional Issues** to reveal examples that are deliberately incorrect:

- Missing or empty image alt text
- Low contrast text
- Ambiguous link text ("Click here")
- Form input without a label
- Keyboard trap simulation

These are included so scanners and manual tests can detect failures.

## Automation failures enabled by default

The page includes an always-visible **Automation Failure Zone (Intentional)** with failures commonly caught by tools like axe-core and Lighthouse:

- Missing `alt` on an image
- Form input without label
- Button without accessible name
- Iframe without `title`
- Focusable element inside `aria-hidden`
- Duplicate `id` values

## Fix-ready switch

The code includes a prepared remediation function in `script.js`:

- `applyPreparedAccessibilityFixes()`

It is intentionally disabled by default via:

- `const ENABLE_PREPARED_FIXES = false;`

When you tell me to fix the issues, I can enable this switch and finalize any remaining improvements quickly.
