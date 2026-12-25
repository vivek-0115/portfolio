export const ROUTES = [
  {
    path: '/',
    id: 'gallery',
    shortLabel: 'Gallery',
    title: 'Design Comparison Gallery — Vivek Kumar (Bytes Code)',
    description:
      'Comparison gallery for four completed AI/ML-inspired portfolio prototypes for Vivek Kumar, Backend & AI Engineer.',
    polarity: 'Dark Studio',
    signature: 'Side-by-side comparison hub',
    tech: 'React 19 · Motion · Tailwind v4 · Static Prerender',
  },
  {
    path: '/design-01-neural-cosmos',
    id: 'design-01',
    shortLabel: '01 Neural Cosmos',
    name: 'Neural Cosmos',
    title: '01 Neural Cosmos — Portfolio Preview · Vivek Kumar',
    description:
      'Living neural-network portfolio prototype with deep blue, violet, and cyan accents, sequential node illumination, and traveling signal pulses.',
    polarity: 'Deep Dark (#050812)',
    signature: 'Living neural network hero',
    tech: 'Canvas 2D + Motion + CSS',
    accent: '#22d3ee',
    swatches: ['#050812', '#172554', '#7c3aed', '#22d3ee'],
    highlights: [
      'Sequential node/edge illumination with traveling signal pulses',
      'Controlled pointer parallax & reduced-motion static alternative',
      'Full sections: About, Education, Skills, Projects, Contact, Footer',
    ],
  },
  {
    path: '/design-02-ml-lab',
    id: 'design-02',
    shortLabel: '02 ML Lab',
    name: 'Machine Learning Lab',
    title: '02 Machine Learning Lab — Portfolio Preview · Vivek Kumar',
    description:
      'Scientific ML research environment portfolio prototype with representative animated learning curves, interactive pipeline schematic, and filterable skills index.',
    polarity: 'Crisp Paper (#F6F6F2)',
    signature: 'Research notebook & curves',
    tech: 'SVG Charts + CSS Grid + Motion',
    accent: '#1d4ed8',
    swatches: ['#f6f6f2', '#e2e8f0', '#059669', '#1d4ed8'],
    highlights: [
      'Animated representative learning curve w/ explicit non-benchmark label',
      'Interactive 4-stage pipeline schematic & skill tier filtering',
      'Expandable study-style project cards for Quiz Master & HomeEase',
    ],
  },
  {
    path: '/design-03-deep-learning-dimension',
    id: 'design-03',
    shortLabel: '03 DL Dimension',
    name: 'Deep Learning Dimension',
    title: '03 Deep Learning Dimension — Portfolio Preview · Vivek Kumar',
    description:
      'Cinematic deep-learning architecture prototype featuring a lazy-loaded 3D-projected neural network (Input, Hidden 1, Hidden 2, Output) with zero WebGL overhead.',
    polarity: 'Obsidian (#06070D)',
    signature: '3D-projected layered network',
    tech: 'Lazy 3D Canvas + SVG + Motion',
    accent: '#8b5cf6',
    swatches: ['#06070d', '#3b82f6', '#8b5cf6', '#f59e0b'],
    highlights: [
      'Lazy-loaded 3D-projected network w/ orbital rotation & pointer tilt',
      'Input → Hidden Layers → Output section progression',
      'Restrained warm amber focal accents & zero heavy WebGL bundle',
    ],
  },
  {
    path: '/design-04-generative-intelligence',
    id: 'design-04',
    shortLabel: '04 Gen Intelligence',
    name: 'Generative Intelligence',
    title: '04 Generative Intelligence — Portfolio Preview · Vivek Kumar',
    description:
      'Artistic generative-AI portfolio prototype with evolving gradient fields, morphing latent-space SVG geometry, and an interactive self-attention matrix.',
    polarity: 'Adaptive (#F7F4EC ↔ #0F1014)',
    signature: 'Morphing latent space + attention',
    tech: 'Morphing SVG + CSS Fields + Motion',
    accent: '#2563eb',
    swatches: ['#f7f4ec', '#0f1014', '#2563eb', '#6366f1'],
    highlights: [
      'Smoothly evolving gradient fields + morphing Explore/Retrieve/Synthesize SVG',
      'Interactive self-attention focus grid over core stack tokens',
      'Balanced light ↔ dark toggle preserving editorial contrast',
    ],
  },
]

export const PROTOTYPES = ROUTES.filter((r) => r.id !== 'gallery')

export function getRouteMeta(pathname) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'
  return ROUTES.find((r) => r.path === normalized) || ROUTES[0]
}
