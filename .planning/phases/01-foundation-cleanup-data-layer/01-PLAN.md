# Phase 1 Plan — Foundation, Cleanup & Data Layer

**Phase:** 1 of 6  
**Mode:** Tracer-first vertical slice, zero new dependencies  
**Goal:** Establish a clean, verified data layer, shared composables, env-driven API client, fixed router/favicon/SPA config, and dead-code cleanup — keeping the existing UI working and `npm run build` green.

---

## Wave 1 — Tracer Slice (Data + Config + Router + Build Verification)

### Task 1.1: Create Verified Data Layer (`src/data/*.js`)
- **Reversibility:** `two-way`
- **Requirements:** `FR-1.1`, `FR-1.2`, `FR-1.3`
- **Files to create:**
  - `src/data/profile.js` — name (`Vivek Kumar`), brand (`Bytes Code` / `BytesCode`), location (`Patna, Bihar · India`, `Remote-friendly`), status (`Open to work`), education (`BS Data Science & ML, IIT Madras`), bio copy, typing roles, hero chips, `cvUrl: null`, emails, phone, WhatsApp, verified socials (`github`, `linkedin`, `leetcode`, `kaggle`, `youtube`), `twitter: null`
  - `src/data/about.js` — 4 verified cards (`Who I Am`, `What I Do`, `Current Focus`, `Goal`) and `arsenal` chips
  - `src/data/experience.js` — 3 verified timeline entries verbatim from `ExperienceView.vue`
  - `src/data/skills.js` — 7 verified categories + `marqueeItems` verbatim from `SkillView.vue`
  - `src/data/projects.js` — `Quiz Master` and `HomeEase` verbatim from `ProjectView.vue`, with `repoUrl: null`, `liveUrl: null`, `image: null`
  - `src/data/achievements.js` — exports `achievements = []` (empty until owner provides real entries)
  - `src/data/tools.js` — `topics` (`interest-calculator`) and `comingSoon` items verbatim from `ToolsView.vue`
- **Verification:** `grep -rn "yourusername\|your-quiz-master-demo\|homeease-demo" src/data/` returns zero matches.

### Task 1.2: Create Env-Driven API Service & Config Files
- **Reversibility:** `two-way`
- **Requirements:** `FR-2.4`, `FR-2.5`, `NFR-1.1`
- **Files to create / edit:**
  - Create `.env.example` with `VITE_API_BASE_URL=https://portengine.vercel.app/api`
  - Create `src/services/api.js` exporting `API_BASE_URL` (`import.meta.env.VITE_API_BASE_URL || 'https://portengine.vercel.app/api'`) and typed-shape helper functions `calculateInterest(payload)` and `generateInterestReport(calculationId)`
  - Create `vercel.json` with SPA rewrite `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
  - Edit `index.html:5` to fix favicon MIME type: `<link rel="icon" type="image/png" href="/Logo.png" />`
- **Verification:** `IntrestCalculator.vue` is wired to `calculateInterest` / `generateInterestReport` OR confirmed ready for swap (wire it now so `FR-2.4` is live end-to-end as the tracer slice!).

### Task 1.3: Fix Router Configuration (`src/router/index.js`)
- **Reversibility:** `two-way`
- **Requirements:** `FR-2.1`
- **Files to edit:**
  - `src/router/index.js` — replace `{ template: "<div></div>" }` with render-function stub `component: { render: () => null }` (zero runtime template compiler needed), add `scrollBehavior(to, _from, savedPosition)` handling hash anchors, saved position, and top-of-page fallback.
- **Verification:** Zero occurrences of `template:` in `src/router/index.js`; `npm run build` passes cleanly.

---

## Wave 2 — Shared Composables & Adoption

### Task 2.1: Create Pure Composables (`src/composables/*.js`)
- **Reversibility:** `two-way`
- **Requirements:** `FR-2.2`, `FR-2.3`
- **Files to create:**
  - `src/composables/useTheme.js` — singleton module-level `theme` ref synced with `document.documentElement.classList.toggle('dark', ...)`, `localStorage('theme')`, and `prefers-color-scheme: dark` listener (properly cleaned up via ref-count or `onMounted`/`onBeforeUnmount` inside layout consumer).
  - `src/composables/useReveal.js` — accepts a section template ref (`targetRef`) and optional `{ once = true, threshold = 0.12, rootMargin = '0px 0px -6% 0px' }`, observes `.reveal, .reveal-left, .reveal-right, .reveal-scale, [data-reveal]` within `targetRef.value`, falls back to immediately visible when `IntersectionObserver` is unavailable or `prefers-reduced-motion: reduce`, disconnects cleanly on unmount.
  - `src/composables/useScrollSpy.js` — tracks `scrollProgress` (0–100) and `activeSection` for given `sectionIds`, attaches passive scroll listener in `onMounted`, cleans up in `onBeforeUnmount`.
- **Verification:** Clean ESM imports; zero global `document.querySelectorAll` calls inside composables.

### Task 2.2: Wire Composables & Data Modules into Existing Shell/Views (Minimal Visual Churn)
- **Reversibility:** `two-way`
- **Requirements:** `FR-1.1–1.3`, `FR-2.2`, `FR-2.3`
- **Files to edit:**
  - `src/views/MainLayout.vue` — remove unused `useMainStore` import/call; consume `useTheme()` and `useScrollSpy(sectionIds)`; filter `Achievements` nav item out when `achievements.length === 0` and only render `<Achievement />` when populated.
  - `src/views/AboutView.vue`, `SkillView.vue`, `ExperienceView.vue`, `ProjectView.vue`, `ToolsView.vue`, `ContactView.vue`, `src/components/Footer.vue` — import data from `src/data/*.js` and replace duplicated `IntersectionObserver` setup with `useReveal(sectionRef)`.
  - `src/views/HomeView.vue` — import profile/hero data from `src/data/profile.js` (leave loader refactor for Phase 3).
  - `src/views/ProjectView.vue`, `ContactView.vue`, `Footer.vue` — guard links with `v-if="project.repoUrl"` / `v-if="project.liveUrl"` / `v-if="social.href"` so zero placeholder URLs render.
- **Note:** Keep existing visual layout & CSS intact; visual redesign happens in Phases 2–4.

---

## Wave 3 — Dead Code & Asset Cleanup + Final Verification

### Task 3.1: Remove Confirmed Dead Files & Legacy CSS
- **Reversibility:** `two-way` (recoverable via Git)
- **Requirements:** `FR-4.2`
- **Actions:**
  - Delete `src/components/AniBox.vue`
  - Delete `src/assets/vivek.png`
  - Remove dead store file `src/stores/index.js` (keep `pinia` installed & registered in `src/main.js` per Context decision #2 — no dependency removal)
  - Trim `src/style.css`: remove unused `@import` for `Marck Script`, `.marck-script-regular`, `#timeline`, `#article`, `#card-holder`, `#exp-card`, and `.diamond` rules; keep all active tokens, Tailwind v4 import, `@custom-variant dark`, `Bonheur Royale`, `Space Grotesk`, and `.border-*` utilities.
- **Verification:**
  - `grep -rn "AniBox\|vivek\.png\|stores/index\|useMainStore\|marck-script\|yourusername\|your-quiz-master-demo\|homeease-demo" src/ index.html` returns zero matches.
  - `npm run build` exits with code `0` and produces clean `dist/`.
  - `git diff --stat` confirms only intended Phase 1 files were touched and `package.json` / `package-lock.json` are untouched.

---

## Phase 1 Verification Checklist

- [ ] Zero new dependencies added (`package.json` & `package-lock.json` unchanged)
- [ ] Zero placeholder URLs rendered anywhere in `src/`
- [ ] Zero runtime `template:` strings in `src/router/index.js`
- [ ] `index.html` favicon MIME type matches `/Logo.png` (`image/png`)
- [ ] `vercel.json` and `.env.example` exist
- [ ] `src/data/*.js`, `src/composables/*.js`, and `src/services/api.js` created and wired
- [ ] Dead `AniBox.vue`, `vivek.png`, `src/stores/index.js`, and legacy CSS removed
- [ ] `npm run build` succeeds cleanly
- [ ] `STATE.md` updated upon completion
