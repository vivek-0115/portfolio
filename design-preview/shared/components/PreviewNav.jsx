import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function PreviewNav({
  brand = 'Bytes Code',
  links = [],
  className = '',
  linkClassName = '',
  actions = null,
}) {
  const [open, setOpen] = useState(false)

  return (
    <header className={className}>
      <div className="dp-container flex h-16 items-center justify-between gap-4">
        <a href="#top" className="dp-font-display text-lg font-bold tracking-tight no-underline">
          {brand}
        </a>

        <nav aria-label="Section navigation" className="hidden items-center gap-5 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`text-sm no-underline ${linkClassName}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {actions}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-current/20 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile section navigation"
          className="border-t border-current/10 px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm no-underline ${linkClassName}`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
