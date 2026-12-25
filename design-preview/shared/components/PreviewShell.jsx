import { useEffect, useState } from 'react'
import { LayoutGrid, Monitor, Smartphone, Tablet } from 'lucide-react'
import { AppLink } from '../router.jsx'
import { ROUTES } from '../registry.js'

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop width', icon: Monitor, width: '100%' },
  { id: 'tablet', label: 'Tablet width (768px)', icon: Tablet, width: '768px' },
  { id: 'mobile', label: 'Mobile width (390px)', icon: Smartphone, width: '390px' },
]

export function PreviewShell({ currentPath, children }) {
  const [viewport, setViewport] = useState('desktop')
  const [isEmbedded, setIsEmbedded] = useState(false)

  useEffect(() => {
    setIsEmbedded(new URLSearchParams(window.location.search).get('embed') === '1')
  }, [])

  if (isEmbedded) {
    return children
  }

  const active = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0]
  const embedSrc = `${currentPath}?embed=1`

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100">
      <div
        role="region"
        aria-label="Design preview switcher"
        className="sticky top-0 z-[50] border-b border-white/10 bg-[#07080c]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none]">
            {ROUTES.map((r) => {
              const isActive = currentPath === r.path
              return (
                <AppLink
                  key={r.path}
                  to={r.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium no-underline transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {r.id === 'gallery' ? <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                  {r.shortLabel}
                </AppLink>
              )
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-1 lg:flex">
            {VIEWPORTS.map((v) => {
              const Icon = v.icon
              const isSel = viewport === v.id
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setViewport(v.id)}
                  aria-label={v.label}
                  aria-pressed={isSel}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
                    isSel
                      ? 'border-blue-500 bg-blue-600/20 text-blue-300'
                      : 'border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {viewport === 'desktop' ? (
        children
      ) : (
        <div className="flex min-h-[calc(100vh-45px)] justify-center bg-[#030407] px-4 py-6">
          <iframe
            key={`${currentPath}-${viewport}`}
            src={embedSrc}
            title={`${active.label} preview of ${currentPath}`}
            className="h-[820px] rounded-2xl border border-white/15 bg-[#07080c] shadow-2xl"
            style={{ width: active.width, maxWidth: '100%' }}
          />
        </div>
      )}
    </div>
  )
}
