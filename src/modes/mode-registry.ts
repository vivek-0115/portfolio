import type { ModeConfig, ModeId } from '../types/design-mode'

// Primary SEO canonical & default mode selected by owner
export const DEFAULT_MODE_ID: ModeId = 'machine-learning-lab'

export const MODE_LIST: ModeConfig[] = [
  {
    id: 'neural-cosmos',
    slug: 'neural-cosmos',
    path: '/portfolio/neural-cosmos',
    name: 'Neural Cosmos',
    shortName: 'Neural Cosmos',
    tagline: 'Neural world',
    description:
      'Living neural network experience with sequential node illumination, traveling signal pulses, and deep blue-violet-cyan depth.',
    polarity: 'Deep Dark (#050812)',
    accent: '#22d3ee',
    swatches: ['#050812', '#172554', '#7c3aed', '#22d3ee'],
    isDarkDefault: true,
    graphicsLabel: 'Canvas 2D + Motion',
    highlights: [
      'Sequential neural node & connection illumination',
      'Traveling signal pulses with damped pointer parallax',
    ],
    seoTitle: 'Vivek Kumar — Backend & AI Engineer (Neural Cosmos)',
    seoDescription:
      'Portfolio of Vivek Kumar, Backend & AI Engineer specializing in Python, FastAPI, Machine Learning, Deep Learning, and Generative AI.',
  },
  {
    id: 'machine-learning-lab',
    slug: 'machine-learning-lab',
    path: '/portfolio/machine-learning-lab',
    name: 'Machine Learning Lab',
    shortName: 'ML Lab',
    tagline: 'Research world',
    description:
      'Scientific ML research environment with crisp paper grids, representative animated curves, interactive pipeline schematic, and filterable skills index.',
    polarity: 'Crisp Paper (#F6F6F2)',
    accent: '#1d4ed8',
    swatches: ['#f6f6f2', '#e2e8f0', '#059669', '#1d4ed8'],
    isDarkDefault: false,
    graphicsLabel: 'SVG Charts + Grid',
    highlights: [
      'Representative learning curve w/ non-benchmark disclaimer',
      'Interactive 4-stage pipeline & filterable skills index',
    ],
    seoTitle: 'Vivek Kumar — Backend & AI Engineer | ML, Deep Learning & GenAI',
    seoDescription:
      'Vivek Kumar (Bytes Code) — BS Data Science & ML, IIT Madras. Building scalable backend APIs, machine learning pipelines, and GenAI applications.',
  },
  {
    id: 'deep-learning-dimension',
    slug: 'deep-learning-dimension',
    path: '/portfolio/deep-learning-dimension',
    name: 'Deep Learning Dimension',
    shortName: 'Deep Learning',
    tagline: '3D Dimension',
    description:
      'Cinematic layered architecture featuring a lazy-loaded 3D-projected neural network (Input → Hidden 1 → Hidden 2 → Output) with zero heavy WebGL bloat.',
    polarity: 'Obsidian (#06070D)',
    accent: '#8b5cf6',
    swatches: ['#06070d', '#3b82f6', '#8b5cf6', '#f59e0b'],
    isDarkDefault: true,
    graphicsLabel: 'Lazy 3D Canvas',
    highlights: [
      '3D-projected neural stack w/ orbital motion & pointer tilt',
      'Input → Hidden Layers → Output storytelling flow',
    ],
    seoTitle: 'Vivek Kumar — Backend & AI Engineer (Deep Learning Dimension)',
    seoDescription:
      'Layered deep-learning architecture portfolio for Vivek Kumar, showcasing backend systems, ML pipelines, and GenAI engineering.',
  },
  {
    id: 'generative-intelligence',
    slug: 'generative-intelligence',
    path: '/portfolio/generative-intelligence',
    name: 'Generative Intelligence',
    shortName: 'Generative AI',
    tagline: 'Creative world',
    description:
      'Editorial generative-AI experience with evolving gradient fields, morphing latent-space geometry, interactive attention matrix, and light/dark balance.',
    polarity: 'Adaptive (#F7F4EC ↔ #0F1014)',
    accent: '#2563eb',
    swatches: ['#f7f4ec', '#0f1014', '#2563eb', '#6366f1'],
    isDarkDefault: false,
    graphicsLabel: 'Morphing SVG + Fields',
    highlights: [
      'Morphing Explore / Retrieve / Synthesize latent geometry',
      'Interactive self-attention focus grid + polarity toggle',
    ],
    seoTitle: 'Vivek Kumar — Backend & AI Engineer (Generative Intelligence)',
    seoDescription:
      'Generative AI & latent-space inspired portfolio for Vivek Kumar (Bytes Code), featuring real backend and AI engineering projects.',
  },
]

export const MODE_MAP: Record<ModeId, ModeConfig> = Object.fromEntries(
  MODE_LIST.map((m) => [m.id, m]),
) as Record<ModeId, ModeConfig>

export function parseModeFromPath(pathname: string): ModeId | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'
  const match = MODE_LIST.find((m) => m.path === clean)
  return match ? match.id : null
}

export function getCanonicalPath(): string {
  return MODE_MAP[DEFAULT_MODE_ID].path
}
