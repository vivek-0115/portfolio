import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Grid2X2, Sparkles } from 'lucide-react'
import { MODE_LIST, MODE_MAP } from '../../modes/mode-registry'
import { useMode } from '../../context/ModeContext'

interface ModeSwitcherProps {
  tone?: 'dark' | 'light'
  compact?: boolean
}

export function ModeSwitcher({ tone = 'dark', compact = false }: ModeSwitcherProps) {
  const { activeMode, enterMode, openModeSelection } = useMode()
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const current = activeMode ? MODE_MAP[activeMode] : null

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const triggerClass =
    tone === 'light'
      ? 'border-black/15 bg-white/85 text-slate-900 hover:border-blue-600/60'
      : 'border-white/20 bg-white/[0.06] text-slate-100 hover:border-cyan-300/60'

  const panelClass =
    tone === 'light'
      ? 'border-black/12 bg-white text-slate-900 shadow-xl'
      : 'border-white/15 bg-[#0c1020] text-slate-100 shadow-2xl'

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Switch portfolio design mode"
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${triggerClass}`}
      >
        <Sparkles
          className="h-3.5 w-3.5 shrink-0"
          style={{ color: current?.accent ?? '#38bdf8' }}
          aria-hidden="true"
        />
        <span className={compact ? 'hidden sm:inline' : 'inline'}>
          {current ? current.shortName : 'Modes'}
        </span>
        <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Portfolio modes"
          className={`fixed inset-x-3 top-16 z-[60] max-w-[calc(100vw-1.5rem)] rounded-2xl border p-2 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+8px)] sm:w-72 ${panelClass}`}
        >
          <p className="px-2.5 py-1.5 p-font-mono text-[10px] uppercase tracking-widest opacity-60">
            Switch Experience
          </p>
          <div className="space-y-1">
            {MODE_LIST.map((mode) => {
              const isSelected = mode.id === activeMode
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => {
                    enterMode(mode.id, { preserveSection: true })
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                    isSelected
                      ? tone === 'light'
                        ? 'bg-blue-50 text-blue-900'
                        : 'bg-white/10 text-white'
                      : tone === 'light'
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: mode.accent }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{mode.name}</p>
                      <p className="truncate text-[11px] opacity-65">{mode.tagline}</p>
                    </div>
                  </div>
                  {isSelected ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
                </button>
              )
            })}
          </div>

          <div className="mt-2 border-t border-current/10 pt-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                openModeSelection()
                setOpen(false)
              }}
              className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                tone === 'light' ? 'hover:bg-slate-100' : 'hover:bg-white/[0.06]'
              }`}
            >
              <Grid2X2 className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              Return to Mode Selection
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
