# Project State

**Project:** Vivek Kumar — Unified Four-Mode Dynamic AI/ML Portfolio  
**Repository:** `/Users/bytescode/Vivek-BytesCode/portfolio`  
**Version:** `2.0.0`  
**Last Updated:** 2026-12-25

## Current Status

- **Complete & Verified:** All 4 modes + Intro/Mode Selection + Interest Calculator + SEO prerender + documentation (`README.md`, `PORTFOLIO-GUIDE.md`) built and verified.
- **Checks Executed & Passed:**
  - `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
  - `npm test` (`vitest run`): **PASS** (5/5 tests)
  - `npm run build` (`typecheck + vite build + build:ssr + prerender.mjs`): **PASS** (all 6 routes statically prerendered)
  - Live Browser QA (`http://127.0.0.1:4173/`): **PASS** (8/8 checks, 0 console/hydration errors, 0 failed network requests; mobile calculator icon `aria-label` fix applied & rebuilt)
  - Placeholder scan (`yourusername`, `your-quiz-master-demo`, `homeease-demo`): **ZERO_PLACEHOLDERS**
  - Backup `../older+v2/` original source files intact

## Production URLs (Live Local Preview)

- Intro & Mode Selection: `http://127.0.0.1:4173/`
- Neural Cosmos: `http://127.0.0.1:4173/portfolio/neural-cosmos`
- Machine Learning Lab *(primary canonical)*: `http://127.0.0.1:4173/portfolio/machine-learning-lab`
- Deep Learning Dimension: `http://127.0.0.1:4173/portfolio/deep-learning-dimension`
- Generative Intelligence: `http://127.0.0.1:4173/portfolio/generative-intelligence`
- Interest Calculator: `http://127.0.0.1:4173/tools/interest-calculator`

## Owner Next Steps Before Public Launch

1. Set real `VITE_SITE_URL` in `.env` / Vercel project settings and re-run `npm run build`.
2. Fill optional `null` fields in `src/data/` when ready (`projects.ts` repo/live URLs & screenshots, `profile.ts` `cvUrl`, `social-links.ts` `twitter`, `achievements.ts`).
3. Note: `npm install` reported `9` audit advisories in dev/build dependencies — run `npm audit` separately before public deployment if you want to triage them.
