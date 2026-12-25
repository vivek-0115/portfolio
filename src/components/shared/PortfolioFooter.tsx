import { Calculator, Grid2X2 } from 'lucide-react'
import { profile, socialLinks, tools } from '../../data'
import { useMode } from '../../context/ModeContext'
import { MODE_MAP } from '../../modes/mode-registry'

interface PortfolioFooterProps {
  tone?: 'dark' | 'light'
  className?: string
}

export function PortfolioFooter({ tone = 'dark', className = '' }: PortfolioFooterProps) {
  const { activeMode, openModeSelection, navigateTo } = useMode()
  const modeLabel = activeMode ? MODE_MAP[activeMode].name : 'Portfolio'
  const verifiedSocials = socialLinks.filter((s) => Boolean(s.href))

  const muted = tone === 'light' ? 'text-slate-600' : 'text-slate-400'
  const border = tone === 'light' ? 'border-black/10' : 'border-white/10'

  return (
    <footer className={`border-t ${border} ${className}`}>
      <div className="p-container flex flex-col items-center justify-between gap-5 py-10 text-xs sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="p-font-mono font-medium">
            © {new Date().getFullYear()} {profile.name} · {profile.brandCompact}
          </p>
          <p className={`mt-1 ${muted}`}>Active experience: {modeLabel}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {verifiedSocials.map((s) => (
            <a
              key={s.id}
              href={s.href!}
              target="_blank"
              rel="noopener noreferrer"
              className={`no-underline transition-opacity hover:opacity-100 ${muted}`}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo(tools[0].route)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${border} hover:border-blue-500`}
          >
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Interest Calculator
          </button>
          <button
            type="button"
            onClick={openModeSelection}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${border} hover:border-blue-500`}
          >
            <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
            All Modes
          </button>
        </div>
      </div>
    </footer>
  )
}
