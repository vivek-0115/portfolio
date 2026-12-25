# External Integrations

**Analysis Date:** 2026-12-25
**Scope:** `/Users/bytescode/Vivek-BytesCode/portfolio`

## APIs & External Services

**PortEngine Backend API (FastAPI, deployed on Vercel):**
- Hardcoded directly in `src/views/tools/IntrestCalculator.vue` (not read from env vars or `useMainStore().baseApiUrl`):
  - `POST https://portengine.vercel.app/api/calculate-interest` — submits `reportPayload` JSON (`principal`, `rates`, `type`, `compounding_frequency`, `time_mode`, `from_date`, `to_date`, `duration`); expects `{ calculationId, interest_list: { details: [...] } }`.
  - `POST https://portengine.vercel.app/api/interest-report` — submits `{ calculationId }`; expects a PDF binary response (`blob.type.includes("pdf")`), rendered via `URL.createObjectURL(blob)` in an `<iframe>` and downloadable as `interest_report.pdf`.
- Note: `src/stores/index.js` defines `baseApiUrl: ref("http://127.0.0.1:8000/api")`, which is never consumed anywhere in the app.
- Note: No authentication headers, API keys, or CORS proxy rules exist in the frontend.

**Iconify CDN:**
- `@iconify/vue` dynamically fetches icon SVG definitions at runtime from Iconify's API CDN for collections including `mdi`, `skill-icons`, `logos`, `carbon`, `codicon`, `mingcute`, `material-symbols`, and `simple-icons`.

**Google Fonts CDN:**
- `src/style.css` imports three font families over HTTPS from `fonts.googleapis.com`:
  - `Bonheur Royale`
  - `Marck Script`
  - `Space Grotesk`

## External Communication & Profile Links

**Active links (`src/views/HomeView.vue`, `src/views/ContactView.vue`, `src/components/Footer.vue`):**
- GitHub: `https://github.com/vivek-0115`
- LinkedIn: `https://www.linkedin.com/in/vivek-0115-kumar/`
- LeetCode: `https://leetcode.com/u/vivek-0115/`
- Kaggle: `https://www.kaggle.com/vivek0620`
- YouTube: `https://www.youtube.com/@bytescode-21`
- Email (`mailto:`): `vivekraj0620@gmail.com`, `bytescode0115@gmail.com`
- WhatsApp: `https://wa.me/7254036259`
- Phone (`tel:`): `+916207378171`

**Placeholder links (not yet wired to real targets):**
- `src/views/ProjectView.vue`:
  - `https://github.com/yourusername/quiz-master`, `https://your-quiz-master-demo.com`
  - `https://github.com/yourusername/homeease`, `https://homeease-demo.com`
- `src/views/ContactView.vue` & `src/components/Footer.vue`:
  - `https://x.com/yourusername`

**Contact Form (`src/views/ContactView.vue`):**
- No external integration. `handleSubmit` prevents default, toggles a local `submitted` banner for 4.5 seconds, and resets the form client-side.

## Data Storage & Browser APIs

- **`localStorage`**: single key `'theme'` (`'light'` or `'dark'`), read in `index.html` and managed in `src/views/MainLayout.vue`.
- **No database, cookies, IndexedDB, analytics, or error monitoring (Sentry/PostHog/etc.)** in the frontend.

## Environment & Deployment

- **Git remote:** `origin` (branch `main`, latest commit `f29ee9f`).
- **CI/CD / Hosting config:** None committed in repo (no `vercel.json`, `netlify.toml`, or `.github/workflows/`). External API host suggests Vercel deployment for `portEngine`.
- **Environment variables:** None used (`import.meta.env` is not referenced anywhere in `src/`).

---

*Integration audit: 2026-12-25*
