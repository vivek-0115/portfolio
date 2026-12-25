export type ModeId =
  | 'neural-cosmos'
  | 'machine-learning-lab'
  | 'deep-learning-dimension'
  | 'generative-intelligence'

export interface ModeConfig {
  id: ModeId
  slug: string
  path: `/portfolio/${ModeId}`
  name: string
  shortName: string
  tagline: string
  description: string
  polarity: string
  accent: string
  swatches: [string, string, string, string]
  isDarkDefault: boolean
  graphicsLabel: string
  highlights: string[]
  seoTitle: string
  seoDescription: string
}

export interface ModeContextValue {
  activeMode: ModeId | null
  lastMode: ModeId | null
  activeSection: string
  selectedProjectId: string | null
  pathname: string
  setActiveSection: (id: string) => void
  openProject: (projectId: string | null) => void
  enterMode: (mode: ModeId, options?: { preserveSection?: boolean }) => void
  openModeSelection: () => void
  navigateTo: (path: string) => void
}
