import { ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { motion } from 'motion/react'
import { AppLink } from '../shared/router.jsx'
import { PROTOTYPES } from '../shared/registry.js'
import { profile } from '../shared/data/profile.js'
import { heroReveal } from '../shared/animations/variants.js'

function MiniPreview({ id }) {
  if (id === 'design-01') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-[#050812]">
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="g-nc" cx="25%" cy="20%" r="60%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050812" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="140" fill="url(#g-nc)" />
          <line x1="65" y1="36" x2="155" y2="66" stroke="#38bdf8" strokeOpacity="0.45" />
          <line x1="65" y1="98" x2="155" y2="66" stroke="#8b5cf6" strokeOpacity="0.45" />
          <line x1="155" y1="66" x2="250" y2="44" stroke="#22d3ee" strokeOpacity="0.55" />
          <line x1="155" y1="66" x2="250" y2="98" stroke="#60a5fa" strokeOpacity="0.4" />
          <circle cx="65" cy="36" r="4" fill="#38bdf8" />
          <circle cx="65" cy="98" r="4" fill="#60a5fa" />
          <circle cx="155" cy="66" r="5" fill="#8b5cf6" />
          <circle cx="250" cy="44" r="4" fill="#22d3ee" />
          <circle cx="250" cy="98" r="4" fill="#3b82f6" />
          <text x="20" y="124" fill="#e2e8f0" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Neural Cosmos
          </text>
        </svg>
      </div>
    )
  }
  if (id === 'design-02') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-900/15 bg-[#f6f6f2]">
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <line x1="24" y1="34" x2="296" y2="34" stroke="rgba(15,23,42,0.08)" />
          <line x1="24" y1="68" x2="296" y2="68" stroke="rgba(15,23,42,0.08)" />
          <line x1="24" y1="102" x2="296" y2="102" stroke="rgba(15,23,42,0.08)" />
          <path d="M 32 98 C 84 62, 160 44, 286 30" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
          <path d="M 32 104 C 90 76, 170 58, 286 44" fill="none" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="88" cy="70" r="2.8" fill="#1d4ed8" />
          <circle cx="158" cy="50" r="2.8" fill="#1d4ed8" />
          <circle cx="228" cy="38" r="2.8" fill="#1d4ed8" />
          <text x="20" y="126" fill="#0f172a" fontSize="14" fontFamily="Instrument Serif, serif">
            Machine Learning Lab
          </text>
        </svg>
      </div>
    )
  }
  if (id === 'design-03') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-violet-400/25 bg-[#06070d]">
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <polygon points="85,70 155,34 225,70 155,106" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" strokeOpacity="0.6" />
          <polygon points="95,54 165,18 235,54 165,90" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" strokeOpacity="0.7" />
          <circle cx="165" cy="54" r="3" fill="#f59e0b" />
          <text x="20" y="126" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Deep Learning Dimension
          </text>
        </svg>
      </div>
    )
  }
  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-blue-500/25 bg-[#f7f4ec]">
      <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-gi" cx="72%" cy="38%" r="48%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#f7f4ec" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="140" fill="url(#g-gi)" />
        <path
          d="M155,70 C160,30 220,18 250,48 C275,72 250,112 205,112 C168,112 152,92 155,70 Z"
          fill="rgba(37,99,235,0.1)"
          stroke="#2563eb"
          strokeWidth="1.2"
        />
        <text x="20" y="54" fill="#121212" fontSize="17" fontFamily="Instrument Serif, serif">
          Generative
        </text>
        <text x="20" y="76" fill="#2563eb" fontSize="17" fontStyle="italic" fontFamily="Instrument Serif, serif">
          Intelligence
        </text>
        <text x="20" y="124" fill="#52525b" fontSize="9" fontFamily="JetBrains Mono, monospace">
          LIGHT ↔ DARK · LATENT SPACE
        </text>
      </svg>
    </div>
  )
}

export function GalleryPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#07080c] text-slate-100">
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]"
        />
        <div className="dp-container relative py-14 md:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 dp-font-mono text-[11px] uppercase tracking-widest text-sky-300">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Phase 7 · Design Comparison Gallery
          </div>

          <h1 className="dp-font-display mt-5 max-w-3xl dp-text-2xl font-bold leading-[1.06] tracking-tight">
            Compare Four AI/ML Portfolio Prototypes for{' '}
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
            Every card opens a complete, interactive, statically prerendered React prototype built
            with your real portfolio content. Use the top bar inside any prototype to switch
            designs, toggle desktop/tablet/mobile widths, or return to this gallery.
          </p>
        </div>
      </section>

      <section className="dp-container py-12 md:py-16" aria-label="Prototype comparison cards">
        <div className="grid gap-6 md:grid-cols-2">
          {PROTOTYPES.map((proto, idx) => (
            <motion.article
              key={proto.id}
              {...heroReveal(idx * 0.06)}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
            >
              <div>
                <MiniPreview id={proto.id} />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="dp-font-mono text-[11px] uppercase tracking-widest text-slate-400">
                      {proto.id.replace('-', ' ')}
                    </p>
                    <h2 className="dp-font-display mt-1 text-2xl font-semibold text-white">
                      {proto.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label="Color palette swatches">
                    {proto.swatches.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-4.5 w-4.5 rounded-full border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">{proto.description}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5 text-xs">
                  <div>
                    <dt className="dp-font-mono uppercase tracking-wider text-slate-500">
                      Polarity
                    </dt>
                    <dd className="mt-1 font-medium text-slate-200">{proto.polarity}</dd>
                  </div>
                  <div>
                    <dt className="dp-font-mono uppercase tracking-wider text-slate-500">
                      Graphics Tech
                    </dt>
                    <dd className="mt-1 font-medium text-slate-200">{proto.tech}</dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2">
                  {proto.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: proto.accent }}
                        aria-hidden="true"
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="dp-font-mono text-[11px] text-slate-500">{proto.path}</span>
                <AppLink
                  to={proto.path}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 no-underline transition-transform hover:-translate-y-0.5"
                >
                  View Design
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        {profile.name} · {profile.brandCompact} — Design Comparison Gallery (<code>noindex</code>{' '}
        preview environment · original Vue site &amp; <code>older+v2/</code> untouched)
      </footer>
    </main>
  )
}
