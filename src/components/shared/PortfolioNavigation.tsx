import { useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../../data'
import { useMode } from '../../context/ModeContext'
import { ModeSwitcher } from './ModeSwitcher'

interface PortfolioNavigationProps {
  brand: string
  tone?: 'dark' | 'light'
  className?: string
  linkClassName?: string
  extraActions?: ReactNode
}

export function PortfolioNavigation({
  brand,
  tone = 'dark',
  className = '',
  linkClassName = '',
  extraActions = null,
}: PortfolioNavigationProps) {
  const { setActiveSection, openModeSelection } = useMode()
  const [open, setOpen] = useState(false)

  return (
    <header className={className}>
      <div className="p-container flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={openModeSelection}
          className="p-font-display shrink-0 truncate text-base font-bold tracking-tight transition-opacity hover:opacity-80 sm:text-lg"
          aria-label="Return to mode selection"
        >
          {brand}
        </button>

        <nav aria-label="Section navigation" className="hidden items-center gap-5 md:flex">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveSection(item.id)}
              className={`text-sm no-underline ${linkClassName}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {extraActions}
          <ModeSwitcher tone={tone} compact />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-current/20 md:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile section navigation"
          className="border-t border-current/10 px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.id)
                  setOpen(false)
                }}
                className={`rounded-lg px-3 py-2 text-sm no-underline ${linkClassName}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
