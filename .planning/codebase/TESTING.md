# Testing Strategy & Status

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## Current State

**Automated tests:** None.
- No test runner installed in `package.json` (`vitest`, `jest`, `@vue/test-utils`, `playwright`, `cypress` are absent).
- No `test` script in `package.json`.
- No `tests/`, `__tests__/`, or `*.spec.*` / `*.test.*` files exist in the repository.
- No type checking (`vue-tsc` / TypeScript) or linting (`eslint`) configured.
- No CI workflow (`.github/workflows/`) exists to run build or verification checks automatically.

## Available Verification Commands

From `package.json`:
- `npm run build` — verifies Vite bundling and Vue SFC template/style compilation into `dist/`.
- `npm run dev` — manual visual/interactive testing in browser.
- `npm run preview` — manual verification of the production bundle.

## Highest-Value Testing Gaps

If adding tests later, prioritize in this order:
1. **Interest Calculator Logic (`src/views/tools/IntrestCalculator.vue`):**
   - Extract date-diff calculation (`updateCalculatedTime`), manual time calculation, validation (`hasInvalidValues`), and payload serialization (`reportPayload`) into a pure helper module and unit test with Vitest (leap years, month rollovers, `end <= start`, 1 vs 2 rates, zero/negative values).
   - Mock `fetch` for `Calculate()` and `generatePdf()` (API failure handling, non-PDF response, blob URL lifecycle).
2. **Router & Smoke E2E (Playwright):**
   - `/` renders layout shell and all portfolio sections without runtime console errors (especially checking runtime template compilation warning on the default child route).
   - `/tools/interest-calculator` loads lazily and preserves navbar/theme toggle.
   - Theme toggle persists across reload via `localStorage('theme')`.
   - Mobile drawer opens/closes and navigates cleanly.
3. **Accessibility & Reduced Motion:**
   - Verify `prefers-reduced-motion: reduce` does not leave content hidden or lock scrolling in the intro loader.
   - Verify keyboard navigation and focus states across navbar, drawer, buttons, and calculator form.

---

*Testing analysis: 2026-12-25*
