# Portfolio Guide (Beginner-Friendly)

Every piece of personal content in this project lives in **`src/data/`** and automatically updates **all four design modes** (`Neural Cosmos`, `Machine Learning Lab`, `Deep Learning Dimension`, and `Generative Intelligence`) plus the intro screen.

---

## 1. Update Your Name, Headline & Biography

Edit **`src/data/profile.ts`**:
- `name`, `firstName`, `lastName`, `brand`, `brandCompact`
- `roleLabel`, `introTagline`, `introSubline`, `headline`
- `shortBio` (used in heroes & SEO descriptions) and `fullBio` (used on the intro screen)
- `aboutCards` (the 4 cards shown in the About section of every mode)

## 2. Update Education & Experience

- **Education:** Edit **`src/data/education.ts`** (`degree`, `institution`, `shortLabel`, `period`, `highlights`).
- **Experience / Journey:** Edit **`src/data/experience.ts`** (`role`, `place`, `duration`, `points`).

## 3. Add or Edit Skills

Edit **`src/data/skills.ts`**:
- Add items to any category's `skills: [...]` array, or add a new object to `skillCategories`.
- `level` must be `'Advanced'` or `'Proficient'` (used by the filter buttons in **Machine Learning Lab**).
- `focusIndex` (0–100) drives the visual progress bars.

## 4. Add a New Project (Shows in All 4 Modes Automatically!)

Open **`src/data/projects.ts`** and append an object to `projects`:

```ts
{
  id: 'my-new-rag-app',
  index: '03',
  title: 'My RAG App',
  tagline: 'Grounded document Q&A system',
  description: 'Short factual description of what it does and how you built it.',
  tech: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL'],
  repoUrl: 'https://github.com/vivek-0115/my-rag-app', // or null if private/pending
  liveUrl: null,                                      // or real deployed URL
  image: null,
}
```

It will immediately appear inside **all four modes** and in the shared **`ProjectDetails`** modal (plus structured JSON-LD data on the next build).

## 5. Update GitHub, LinkedIn & Social Links

Edit **`src/data/social-links.ts`**.  
Any link with `href: null` (like `twitter` currently) is safely hidden until you enter a real URL.

## 6. Add Achievements or Certifications

Edit **`src/data/achievements.ts`** and add entries matching the `AchievementEntry` type in `src/types/portfolio.ts`.  
While the array is empty (`[]`), the Achievements section stays cleanly hidden in every mode.

## 7. Add Your Resume / CV PDF

1. Put your PDF inside **`public/`** (for example: `public/Vivek-Kumar-Resume.pdf`).
2. Open **`src/data/profile.ts`** and change:
   ```ts
   cvUrl: '/Vivek-Kumar-Resume.pdf',
   ```
The **Download Resume (PDF)** button automatically appears in the Contact section of all 4 modes.

## 8. Change Your Portrait Image

Replace **`src/assets/portrait.webp`** with your new optimized WebP image (keep it small, around `720px` wide and `<100 KB`).  
All 4 modes import it automatically via `src/data/profile.ts`.

## 9. Change the Default / Canonical SEO Mode

Open **`src/modes/mode-registry.ts`** and change:

```ts
export const DEFAULT_MODE_ID: ModeId = 'machine-learning-lab'
```

Allowed values: `'neural-cosmos'`, `'machine-learning-lab'`, `'deep-learning-dimension'`, `'generative-intelligence'`.

## 10. Edit Colors, Typography & Animations

- **Shared typography & spacing:** `src/styles/tokens/typography.css`, `src/styles/tokens/tokens.css`, `src/styles/tokens/a11y.css`
- **Per-mode styling:** `src/styles/modes/{neural-cosmos,ml-lab,deep-learning,generative-intelligence,intro}.css`
- **Per-mode animations:**
  - Intro lattice: `src/animations/intro/AwakeningCanvas.tsx`
  - Neural Cosmos: `src/animations/neural-cosmos/NeuralHeroNetwork.tsx`
  - ML Lab: `src/animations/ml-lab/LossCurveChart.tsx`, `PipelineSvg.tsx`
  - Deep Learning 3D: `src/animations/deep-learning/DeepNetwork3D.tsx`
  - Generative Intelligence: `src/animations/generative-intelligence/LatentFieldVisual.tsx`, `AttentionMatrixSvg.tsx`
- **Shared easing & reveal presets:** `src/animations/shared/{easings,variants,useReducedMotion}.ts`

## 11. Edit the Hero Intro & Mode Selection Screen

- Intro staging & copy layout: `src/layouts/intro/PortfolioIntro.tsx`
- 4 mode cards & mini-visuals: `src/layouts/intro/ModeSelection.tsx`

## 12. Run, Test & Build Locally

```bash
npm run dev        # local preview with hot reload
npm run typecheck  # verify zero TypeScript errors
npm test           # run Vitest unit tests
npm run build      # full production build + static SEO prerender + sitemap/robots
npm run preview    # inspect the production dist/ build locally
```

## 13. Check SEO Before Deploying

1. Confirm your production domain in `.env` (`VITE_SITE_URL=https://vivek0115.vercel.app`).
2. Run `npm run build`.
3. Confirm `dist/sitemap.xml`, `dist/robots.txt`, and `<link rel="canonical">` inside `dist/portfolio/machine-learning-lab/index.html` all show your real domain.

## 14. Safe Future Changes

- Never edit `../older+v2/` — it is your clean snapshot of the original Vue 3 portfolio.
- Always run `npm run typecheck && npm test && npm run build` before pushing.
- If a visual tweak fails, `git diff` and `git checkout -- <file>` restore cleanly.
