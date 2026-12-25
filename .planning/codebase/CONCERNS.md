# Codebase Concerns & Tech Debt

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## High Priority (Functional / UX / Broken Targets)

1. **Unwired "Download CV" Button (`src/views/HomeView.vue:656`)**
   - `<AnimatedButton label="Download CV" />` has no `@click` handler, no link, and no CV PDF exists in `public/`.
2. **Contact Form Is Client-Only Simulation (`src/views/ContactView.vue:53-60`)**
   - `handleSubmit` only sets `submitted.value = true` and resets the form; no message is ever sent to a backend or email service, despite displaying `"your message is on its way. I'll reply within 24 hours."`.
3. **Placeholder URLs Still Live in Production Views**
   - `src/views/ProjectView.vue:22-23, 40-41`: `https://github.com/yourusername/quiz-master`, `https://your-quiz-master-demo.com`, `https://github.com/yourusername/homeease`, `https://homeease-demo.com`.
   - `src/views/ContactView.vue:46` & `src/components/Footer.vue:20`: `https://x.com/yourusername`.
4. **Empty Stub Section (`src/views/AchievementView.vue`)**
   - Rendered in `MainLayout.vue` and linked in the top navbar (`#achievements`), but its content container is empty.
5. **Interest Calculator Bugs & UX Gaps (`src/views/tools/IntrestCalculator.vue`)**
   - `pdfError` is populated in `generatePdf()` catch block (line 513) but never rendered in the template; the Detailed tab renders `apiError` instead (line 264).
   - `v-if="interestList.details" v-for="detail in interestList.details"` on the same element without `:key` (line 232) — anti-pattern in Vue 3 (causes `v-if` to evaluate before `v-for` cleanly, and lacks key).
   - `<iframe :src="pdfUrl">` (line 261) is always rendered even when `pdfUrl` is `""`.
   - `apiLoading` and `pdfLoading` states exist in script but buttons show no loading label/spinner or disabled feedback for `Calculate`.
   - `formatMoney()` (line 577) is defined and never called.
   - `Calculate` API URL is hardcoded (`https://portengine.vercel.app/api/...`), ignoring `useMainStore().baseApiUrl` (`http://127.0.0.1:8000/api`) and lacking env config (`import.meta.env.VITE_API_BASE_URL`).
   - File has typo `IntrestCalculator.vue`.

## Medium Priority (Performance, Runtime & Architecture)

6. **Heavy Unoptimized Hero Asset (`src/assets/BytesCode.png`)**
   - `3.8 MB` PNG imported into the hero orb (`HomeView.vue:686`). Converting/resizing to WebP/AVIF would dramatically cut load time.
   - `src/assets/vivek.png` (`139 KB`) is unused.
7. **Blocking 5–10s Intro Loader (`src/views/HomeView.vue:39-41, 474`)**
   - Forces `document.body.style.overflow = 'hidden'` on every page load for 5–10 seconds with no skip control, no `sessionStorage` "seen" check, and no `prefers-reduced-motion` guard.
   - Anonymous `gsap.to({ value: 0 }, ...)` and `gsap.to(progressNumber, ...)` tweens (lines 281–300) are not stored or killed in `onBeforeUnmount`.
   - `shuffledWords` (line 142) is computed and unused; `Math.random() - 0.5` is a biased shuffle.
   - `HomeView.vue` is 1,493 lines — loader logic/CSS should be extracted into its own component (`IntroLoader.vue`).
8. **Runtime Template String in Router (`src/router/index.js:16`)**
   - `{ template: "<div></div>" }` requires Vue's runtime template compiler (not bundled by default in Vite production builds), risking a blank warning/error on the `/` child route. Use a lightweight render function `() => null` or route `MainLayout` cleanly without a dummy template.
9. **Wrong Favicon MIME Type (`index.html:5`)**
   - `<link rel="icon" type="image/svg+xml" href="/Logo.png" />` declares `svg+xml` for a PNG file (while `public/Logo.svg` exists unused).
10. **Unused Pinia Store & Split Theme Source of Truth (`src/stores/index.js`, `src/views/MainLayout.vue`)**
    - `useMainStore` is imported/instantiated in `MainLayout.vue` (line 20) but never used; `baseApiUrl` erroneously wraps a string in `ref()` inside an Options API `state()` factory.
    - Theme state is managed directly in `MainLayout.vue` via local `ref` + `localStorage` + `html.dark`.
11. **Duplicate Boilerplate & DOM Queries**
    - Identical `IntersectionObserver` + `.reveal*` CSS is copy-pasted across 7 files (`AboutView`, `SkillView`, `ExperienceView`, `ProjectView`, `ToolsView`, `ContactView`, `Footer`). Extract a composable (`useReveal.js`) and shared CSS.
    - Duplicate HTML IDs: `id="about"` and `id="skills"` appear both on `<section>` wrappers in `MainLayout.vue` and inside `AboutView.vue` / `SkillView.vue`.
    - Global `document.querySelector` / `querySelectorAll` calls in `HomeView.vue`, `AboutView.vue`, and `ParticleField.vue` should use scoped template refs.
    - Pointer event listeners added inside `onMounted` in `SkillView.vue`, `ProjectView.vue`, and `ToolsView.vue` are not removed in `onBeforeUnmount`.
    - `src/components/AniBox.vue` is unused (legacy component).
    - `src/style.css` retains legacy unused ID rules (`#timeline`, `#article`, `#card-holder`, `#exp-card`, `.diamond`) from an older design revision.
    - `src/style.css` places `@import "tailwindcss";` after Google Fonts `@import url(...)` rules (works, though CSS convention is to keep font imports cleanly organized in `index.html` or top of stylesheet).

## Low Priority (Accessibility & Security Hygiene)

12. **Link & Accessibility Details**
    - `HomeView.vue:665-676`: external `target="_blank"` social links omit `rel="noopener noreferrer"`.
    - `ContactView.vue:138`: Location channel has `href: null` but renders inside an `<a>` tag instead of a `<div>` when non-link.
    - `MainLayout.vue:161`: mobile menu button lacks `aria-label="Open menu"`; close button inside drawer lacks `aria-label="Close menu"`.
    - `AboutView.vue`, `SkillView.vue`, `ExperienceView.vue`, `ProjectView.vue`, `ToolsView.vue`, `ContactView.vue`: repeated `<article>` / scroll reveals toggle `.is-visible` off on scroll exit, which can cause content to flash invisible when scrolling quickly.
13. **Sibling Repo State (`../portEngine`)**
    - Local `../portEngine` folder has no source code and an incomplete `.git/` directory. Backend code must be located/cloned separately if full-stack changes are planned.
14. **Documentation & Tooling**
    - `README.md` is still the default Vite + Vue template.
    - No tests, linter, formatter, or CI workflow.

---

*Concerns analysis: 2026-12-25*
