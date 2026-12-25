# Project: Vivek Kumar — AI/ML Portfolio Redesign

**Repository:** `/Users/bytescode/Vivek-BytesCode/portfolio`  
**Remote:** `https://github.com/vivek-0115/portfolio.git` (`main` @ `f29ee9f`)  
**Initialized:** 2026-12-25  
**Source of Truth:** `.planning/codebase/*` + Phase 0 Discovery Report

## Vision

Redesign Vivek Kumar's (`Bytes Code` / `BytesCode`) existing Vue 3 portfolio into a crisp, high-craft, **AI/ML-inspired premium portfolio** that showcases real backend engineering, ML/DL/GenAI skills, shipped projects, and interactive tooling — without migrating frameworks or inventing personal information.

## Owner Profile (Verified from Existing Repo)

- **Name:** Vivek Kumar (`Bytes Code` / `BytesCode`)
- **Positioning:** Backend & AI Engineer — Backend Developer with Machine Learning, Deep Learning & Generative AI expertise
- **Education:** BS Data Science & ML, IIT Madras (`2023 – Present`)
- **Location:** Patna, Bihar · India (`Remote-friendly`)
- **Status:** `Open to work`
- **External Backend:** `portEngine` FastAPI API hosted at `https://portengine.vercel.app` (local sibling `../portEngine/` has no source files)

## Core Objectives

1. **Preserve & elevate the stack:** Stay on **Vue 3 + Vite + Tailwind CSS v4 + GSAP** (no framework migration).
2. **Design direction:** Precision AI/ML editorial / research-lab aesthetic building on the existing `#F9F6EE` / `#121212` blueprint grid DNA, strong typography, high contrast, and purposeful motion.
3. **Truthful, data-driven content:** Move all personal/project/experience/skill copy into `src/data/*.js`; never invent repo URLs, demos, metrics, achievements, or resume files.
4. **Fix known defects & performance bottlenecks:** Optimize the `3.8 MB` portrait, replace the 5–10 s blocking loader with a `≤1.2 s` one-time skippable loader, fix Interest Calculator bugs, replace fake contact form submit with an honest `mailto:` + copy-email flow, fix favicon MIME type, and remove runtime template string in Vue Router.
5. **Production quality:** Add full SEO metadata, semantic HTML landmarks, WCAG-conscious accessibility, reduced-motion safety, and basic automated verification (unit tests for calculator helpers + build/smoke checks).

## Locked Architectural & UX Decisions

| Decision | Choice |
|----------|--------|
| Framework | Keep Vue 3.5 + Vite 7 + Tailwind CSS v4 + GSAP 3.15 |
| Planning Scope | `portfolio/.planning/` |
| Intro Loader | Short `≤1.2 s` one-time skippable loader (`sessionStorage` + `prefers-reduced-motion` safe) |
| Contact Form | Honest `mailto:` fallback + copy-email action until a real backend endpoint is configured |
| Hero Portrait | Optimize and keep `src/assets/BytesCode.png` (resize + convert to WebP) |
| Data Integrity | Hide or omit unpopulated items (empty Achievements, missing CV PDF, placeholder URLs) until real data is supplied |

## Out of Scope / Non-Goals

- Migrating to Next.js, Nuxt, React, Astro, or Svelte
- Rebuilding the `portEngine` Python backend inside this repo
- Inventing fictional projects, metrics, testimonials, certifications, or social handles
- Adding heavy 3D/WebGL bundles that harm load performance or accessibility

## Open Inputs Pending from Owner

- Real GitHub repo URLs, live demo URLs, and screenshots for `Quiz Master` and `HomeEase` (plus any AI/ML/GenAI projects to add)
- Real X / Twitter handle (or confirm removal)
- Resume / CV PDF file for `Download CV`
- Real achievements/certifications (or keep section hidden until ready)
- Production domain URL and hosting target (for `canonical`, `og:url`, `sitemap.xml`, and SPA rewrite config)
