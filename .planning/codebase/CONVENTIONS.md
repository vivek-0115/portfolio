# Coding Conventions

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## Vue SFC Style

- **Composition API (`<script setup>`):** Used across all `.vue` files with logic.
- **Section order:**
  - Most files use `<script setup>` → `<template>` → `<style scoped>`.
  - `src/views/tools/IntrestCalculator.vue` uses `<template>` → `<script setup>` (no scoped style).
- **Scoped CSS:** Components keep component-specific animations/effects in `<style scoped>`.
- **Unused styles:** `src/components/AniBox.vue` contains `@import "tailwindcss";` inside `<style scoped>` (unnecessary in Tailwind v4 and unused component).

## Naming Patterns

- **Components & Views:** PascalCase filenames (`MainLayout.vue`, `HomeView.vue`, `AniButton.vue`, `ParticleField.vue`). Exception: typo `IntrestCalculator.vue`.
- **Refs & State:** camelCase (`loaderVisible`, `activeSection`, `scrollProgress`, `calculationId`). Template refs end with `Ref` (`navLinksRef`, `aboutSectionRef`, `sectionRef`, `expSectionRef`, `projectSectionRef`, `toolsSectionRef`, `contactSectionRef`, `footerRef`).
- **Constants:** UPPER_SNAKE_CASE in animation/config sections (`LOADER_MIN_DURATION`, `MAX_DISTANCE`, `ATTRACT_RADIUS`); camelCase for view data arrays (`navItems`, `sections`, `categories`, `experiences`, `projects`, `channels`, `socials`).
- **CSS Classes:**
  - Tailwind utilities + custom blueprint border utilities from `src/style.css` (`.border-all`, `.border-ob`, `.border-tb`, `.border-lr`, `.border-hover`).
  - BEM-like modifiers on newer components (`nav-tab--active`, `nav-indicator--show`, `btn-primary__shine`, `btn-ghost__arrow`).
  - Shared scroll-reveal class names duplicated across views (`.reveal`, `.reveal-left`, `.reveal-right`, `.reveal-scale`, `.is-visible`).

## Styling & Theming

- **Color Palette:** Light mode `#F9F6EE` background / `#121212` text; dark mode `#121212` background / `#F9F6EE` text; blue accent gradient (`blue-600` → `sky-500` → `blue-400`).
- **Dark Mode:** Tailwind `dark:` variants driven by `.dark` class on `<html>` (`@custom-variant dark (&:where(.dark, .dark *));`).
- **Reduced Motion:** Newer components (`MainLayout`, `AboutView`, `SkillView`, `ExperienceView`, `ProjectView`, `ToolsView`, `ContactView`, `Footer`, `AniButton`, `ParticleField`) include `@media (prefers-reduced-motion: reduce)` fallbacks. Exception: `HomeView.vue` intro loader ignores `prefers-reduced-motion`.
- **Hover-safe Reveals:** Scroll-reveal CSS intentionally animates `transform` only so Tailwind v4's separate `translate`/`scale` hover properties are not clobbered.

## Icons & Formatting

- **Icons:** `@iconify/vue` `<Icon icon="collection:name" />` for domain/social/brand icons; `@heroicons/vue/24/outline` for navbar/drawer controls.
- **Quotes & Semicolons:** Inconsistent across files (newer redesign files prefer single quotes without semicolons; older files like `MainLayout.vue`, `router/index.js`, and `IntrestCalculator.vue` use double quotes and semicolons).
- **Indentation:** 2 spaces in most files; 4 spaces in `IntrestCalculator.vue`.
- **Git Commits:** Mostly short imperative or conventional-commit messages (`refactor: ...`, `add intro loader with hero merge reveal`, `redesign UI with animations and visual effects`).

## Automated Enforcement

- No ESLint, Stylelint, Prettier, or EditorConfig present in the repository. Formatting and lint rules are currently manual.

---

*Conventions analysis: 2026-12-25*
