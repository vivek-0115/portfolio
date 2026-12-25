# Onboarding Summary

**Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio` (active Git repo, branch `main`, HEAD `f29ee9f`)

## Onboarding Stages

| Stage | Status | Notes |
|-------|--------|-------|
| Codebase Map | Complete | 7 structured docs written under `.planning/codebase/` |
| Docs Ingest | Skipped | Only default Vite template `README.md` exists; no ADRs, PRDs, or SPECs found |
| Project Initialization | Deferred | User chose map + onboarding summary only (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md` not yet created) |
| Onboarding Summary | Complete | This index file |

## Codebase Map Index

- [STACK.md](../codebase/STACK.md) — Vue 3.5, Vite 7, Tailwind CSS v4, Pinia 3, Vue Router 4, GSAP 3.15, Iconify, Heroicons, Google Fonts, static assets
- [INTEGRATIONS.md](../codebase/INTEGRATIONS.md) — Remote `portEngine` FastAPI endpoints (`https://portengine.vercel.app/api/*`), Iconify/Google Fonts CDNs, social links, placeholder targets
- [ARCHITECTURE.md](../codebase/ARCHITECTURE.md) — Single-layout SPA shell (`MainLayout.vue`), stacked landing sections at `/`, lazy tool sub-route `/tools/interest-calculator`, theme & animation flow
- [STRUCTURE.md](../codebase/STRUCTURE.md) — Full directory layout, file line counts, naming conventions, sibling `../portEngine` note
- [CONVENTIONS.md](../codebase/CONVENTIONS.md) — `<script setup>` patterns, CSS utilities, dark mode, reduced-motion handling, formatting differences
- [TESTING.md](../codebase/TESTING.md) — No automated tests/lint/CI yet; available Vite scripts and prioritized testing recommendations
- [CONCERNS.md](../codebase/CONCERNS.md) — Prioritized backlog of bugs, dead/unwired features, performance bottlenecks, duplicated boilerplate, and hygiene items

## Key Highlights Learned

1. **Active App:** `portfolio/` is a clean Vue 3 + Vite + Tailwind v4 SPA (`5,236` lines across source + config files).
2. **External Backend:** Interest Calculator hits `https://portengine.vercel.app/api/calculate-interest` and `/api/interest-report`. Sibling `../portEngine/` locally has no source files and an incomplete `.git/`.
3. **Top Immediate Fixes Identified:**
   - Unwired `Download CV` button (`HomeView.vue:656`) and simulated-only contact form (`ContactView.vue:53-60`)
   - Placeholder URLs (`yourusername`) in `ProjectView.vue`, `ContactView.vue`, and `Footer.vue`
   - Empty `AchievementView.vue` stub linked in the main nav
   - Interest Calculator issues (`pdfError` unrendered, `v-if`+`v-for` without `:key`, unused `formatMoney`, hardcoded API URL, typo `IntrestCalculator.vue`)
   - `3.8 MB` hero portrait (`src/assets/BytesCode.png`) and mandatory 5–10 s blocking intro loader without skip/`prefers-reduced-motion` guard
   - Wrong favicon MIME type in `index.html` (`svg+xml` pointing to `/Logo.png`) and runtime `{ template: "<div></div>" }` in `src/router/index.js`

## Suggested Next Commands

- **`/gsd-new-project`** — Initialize `.planning/PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, and `STATE.md` using this codebase map as context.
- **`/gsd-quick`** — Knock out quick standalone fixes (e.g., favicon MIME type, placeholder URLs, `pdfError` rendering, `rel="noopener noreferrer"`).
- **`/gsd-map-codebase`** — Refresh `.planning/codebase/` after significant refactoring or once the `portEngine` backend is restored.
