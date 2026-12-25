# Codebase Structure

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## Directory Layout

```text
portfolio/
├── .planning/                  # GSD planning & onboarding artifacts
│   ├── codebase/               # 7-document codebase map
│   └── onboarding/             # Onboarding summary index
├── .vscode/
│   └── extensions.json         # Recommends Vue.volar
├── dist/                       # Production build output (gitignored)
├── node_modules/               # Installed npm packages (gitignored)
├── public/
│   ├── Logo.png                # Favicon asset (183 KB)
│   └── Logo.svg                # Vector logo (267 KB, currently unreferenced)
├── src/
│   ├── assets/
│   │   ├── BytesCode.png       # Hero portrait image (3.8 MB)
│   │   └── vivek.png           # Alternate image (139 KB, unreferenced)
│   ├── components/
│   │   ├── AniBox.vue          # Legacy animated corner button (unused)
│   │   ├── AniButton.vue       # Pill CTA button with shine effect (Download CV)
│   │   ├── Footer.vue          # Site footer, quick links, socials, back-to-top
│   │   └── ParticleField.vue   # Global Canvas 2D interactive particle backdrop
│   ├── router/
│   │   └── index.js            # Vue Router config (history mode, 2 child routes)
│   ├── stores/
│   │   └── index.js            # Pinia store (useMainStore, currently unused)
│   ├── views/
│   │   ├── tools/
│   │   │   └── IntrestCalculator.vue  # External API interest calculator + PDF preview
│   │   ├── AboutView.vue       # Sticky-aside narrative + 4 cards + chips
│   │   ├── AchievementView.vue # Empty placeholder section
│   │   ├── ContactView.vue     # Contact channels + socials + client-side form
│   │   ├── ExperienceView.vue  # Alternating vertical timeline
│   │   ├── HomeView.vue        # Fullscreen GSAP intro loader + hero section
│   │   ├── MainLayout.vue      # Root layout shell, navbar, drawer, theme switcher
│   │   ├── ProjectView.vue     # Featured project showcase cards
│   │   ├── SkillView.vue       # Marquee + 7 domain cards w/ proficiency bars
│   │   └── ToolsView.vue       # Tool launcher + coming soon card
│   ├── App.vue                 # Root <RouterView /> wrapper
│   ├── main.js                 # App bootstrap (Pinia + Router + style.css)
│   └── style.css               # Fonts, CSS vars, Tailwind v4, global/legacy styles
├── .gitignore
├── index.html                  # SPA entry HTML + pre-mount dark mode script
├── package-lock.json
├── package.json
├── README.md                   # Default Vite + Vue template README
└── vite.config.js              # Vite plugins (vue, tailwindcss)
```

## Key Files & Line Counts

| File | Lines | Role |
|------|------:|------|
| `src/views/HomeView.vue` | 1493 | Intro loader, hero layout, orb portrait, animations |
| `src/views/tools/IntrestCalculator.vue` | 585 | Interest calculator UI, `portEngine` API integration, PDF viewer |
| `src/views/SkillView.vue` | 430 | Skills marquee, 7 tilt cards, proficiency bars |
| `src/views/AboutView.vue` | 347 | Sticky summary aside, 4 profile cards, arsenal chips |
| `src/views/ProjectView.vue` | 321 | Project showcase cards (`Quiz Master`, `HomeEase`) |
| `src/views/MainLayout.vue` | 309 | Navbar, mobile drawer, scroll spy, theme toggle, section layout |
| `src/views/ContactView.vue` | 303 | Channels, socials, simulated contact form |
| `src/views/ExperienceView.vue` | 246 | Alternating timeline (`2023–Present`, `2024–Present`, `2025–Present`) |
| `src/style.css` | 243 | Fonts, dark mode tokens, border utilities, legacy CSS rules |
| `src/views/ToolsView.vue` | 225 | Tool launcher grid and workshop placeholder |
| `src/components/Footer.vue` | 193 | Footer navigation, emails, socials, scroll-to-top |
| `src/components/ParticleField.vue` | 192 | Canvas 2D animated particle network |
| `src/components/AniBox.vue` | 126 | Unused corner-bracket button component |
| `src/components/AniButton.vue` | 113 | Primary pill CTA button component |
| `src/router/index.js` | 28 | Route definitions |
| `index.html` | 24 | Entry HTML and theme bootstrap |
| `src/views/AchievementView.vue` | 16 | Empty placeholder section |
| `src/stores/index.js` | 15 | Pinia store definition |
| `src/main.js` | 13 | Vue app initialization |
| `vite.config.js` | 11 | Vite config |
| `src/App.vue` | 3 | Root `<RouterView />` |

## Naming & Placement Conventions

- **Views (`src/views/*.vue`):** Full-page sections and layout (`MainLayout.vue`, `*View.vue`).
- **Sub-route tools (`src/views/tools/*.vue`):** Currently contains `IntrestCalculator.vue` (note spelling typo `Intrest`).
- **Reusable UI (`src/components/*.vue`):** Shared components (`AniButton.vue`, `Footer.vue`, `ParticleField.vue`, unused `AniBox.vue`).
- **Singleton config:** `src/router/index.js`, `src/stores/index.js`.
- **Where to add new portfolio sections:** Create `src/views/<Name>View.vue`, import in `MainLayout.vue`, add to `navItems` and `<main>` section list.
- **Where to add new tools:** Create `src/views/tools/<ToolName>.vue`, register lazy child route in `src/router/index.js`, and add launcher entry to `topics` in `src/views/ToolsView.vue`.

## Sibling Workspace Context

- `../portEngine/` exists in the parent directory `/Users/bytescode/Vivek-BytesCode/` but currently contains no source files — only `.venv/`, an empty `__pycache__/`, and an incomplete `.git/` directory (missing `HEAD`). The live API is accessed remotely via `https://portengine.vercel.app`.

---

*Structure analysis: 2026-12-25*
