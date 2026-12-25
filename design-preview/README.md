# Design Preview Foundation (React + SEO Static Prerender)

Isolated design-exploration environment for **Vivek Kumar's (`Bytes Code`)** AI/ML-inspired portfolio redesign.  
**Does not modify or overwrite** the original Vue 3 portfolio (`../src/`) or the preserved backup (`../../older+v2/`).

## Stack

- **React 19** + **Vite 7** + **Tailwind CSS v4**
- **Motion** (`motion/react`) for shared animation presets & reduced-motion-safe choreography
- **Lucide React** for bundled SVG icons (zero runtime icon CDN requests)
- **CSS + SVG + Canvas 2D** (no WebGL/Three.js bundle yet — `design-03` is ready for lazy React Three Fiber if selected as the winning direction)
- **Static SEO Prerender** (`scripts/prerender.mjs`) emitting full pre-rendered HTML per route with unique `<title>`, `<meta>`, Open Graph, Twitter Card, JSON-LD `Person`, and a `noindex, nofollow` preview guard

## Structure

```text
design-preview/
├── index.html                           # Entry HTML with pre-hydration theme bootstrap
├── scripts/prerender.mjs                # Static HTML prerenderer for all 5 routes
├── gallery/                             # Comparison gallery page
├── shared/
│   ├── assets/portrait.webp             # Optimized WebP copy of ../src/assets/BytesCode.png
│   ├── data/                            # Real portfolio data (verbatim from original Vue app)
│   ├── styles/                          # Tokens, typography, breakpoints, a11y, base CSS
│   ├── animations/                      # Easings, Motion variants, reduced-motion hook, Canvas particles
│   └── components/                      # PreviewShell, PreviewNav, SeoHead, SkipLink, ContactPanel, etc.
├── design-01-neural-cosmos/             # Deep dark cosmic neural topology (Canvas + SVG)
├── design-02-ml-lab/                    # Crisp research-paper / ML notebook grid (SVG pipeline)
├── design-03-deep-learning-dimension/   # Obsidian layered tensor depth (CSS 3D, R3F-ready slot)
└── design-04-generative-intelligence/   # Adaptive blueprint evolution (token & attention SVG)
```

## Commands

Run from inside `design-preview/`:

```bash
npm install
npm run dev      # Local dev server with instant prototype switching
npm run build    # Client build + SSR bundle + static HTML prerender for all routes
npm run preview  # Serve the prerendered dist/ locally
```

## Routes (All Statically Prerendered)

- `/` — Comparison Gallery
- `/design-01-neural-cosmos` — Neural Cosmos
- `/design-02-ml-lab` — ML Lab
- `/design-03-deep-learning-dimension` — Deep Learning Dimension
- `/design-04-generative-intelligence` — Generative Intelligence

## Data Truthfulness

All portfolio facts come verbatim from the original Vue repository. Unverified items (`Quiz Master` / `HomeEase` repo & demo URLs, X/Twitter handle, CV PDF, achievements) are stored as `null` / `[]` and cleanly omitted from rendered links.
