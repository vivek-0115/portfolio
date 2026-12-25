import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { MODE_LIST } from '../../modes/mode-registry'
import type { ModeId } from '../../types/design-mode'
import { EASINGS } from '../../animations/shared/easings'

function ModeMiniVisual({ id }: { id: ModeId }) {
  if (id === 'neural-cosmos') {
    return (
      <svg viewBox="0 0 280 96" className="h-24 w-full rounded-xl border border-cyan-400/20 bg-[#050812]" aria-hidden="true">
        <line x1="50" y1="26" x2="140" y2="48" stroke="#38bdf8" strokeOpacity="0.5" />
        <line x1="50" y1="70" x2="140" y2="48" stroke="#7c3aed" strokeOpacity="0.5" />
        <line x1="140" y1="48" x2="230" y2="30" stroke="#22d3ee" strokeOpacity="0.6" />
        <line x1="140" y1="48" x2="230" y2="68" stroke="#3b82f6" strokeOpacity="0.45" />
        <circle cx="50" cy="26" r="3.5" fill="#38bdf8" />
        <circle cx="50" cy="70" r="3.5" fill="#60a5fa" />
        <circle cx="140" cy="48" r="4.5" fill="#8b5cf6" />
        <circle cx="230" cy="30" r="3.5" fill="#22d3ee" />
        <circle cx="230" cy="68" r="3.5" fill="#3b82f6" />
      </svg>
    )
  }
  if (id === 'machine-learning-lab') {
    return (
      <svg viewBox="0 0 280 96" className="h-24 w-full rounded-xl border border-slate-900/15 bg-[#f6f6f2]" aria-hidden="true">
        <line x1="20" y1="26" x2="260" y2="26" stroke="rgba(15,23,42,0.08)" />
        <line x1="20" y1="52" x2="260" y2="52" stroke="rgba(15,23,42,0.08)" />
        <line x1="20" y1="76" x2="260" y2="76" stroke="rgba(15,23,42,0.08)" />
        <path d="M 28 74 C 72 48, 138 30, 250 20" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
        <path d="M 28 78 C 80 58, 146 44, 250 32" fill="none" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="80" cy="51" r="2.5" fill="#1d4ed8" />
        <circle cx="152" cy="33" r="2.5" fill="#1d4ed8" />
      </svg>
    )
  }
  if (id === 'deep-learning-dimension') {
    return (
      <svg viewBox="0 0 280 96" className="h-24 w-full rounded-xl border border-violet-400/25 bg-[#06070d]" aria-hidden="true">
        <polygon points="75,54 135,28 195,54 135,80" fill="rgba(59,130,246,0.16)" stroke="#3b82f6" strokeOpacity="0.65" />
        <polygon points="85,42 145,16 205,42 145,68" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" strokeOpacity="0.75" />
        <circle cx="145" cy="42" r="3" fill="#f59e0b" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 280 96" className="h-24 w-full rounded-xl border border-blue-500/20 bg-[#f7f4ec]" aria-hidden="true">
      <path
        d="M115,48 C120,18 175,12 198,34 C216,52 198,82 158,82 C128,82 112,66 115,48 Z"
        fill="rgba(37,99,235,0.12)"
        stroke="#2563eb"
        strokeWidth="1.2"
      />
      <text x="20" y="45" fill="#121212" fontSize="14" fontFamily="Instrument Serif, serif">
        Latent
      </text>
      <text x="20" y="63" fill="#2563eb" fontSize="14" fontStyle="italic" fontFamily="Instrument Serif, serif">
        Space
      </text>
    </svg>
  )
}

interface ModeSelectionProps {
  lastMode: ModeId | null
  onSelect: (mode: ModeId) => void
}

export function ModeSelection({ lastMode, onSelect }: ModeSelectionProps) {
  return (
    <section aria-labelledby="choose-experience-title" className="w-full">
      <h2
        id="choose-experience-title"
        className="p-font-mono mb-5 text-center text-xs uppercase tracking-[0.26em] text-slate-300"
      >
        Choose Your Experience
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {MODE_LIST.map((mode, idx) => {
          const isLast = mode.id === lastMode
          return (
            <motion.button
              key={mode.id}
              type="button"
              onClick={() => onSelect(mode.id)}
              initial={{ opacity: 0, transform: 'translateY(14px) scale(0.98)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
              transition={{ duration: 0.42, delay: idx * 0.05, ease: EASINGS.out }}
              className="intro-mode-card group flex flex-col justify-between rounded-2xl p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{
                borderColor: isLast ? mode.accent : undefined,
              }}
            >
              <div>
                <ModeMiniVisual id={mode.id} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="p-font-display text-lg font-semibold text-white">{mode.name}</p>
                    <p className="p-font-mono text-[11px] uppercase tracking-wider" style={{ color: mode.accent }}>
                      {mode.tagline}
                    </p>
                  </div>
                  {isLast ? (
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 p-font-mono text-[10px] uppercase text-slate-100">
                      Last used
                    </span>
                  ) : null}
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{mode.description}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-slate-100">
                <span className="p-font-mono text-[10px] text-slate-400">{mode.graphicsLabel}</span>
                <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                  Enter mode
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
