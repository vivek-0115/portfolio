# Requirements

**Project:** Vivek Kumar — AI/ML Portfolio Redesign  
**Status:** Active (v1.0 Redesign)  
**Last Updated:** 2026-12-25

## Functional Requirements

### FR-1: Data-Driven Content Architecture
- **FR-1.1:** Extract all profile, education, experience, skills, projects, achievements, and contact/social data into `src/data/*.js`.
- **FR-1.2:** Do not include placeholder URLs (`yourusername`, `your-quiz-master-demo.com`, `homeease-demo.com`) anywhere in rendered links. Render repo/demo buttons only when verified URLs are present.
- **FR-1.3:** Conditionally hide unpopulated sections (e.g., `Achievements`) and unwired controls (e.g., `Download CV` button if no PDF exists in `public/`).

### FR-2: Shell, Routing & State
- **FR-2.1:** Remove runtime template string `{ template: "<div></div>" }` from `src/router/index.js` and configure clean SPA routing + `scrollBehavior`.
- **FR-2.2:** Consolidate theme management into a single source of truth (`composables/useTheme.js`) synced with `html.dark`, `localStorage('theme')`, and system preference. Remove unused Pinia dead code (or wire cleanly if shared state is needed).
- **FR-2.3:** Extract shared `composables/useReveal.js` (reveal-once by default) and `composables/useScrollSpy.js` to eliminate duplicated `IntersectionObserver` boilerplate across 7 views.
- **FR-2.4:** Use environment-driven API base URL (`import.meta.env.VITE_API_BASE_URL` with `https://portengine.vercel.app/api` fallback) via `src/services/api.js`.
- **FR-2.5:** Add SPA rewrite configuration (e.g., `vercel.json`) so direct navigation to `/tools/interest-calculator` succeeds.

### FR-3: Intro Loader & Hero Experience
- **FR-3.1:** Replace the 5–10 s blocking intro loader with a short **`≤1.2 s` one-time skippable loader** gated by `sessionStorage`.
- **FR-3.2:** Skip the loader completely under `prefers-reduced-motion: reduce`. Ensure `document.body.style.overflow` is always restored on finish, skip, or unmount, and all GSAP tweens are properly killed on unmount.
- **FR-3.3:** Extract loader logic and styles out of `HomeView.vue` (currently 1,493 lines) into `IntroLoader.vue`.
- **FR-3.4:** Optimize and keep `src/assets/BytesCode.png` (resize for 2× Retina display and convert to WebP, targeting `<100 KB`).
- **FR-3.5:** Wire `Download CV` button to the real PDF once supplied (hide or mark unavailable cleanly if absent).

### FR-4: Portfolio Sections & Contact Flow
- **FR-4.1:** Redesign Hero, About, Skills, Experience, Projects, and Footer with cohesive AI/ML editorial design tokens, strong visual hierarchy, and crisp dark/light parity.
- **FR-4.2:** Clean up unused files (`src/components/AniBox.vue`, `src/assets/vivek.png`) and unused legacy ID CSS rules in `src/style.css`.
- **FR-4.3:** Replace the simulated-only contact form submission with an **honest `mailto:` fallback + one-click copy-email action** (showing real feedback when copied/opened) until a backend endpoint is provided.

### FR-5: Interest Calculator Tool (`/tools/interest-calculator`)
- **FR-5.1:** Rename `IntrestCalculator.vue` → `InterestCalculator.vue` (updating route import).
- **FR-5.2:** Extract pure date-difference, duration, validation, and payload builder helpers into a testable module.
- **FR-5.3:** Fix existing bugs: render `pdfError` in the Detailed panel, separate `v-if` and `v-for` with stable `:key`, render `<iframe>` only when `pdfUrl` is non-empty, add responsive `w-full` sizing, show loading states/disabled states on `Calculate` and `Generate PDF`, and either use or remove `formatMoney()`.
- **FR-5.4:** Preserve full compatibility with existing `portEngine` endpoints (`/api/calculate-interest` and `/api/interest-report`).

## Non-Functional Requirements

### NFR-1: SEO & Indexing
- **NFR-1.1:** Fix favicon MIME type in `index.html` (`type="image/svg+xml"` currently points to `/Logo.png`); optimize favicon asset sizes and add `apple-touch-icon`.
- **NFR-1.2:** Add complete `<title>`, `<meta name="description">`, `theme-color`, Open Graph, Twitter Card, canonical URL, and JSON-LD `Person` structured data.
- **NFR-1.3:** Add `public/robots.txt` and `public/sitemap.xml`.

### NFR-2: Accessibility (WCAG AA Target)
- **NFR-2.1:** Use proper semantic landmarks: `<header>`, `<main>` (single, never nested), `<nav>`, and `<footer>`.
- **NFR-2.2:** Ensure zero duplicate HTML IDs (remove duplicate `id="about"` and `id="skills"`).
- **NFR-2.3:** Remove `aria-hidden="true"` from the wrapper around the hero portrait `<img>` so its `alt` text is accessible.
- **NFR-2.4:** Add `aria-label` to mobile drawer open/close buttons; render non-link contact rows (Location) as `<div>` instead of `<a>`; add `rel="noopener noreferrer"` to all `target="_blank"` links.
- **NFR-2.5:** Maintain visible `:focus-visible` outlines, keyboard accessibility, and readable contrast in both light and dark modes.
- **NFR-2.6:** Respect `prefers-reduced-motion: reduce` across both CSS and JS animations (including the intro loader and particle backdrop).

### NFR-3: Performance
- **NFR-3.1:** Move Google Fonts from CSS `@import url(...)` to `<link rel="preconnect">` + `<link rel="stylesheet">` in `index.html`.
- **NFR-3.2:** Compress hero portrait (`BytesCode.png` currently `3.8 MB` → WebP target `<100 KB`).
- **NFR-3.3:** Clean up all `pointermove`/`pointerleave` listeners and GSAP tweens on unmount.

### NFR-4: Quality & Verification
- **NFR-4.1:** Add unit tests (Vitest) for Interest Calculator pure logic (date math, validation, payload shaping).
- **NFR-4.2:** Keep `npm run build` green at the end of every phase; add basic ESLint config and updated `README.md`.
