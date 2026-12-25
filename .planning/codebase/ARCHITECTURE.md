# Architecture

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## Pattern Overview

**Overall:** Client-side Single Page Application (SPA) with a single layout shell (`MainLayout.vue`) hosting:
1. A vertical one-page portfolio landing view rendered conditionally at `/` (`v-if="$route.path === '/'`), composed of stacked section views.
2. Lazy-loaded sub-route tool views rendered via `<RouterView v-else />` under the shared navbar and particle background.

**Key Characteristics:**
- No backend code inside this repo; the portfolio sections are static/data-driven inside each Vue SFC.
- Interactive tool (`IntrestCalculator.vue`) communicates directly with the external `portEngine` REST API via `fetch`.
- Theme state lives in DOM class (`html.dark`) + `localStorage('theme')` + local `ref` inside `MainLayout.vue` (not in Pinia).
- Visual polish relies on three mechanisms: GSAP timelines (hero intro loader), per-component `IntersectionObserver` scroll reveals, and a full-viewport Canvas 2D particle field.

## Layers & Entry Flow

```text
index.html
  └─ inline theme bootstrap (prevents FOUC by toggling html.dark)
  └─ src/main.js
       ├─ imports src/style.css (fonts, CSS vars, Tailwind v4, global utility/border classes)
       ├─ registers Pinia (src/stores/index.js)
       ├─ registers Vue Router (src/router/index.js)
       └─ mounts src/App.vue (<RouterView />)
            └─ src/views/MainLayout.vue (shell: ParticleField, scroll progress bar, sticky navbar, mobile drawer)
                 ├─ when $route.path === '/' :
                 │    ├─ #home         → HomeView.vue (intro loader + hero + AniButton)
                 │    ├─ #about        → AboutView.vue (sticky summary + 4 cards + chips)
                 │    ├─ #skills       → SkillView.vue (marquee + 7 category cards w/ pointer tilt)
                 │    ├─ #projects     → ProjectView.vue (2 featured projects w/ visual panels)
                 │    ├─ #experience   → ExperienceView.vue (vertical alternating timeline)
                 │    ├─ #achievements → AchievementView.vue (stub section)
                 │    ├─ #tools        → ToolsView.vue (router-link launcher + coming soon)
                 │    ├─ #contact      → ContactView.vue (contact channels + client-only form)
                 │    └─ Footer.vue
                 └─ when $route.path !== '/' :
                      └─ <RouterView />
                           └─ /tools/interest-calculator → IntrestCalculator.vue
```

## Routing Architecture

Defined in `src/router/index.js` using `createWebHistory()`:
- `/` → `MainLayout` (lazy-loaded)
  - `""` (`name: "Portfolio"`) → inline dummy component `{ template: "<div></div>" }`, bypassed by `v-if="$route.path === '/'"` in `MainLayout.vue`.
  - `"tools/interest-calculator"` (`name: "Interest Calculator"`) → lazy-loaded `src/views/tools/IntrestCalculator.vue`.

Navigation between portfolio sections uses hash links (`/#home`, `/#about`, etc.) rather than router navigation. Tool launcher uses `<router-link :to="'/tools/' + topic.slug">`.

## State & Data Flow

**Global Store (`src/stores/index.js`):**
- `useMainStore` (Pinia Options API) defines `theme: "dark"`, `baseApiUrl: ref("http://127.0.0.1:8000/api")`, and `toggleTheme()`.
- Instantiated in `MainLayout.vue` (`const store = useMainStore()`), but no state or action is read/called.

**Theme Flow:**
1. Pre-mount: inline script in `index.html` checks `localStorage.getItem('theme')`, falling back to `prefers-color-scheme: dark`, and toggles `document.documentElement.classList`.
2. Runtime: `MainLayout.vue` holds local `theme` ref, listens to `matchMedia` changes (unless user saved preference), and toggles `html.dark` + writes `localStorage`.
3. Cross-component reaction: `ParticleField.vue` watches `document.documentElement` class mutations via `MutationObserver` to switch particle/line colors between light and dark sprites.

**Scroll & Active Nav Flow (`MainLayout.vue`):**
- Scroll listener computes percentage `scrollProgress` for top progress bar.
- Scans section IDs (`home`, `about`, `skills`, `projects`, `experience`, `achievements`, `tools`, `contact`) using `getBoundingClientRect().top - 130 <= 0` to update `activeSection`.
- Moves a sliding underline indicator (`nav-indicator`) using `offsetLeft` / `offsetWidth` of the matching anchor tag.

**Interest Calculator Data Flow (`src/views/tools/IntrestCalculator.vue`):**
1. User enters principal, 1 or 2 interest rates, time (`calculate` via dates or `manual` years/months/days), and interest type (`simple`; `compound` option is disabled).
2. Watchers recompute `timeYears`/`timeMonths`/`timeDays`/`timeText` and debounce-clear `calculationId` on input changes (700 ms).
3. `Calculate()` POSTs `reportPayload` to `/api/calculate-interest`, stores `calculationId` and `interestList`, and revokes any old PDF blob URL.
4. `generatePdf()` switches to `detailed` tab, POSTs `{ calculationId }` to `/api/interest-report`, creates a blob URL for the `<iframe>` preview, and enables `downloadPdf()`.
5. `onBeforeUnmount` revokes active object URL.

## Animation Architecture

- **Intro Loader (`HomeView.vue`):** On mount, locks `document.body.style.overflow = 'hidden'`, runs a 5–10 s randomized GSAP timeline pulling orbiting keyword spans into a central core, then morphs the loader ring onto `.hero-orb-wrap`, flashes, reveals the hero photo with `clip-path`, unlocks scroll, triggers `animateHeroReveal()`, and starts a JS typewriter loop.
- **Scroll Reveals (7 components):** `AboutView`, `SkillView`, `ExperienceView`, `ProjectView`, `ToolsView`, `ContactView`, and `Footer` each create their own `IntersectionObserver` toggling `.is-visible` on `.reveal*` elements (adding on enter, removing on exit so animations replay on scroll).
- **Canvas Background (`ParticleField.vue`):** Full-viewport `fixed inset-0 pointer-events-none` canvas rendering 28–90 radial-gradient sprite particles connected by distance-threshold lines, gently attracted to pointer, honoring `prefers-reduced-motion` and `visibilitychange`.

## Cross-Cutting Design System

Global CSS utility classes defined in `src/style.css` establish the crisp blueprint/grid aesthetic:
- Container framing: `.container.mx-auto.border-lr` inside full-width `.border-ob` / `.border-tb` sections.
- Reusable border tokens: `.border-all`, `.border-tb`, `.border-ob`, `.border-ol`, `.border-or`, `.border-lr`, `.border-br`, `.border-hover`, `.border-nav-hover`.
- Color tokens: `--primary-white` (`#F9F6EE`), `--primary-black` (`#121212`), `--primary-blue` (`blue` / `#1F51FF` dark), `--btn-edge`.

---

*Architecture analysis: 2026-12-25*
