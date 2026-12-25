import { useEffect, useState } from 'react'
import { ArrowRight, Calculator, FastForward } from 'lucide-react'
import { motion } from 'motion/react'
import { education, profile, projects, tools } from '../../data'
import { MODE_MAP } from '../../modes/mode-registry'
import { useMode } from '../../context/ModeContext'
import { AwakeningCanvas } from '../../animations/intro/AwakeningCanvas'
import { useReducedMotion } from '../../animations/shared/useReducedMotion'
import { EASINGS } from '../../animations/shared/easings'
import { ModeSelection } from './ModeSelection'
import '../../styles/modes/intro.css'

export function PortfolioIntro() {
  const { lastMode, enterMode, navigateTo } = useMode()
  const reduced = useReducedMotion()
  const [stage, setStage] = useState<'awakening' | 'ready'>('awakening')

  useEffect(() => {
    if (reduced) {
      setStage('ready')
      return
    }
    const timer = window.setTimeout(() => setStage('ready'), 700)
    return () => window.clearTimeout(timer)
  }, [reduced])

  const lastModeConfig = lastMode ? MODE_MAP[lastMode] : null

  return (
    <div className="intro-root relative min-h-screen overflow-x-clip">
      <AwakeningCanvas />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="p-container flex h-16 items-center justify-between gap-4">
          <span className="p-font-mono text-xs uppercase tracking-[0.22em] text-slate-300">
            {profile.brandCompact}
          </span>
          <div className="flex items-center gap-2">
            {stage === 'awakening' ? (
              <button
                type="button"
                onClick={() => setStage('ready')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs text-slate-200 hover:border-cyan-300"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                Skip intro
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => navigateTo(tools[0].route)}
              aria-label="Open Interest Calculator"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-slate-200 hover:border-white/35"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Interest Calculator</span>
            </button>
          </div>
        </header>

        <main id="main-content" className="p-container flex flex-1 flex-col items-center justify-center py-10 md:py-14">
          {/* STAGE 1 & 2 — IDENTITY REVEAL */}
          <motion.div
            initial={reduced ? false : { opacity: 0, transform: 'translateY(14px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.55, ease: EASINGS.out }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="p-font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
              {profile.introTagline}
            </p>
            <h1 className="p-font-display p-text-hero mt-3 font-bold uppercase leading-[0.95] tracking-tight text-white">
              {profile.name}
            </h1>
            <p className="p-font-mono mt-4 text-xs uppercase tracking-[0.18em] text-slate-300 sm:text-sm">
              {profile.introSubline}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
              {profile.fullBio}
            </p>

            {lastModeConfig ? (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => enterMode(lastModeConfig.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
                >
                  Continue in {lastModeConfig.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </motion.div>

          {/* STAGE 3 — MODE SELECTION */}
          <div className="mt-10 w-full max-w-4xl">
            <ModeSelection lastMode={lastMode} onSelect={(mode) => enterMode(mode)} />
          </div>

          {/* CRAWLABLE SEMANTIC SUMMARY (SEO-friendly & honest) */}
          <section className="mt-12 w-full max-w-4xl border-t border-white/10 pt-6 text-center text-xs text-slate-400">
            <p>
              {education[0].shortLabel} · {profile.location} · Projects:{' '}
              {projects.map((p) => p.title).join(', ')}
            </p>
          </section>
        </main>
      </div>
    </div>
  )
}
