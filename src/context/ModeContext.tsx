import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { ModeContextValue, ModeId } from '../types/design-mode'
import { MODE_MAP, parseModeFromPath } from '../modes/mode-registry'

const STORAGE_KEY = 'portfolio:lastMode'

const ModeContext = createContext<ModeContextValue | null>(null)

function readSavedMode(): ModeId | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw && raw in MODE_MAP) return raw as ModeId
  } catch {
    // ignore storage errors
  }
  return null
}

function saveMode(mode: ModeId) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    // ignore storage errors
  }
}

export function ModeProvider({
  initialPath = '/',
  children,
}: {
  initialPath?: string
  children: ReactNode
}) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : initialPath,
  )
  const [lastMode, setLastMode] = useState<ModeId | null>(null)
  const [activeSection, setActiveSection] = useState<string>('top')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const activeMode = parseModeFromPath(pathname)

  useEffect(() => {
    setLastMode(readSavedMode())
  }, [])

  // Save explicitly visited URL mode without ever overriding the URL with saved preference
  useEffect(() => {
    if (activeMode) {
      saveMode(activeMode)
      setLastMode(activeMode)
    }
  }, [activeMode])

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigateTo = useCallback((path: string) => {
    if (typeof window === 'undefined') return
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setPathname(path)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const enterMode = useCallback(
    (mode: ModeId, options?: { preserveSection?: boolean }) => {
      const target = MODE_MAP[mode].path
      const sectionToRestore = options?.preserveSection ? activeSection : 'top'
      saveMode(mode)
      setLastMode(mode)

      if (typeof window !== 'undefined') {
        if (window.location.pathname !== target) {
          window.history.pushState({}, '', target)
        }
        setPathname(target)

        if (sectionToRestore && sectionToRestore !== 'top') {
          window.setTimeout(() => {
            const el = document.getElementById(sectionToRestore)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 120)
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' })
        }
      }
    },
    [activeSection],
  )

  const openModeSelection = useCallback(() => {
    setSelectedProjectId(null)
    setActiveSection('top')
    navigateTo('/')
  }, [navigateTo])

  const openProject = useCallback((projectId: string | null) => {
    setSelectedProjectId(projectId)
  }, [])

  return (
    <ModeContext.Provider
      value={{
        activeMode,
        lastMode,
        activeSection,
        selectedProjectId,
        pathname,
        setActiveSection,
        openProject,
        enterMode,
        openModeSelection,
        navigateTo,
      }}
    >
      {children}
    </ModeContext.Provider>
  )
}

export function useMode(): ModeContextValue {
  const ctx = useContext(ModeContext)
  if (!ctx) throw new Error('useMode must be used within ModeProvider')
  return ctx
}
