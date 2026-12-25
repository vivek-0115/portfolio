# Technology Stack

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## Languages

**Primary:**
- JavaScript (ES Modules, `"type": "module"` in `package.json`) — application entry, routing, state store, component logic
- Vue Single File Components (`.vue`, `<script setup>`) — UI views and components
- CSS (Tailwind CSS v4 + scoped SFC styles + global CSS custom properties) — styling, theming, animations
- HTML5 (`index.html`) — SPA shell and pre-hydration theme script

**Secondary:**
- None in this repo (Python backend `portEngine` is deployed externally; local sibling folder `../portEngine` has no source files).

## Runtime

**Environment:**
- Browser (modern ES module support, `localStorage`, `matchMedia`, `IntersectionObserver`, Canvas 2D, `fetch`, Blob/Object URLs)
- Build tooling via Node.js + Vite

**Package Manager:**
- npm (`package-lock.json` present)

## Frameworks

**Core:**
- Vue `^3.5.24` (`vue`) — UI framework using Composition API (`<script setup>`)
- Vue Router `^4.6.3` (`vue-router`) — HTML5 history-mode SPA routing (`createWebHistory()`)
- Pinia `^3.0.4` (`pinia`) — state management (registered in `src/main.js`, minimal store currently unused)

**UI & Styling:**
- Tailwind CSS `^4.1.17` (`tailwindcss`) with Vite plugin `@tailwindcss/vite` `^4.1.17`
- Custom class-based dark mode via `@custom-variant dark (&:where(.dark, .dark *));` in `src/style.css`
- Iconify Vue `^5.0.0` (`@iconify/vue`) — primary icon library across views and components
- Heroicons Vue `^2.2.0` (`@heroicons/vue`) — navbar/drawer icons (`SunIcon`, `MoonIcon`, `Bars3Icon`, `XMarkIcon`)

**Animation & Graphics:**
- GSAP `^3.15.0` (`gsap`) — intro loader timeline, word merge animations, hero reveal sequence
- Native CSS transitions/keyframes + `IntersectionObserver` — scroll reveals, marquee, nav underline, hover effects
- Native HTML5 Canvas 2D — interactive particle background (`src/components/ParticleField.vue`)

**Build / Dev Tooling:**
- Vite `^7.2.4` (`vite`) — dev server, bundler, preview server
- `@vitejs/plugin-vue` `^6.0.1` — Vue SFC compilation

## Dependencies

**Runtime (`dependencies`):**
| Package | Version | Purpose |
|---------|---------|---------|
| `vue` | `^3.5.24` | Core UI framework |
| `vue-router` | `^4.6.3` | Client-side routing |
| `pinia` | `^3.0.4` | State store |
| `@tailwindcss/vite` | `^4.1.17` | Tailwind v4 Vite integration |
| `tailwindcss` | `^4.1.17` | Utility CSS framework |
| `gsap` | `^3.15.0` | Intro loader & hero animations |
| `@iconify/vue` | `^5.0.0` | Icon sets (`mdi`, `skill-icons`, `logos`, `carbon`, `codicon`, `mingcute`, `material-symbols`, `simple-icons`) |
| `@heroicons/vue` | `^2.2.0` | Navbar and drawer UI icons |

**Dev (`devDependencies`):**
| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | `^7.2.4` | Dev server & production bundler |
| `@vitejs/plugin-vue` | `^6.0.1` | SFC compiler plugin |

## Scripts

Defined in `package.json`:
- `npm run dev` — starts Vite dev server (`vite`)
- `npm run build` — builds production bundle to `dist/` (`vite build`)
- `npm run preview` — serves production build locally (`vite preview`)

No `test`, `lint`, `format`, or `typecheck` scripts are configured.

## Configuration

- `vite.config.js` — registers `vue()` and `tailwindcss()` plugins; no custom aliases, proxy, or build tuning.
- `index.html` — loads Google Fonts indirectly via `src/style.css`, sets favicon, and runs inline script before mount to apply `.dark` class from `localStorage.getItem('theme')` or `prefers-color-scheme: dark` (prevents flash of wrong theme).
- `.vscode/extensions.json` — recommends `Vue.volar`.
- `.gitignore` — ignores `node_modules`, `dist`, `dist-ssr`, `*.local`, logs, editor folders.
- No `.env` files, `tsconfig.json`, `eslint.config.*`, or `.prettierrc*` present.

## Assets & Fonts

**Google Fonts (loaded via `@import url(...)` in `src/style.css`):**
- `Bonheur Royale` — brand wordmark (`Bytes Code`)
- `Marck Script` — utility class defined (`.marck-script-regular`), not actively inspected in views
- `Space Grotesk` (400, 500, 600, 700) — hero display headings and subtitle

**Static & Bundled Assets:**
- `public/Logo.png` (183 KB) — favicon target in `index.html`
- `public/Logo.svg` (267 KB) — present in `public/`, not currently referenced by `index.html`
- `src/assets/BytesCode.png` (3.8 MB) — hero orb portrait in `src/views/HomeView.vue`
- `src/assets/vivek.png` (139 KB) — present in `src/assets/`, currently unreferenced

---

*Stack analysis: 2026-12-25*
