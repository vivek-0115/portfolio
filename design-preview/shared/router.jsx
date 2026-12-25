import { useEffect, useState } from 'react'

const listeners = new Set()

export function navigate(to) {
  if (typeof window === 'undefined') return
  if (window.location.pathname === to) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState({}, '', to)
  window.scrollTo({ top: 0, behavior: 'auto' })
  listeners.forEach((fn) => fn(to))
}

export function usePathname(initialPath = '/') {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : initialPath,
  )

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname)
    listeners.add(setPathname)
    window.addEventListener('popstate', sync)
    return () => {
      listeners.delete(setPathname)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  return pathname
}

export function AppLink({ to, className = '', children, onClick, ...props }) {
  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onClick?.(e)
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}
