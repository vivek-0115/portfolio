# Phase 1 Context — Foundation, Cleanup & Data Layer

**Phase:** 1 of 6  
**Date:** 2026-12-25  
**Requirements Covered:** `FR-1.1–1.3`, `FR-2.1–2.5`, `FR-4.2`, `NFR-1.1`

## Locked Decisions

### Inherited Project Decisions
- Keep **Vue 3.5 + Vite 7 + Tailwind CSS v4 + GSAP 3.15** (no framework migration).
- Intro loader direction (Phase 3): `≤1.2 s` one-time skippable loader (`sessionStorage` + `prefers-reduced-motion` safe).
- Contact flow direction (Phase 4): honest `mailto:` fallback + copy-email action.
- Hero portrait direction (Phase 3): optimize and keep `src/assets/BytesCode.png` (resize + convert to WebP).
- Data truthfulness: never invent repo URLs, live demos, metrics, achievements, social handles, or resume files.

### Phase 1 Discussed Decisions
1. **Dead code & unused assets:**
   - Delete `src/components/AniBox.vue` (unused legacy component).
   - Delete `src/assets/vivek.png` (unused image; `BytesCode.png` is the chosen hero portrait).
   - Remove confirmed-unused legacy CSS rules in `src/style.css`: `#timeline`, `#article`, `#card-holder`, `#exp-card`, `.diamond`, and `.marck-script-regular` (+ its Google Font import).
   - Store unverified URLs (`Quiz Master` repo/demo, `HomeEase` repo/demo, X/Twitter handle, CV PDF path) as `null` in `src/data/*.js`.
2. **State & composables:**
   - Use pure composables (`src/composables/useTheme.js`, `src/composables/useReveal.js`, `src/composables/useScrollSpy.js`) as the single source of truth.
   - Remove dead `useMainStore` import/call from `MainLayout.vue` and unused `src/stores/index.js` (keep `pinia` installed in `package.json` and registered in `main.js` — no dependency changes).
3. **Dependencies & tooling:**
   - **Zero new dependencies in Phase 1** (defer Vitest and ESLint installs to Phases 5–6).
4. **Deployment config:**
   - Create `vercel.json` with SPA history-mode rewrite (`/(.*) → /index.html`), matching the existing Vercel-hosted `portEngine` backend.

## Verified Evidence from Codebase Scout
- Confirmed **zero references** in `src/` to `#timeline`, `#article`, `#card-holder`, `#exp-card`, `.diamond`, or `.marck-script-regular`. (Class selectors `.exp-timeline` / `.exp-card` in `ExperienceView.vue` are scoped locally and unaffected.)
- Confirmed **zero references** to `AniBox.vue` or `src/assets/vivek.png`.
- Confirmed `useMainStore` is imported in `MainLayout.vue:3` and instantiated at line `20`, never read.
- Confirmed `src/router/index.js:16` uses `{ template: "<div></div>" }`.
- Confirmed `index.html:5` links `/Logo.png` with `type="image/svg+xml"`.

## Deferred to Later Phases
- Visual redesign of Header/Footer/Drawer/tokens & font `<link>` migration → **Phase 2**
- `BytesCode.png` WebP optimization & `IntroLoader.vue` extraction → **Phase 3**
- `ProjectView` / `AchievementView` / `ContactView` UI redesign → **Phase 4**
- `IntrestCalculator.vue` rename, bug fixes, pure helpers & Vitest → **Phase 5**
- Full SEO tags, `robots.txt`, `sitemap.xml`, ESLint & final QA → **Phase 6**
