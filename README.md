# Vivek Kumar — Four-Mode Dynamic AI/ML Portfolio

A unified **React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + Motion** personal portfolio offering **one centralized data layer** rendered through a unique **Intro & Mode Selection** experience and **four distinct, complete visual worlds**:

1. **Neural Cosmos** (`/portfolio/neural-cosmos`) — Deep dark neural topology with Canvas 2D sequential node illumination and traveling signal pulses.
2. **Machine Learning Lab** (`/portfolio/machine-learning-lab`) — *(Default & primary SEO canonical mode)* Crisp research-paper grid, representative animated learning curves (explicitly non-benchmark), interactive 4-stage pipeline, and filterable skills table.
3. **Deep Learning Dimension** (`/portfolio/deep-learning-dimension`) — Obsidian studio featuring a lazy-loaded 3D-projected neural network (`Input → Hidden 1 → Hidden 2 → Output`) with zero heavy WebGL bloat.
4. **Generative Intelligence** (`/portfolio/generative-intelligence`) — Adaptive warm-paper ↔ charcoal editorial design with evolving gradient fields, morphing SVG latent-space geometry, and an interactive self-attention matrix.

Plus the ported **`/tools/interest-calculator`** utility connected to the external `portEngine` FastAPI backend.

> **Preservation:** The original Vue 3 portfolio snapshot lives untouched in `../older+v2/`, and the Phase 2 exploration prototypes remain in `design-preview/`.

---

## Architecture Overview

```text
src/
├── types/                  # TypeScript interfaces (portfolio.ts, design-mode.ts)
├── data/                   # Single source of truth (profile, education, experience, skills, projects, achievements, social-links, tools, navigation)
├── modes/mode-registry.ts  # Global mode config & default SEO canonical mode (machine-learning-lab)
├── context/ModeContext.tsx # URL routing, localStorage persistence, active section & open project preservation across mode switches
├── components/shared/      # PortfolioNavigation, ModeSwitcher, ProjectDetails modal, ContactSection, PortfolioFooter, SeoHead, SkipLink, ErrorBoundary
├── layouts/
│   ├── intro/              # 5th experience: PortfolioIntro + ModeSelection
│   └── modes/              # Lazy-loaded mode layouts (01–04)
├── animations/             # Dedicated engines for intro + each mode + shared easings/variants/reduced-motion hook
├── pages/                  # InterestCalculatorPage.tsx
├── services/               # interestApi.ts (VITE_API_BASE_URL)
├── utils/                  # interest.ts (pure math/date/validation helpers, Vitest-tested)
├── styles/                 # Shared tokens + per-mode theme CSS
└── assets/                 # Optimized portrait.webp (40.44 kB)
```

---

## Tech Stack

- **UI:** React `19` + TypeScript `5` (strict mode)
- **Bundler / SSR:** Vite `7` + custom static prerenderer (`scripts/prerender.mjs`)
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/vite`) + per-mode CSS tokens
- **Motion:** `motion` (`motion/react`) + GPU-accelerated CSS + Canvas 2D + SVG
- **Icons:** `lucide-react` (bundled SVGs, zero icon CDN requests)
- **Tests:** `vitest` (unit tests for pure Interest Calculator logic)

---

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server
npm run typecheck    # Run strict TypeScript check (tsc --noEmit)
npm test             # Run Vitest unit tests
npm run build        # Typecheck + client build + SSR bundle + static SEO prerender + sitemap/robots
npm run preview      # Serve the prerendered dist/ build locally
```

---

## Environment Variables

Copy `.env.example` to `.env` and set your real values:

```env
VITE_SITE_URL=https://vivek0115.vercel.app
VITE_API_BASE_URL=https://portengine.vercel.app/api
```

- `VITE_SITE_URL` powers `<link rel="canonical">`, `og:url`, JSON-LD URLs, `robots.txt`, and `sitemap.xml`. Defaults to `https://vivek0115.vercel.app`.
- `VITE_API_BASE_URL` configures the external FastAPI backend used by `/tools/interest-calculator`.

---

## Routing & Mode Persistence

| Route | Behavior |
|-------|----------|
| `/` | Unique AI intro + 4-mode selection (shows **Continue in [Last Mode]** for returning visitors) |
| `/portfolio/neural-cosmos` | Neural Cosmos mode |
| `/portfolio/machine-learning-lab` | Machine Learning Lab mode *(primary canonical SEO URL)* |
| `/portfolio/deep-learning-dimension` | Deep Learning Dimension mode |
| `/portfolio/generative-intelligence` | Generative Intelligence mode |
| `/tools/interest-calculator` | Interest Calculator utility |

- Explicit shared URLs always override `localStorage('portfolio:lastMode')`.
- Switching modes via the navbar **ModeSwitcher** preserves the open project dialog and active section without reloading or replaying the intro.
- `vercel.json` provides history-mode SPA rewrites for direct route loads and refreshes.

---

## SEO Strategy

- All routes are **statically prerendered** into crawlable HTML at build time (`scripts/prerender.mjs`).
- To avoid duplicate-content dilution across the four visual modes rendering identical content, all portfolio routes emit `<link rel="canonical">` pointing to **`/portfolio/machine-learning-lab`** (`DEFAULT_MODE_ID` in `src/modes/mode-registry.ts`).
- Includes unique titles, descriptions, Open Graph/Twitter metadata, `robots.txt`, `sitemap.xml`, `<noscript>` fallback, and Schema.org JSON-LD (`Person`, `WebSite`, `CreativeWork`) using only verified portfolio facts.
- *Note: SEO best practices improve crawlability and structure but do not guarantee search rankings or indexing timing.*

---

## Deployment

Deploy directly to **Vercel** (recommended):
1. Connect the repository and set `VITE_SITE_URL` and `VITE_API_BASE_URL` in Project Settings → Environment Variables.
2. Build command: `npm run build` · Output directory: `dist`.
3. `vercel.json` handles SPA rewrites automatically.

For beginner-friendly instructions on editing content, projects, modes, animations, and SEO, see **[PORTFOLIO-GUIDE.md](./PORTFOLIO-GUIDE.md)**.
