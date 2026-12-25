import { useState } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../../shared/animations/useReducedMotion.js'
import { EASINGS } from '../../shared/animations/easings.js'

const LATENT_STATES = [
  {
    id: 'explore',
    label: 'Explore',
    desc: 'Broad ideation across backend systems and AI',
    pathA: 'M60,150 C60,80 120,40 185,55 C245,68 275,120 260,180 C245,240 175,260 115,235 C75,218 60,190 60,150 Z',
    pathB: 'M85,155 C90,105 145,82 195,95 C235,105 245,150 225,190 C205,225 140,228 105,198 C88,184 82,172 85,155 Z',
    accent: '#2563eb',
  },
  {
    id: 'retrieve',
    label: 'Retrieve',
    desc: 'Grounded context via RAG, SQL, and vector search',
    pathA: 'M55,140 C75,65 160,35 225,75 C270,102 275,190 220,235 C165,275 80,240 55,180 C48,162 49,152 55,140 Z',
    pathB: 'M95,125 C120,85 190,78 220,120 C245,155 225,215 170,222 C125,228 80,195 85,155 C87,142 89,134 95,125 Z',
    accent: '#0ea5e9',
  },
  {
    id: 'synthesize',
    label: 'Synthesize',
    desc: 'Reliable APIs and GenAI workflows shipped end to end',
    pathA: 'M72,115 C110,48 210,48 250,115 C280,165 250,240 175,250 C110,260 55,215 58,155 C60,136 65,126 72,115 Z',
    pathB: 'M105,112 C145,78 212,92 224,142 C235,188 195,228 145,220 C102,214 78,176 90,136 C94,125 99,117 105,112 Z',
    accent: '#6366f1',
  },
]

export function LatentFieldVisual({ dark = false }) {
  const [active, setActive] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const reduced = useReducedMotion()
  const state = LATENT_STATES[active]

  const onMove = (e) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: nx * 14, y: ny * 14 })
  }

  return (
    <div className="space-y-4">
      <div
        className="relative flex aspect-square max-h-[330px] w-full items-center justify-center overflow-hidden border gi-frame"
        onPointerMove={onMove}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      >
        <div
          aria-hidden="true"
          className="gi-field-orb pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full blur-3xl"
          style={{ background: dark ? 'rgba(59,130,246,0.28)' : 'rgba(59,130,246,0.2)' }}
        />
        <div
          aria-hidden="true"
          className="gi-field-orb-alt pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rounded-full blur-3xl"
          style={{ background: dark ? 'rgba(124,58,237,0.28)' : 'rgba(14,165,233,0.22)' }}
        />

        <svg
          viewBox="0 0 320 300"
          className="relative z-[1] h-full w-full p-4"
          role="img"
          aria-label={`Abstract morphing latent-space geometry representing ${state.label}: ${state.desc}`}
        >
          <motion.path
            initial={{ d: LATENT_STATES[0].pathA }}
            animate={{ d: state.pathA }}
            transition={{ duration: reduced ? 0.01 : 0.7, ease: EASINGS.inOut }}
            fill="none"
            stroke={state.accent}
            strokeWidth="1.4"
            strokeOpacity="0.65"
            style={{
              transform: `translate3d(${offset.x * 0.6}px, ${offset.y * 0.6}px, 0)`,
              transformOrigin: 'center',
            }}
          />
          <motion.path
            initial={{ d: LATENT_STATES[0].pathB }}
            animate={{ d: state.pathB }}
            transition={{ duration: reduced ? 0.01 : 0.75, ease: EASINGS.inOut }}
            fill={dark ? 'rgba(96,165,250,0.1)' : 'rgba(37,99,235,0.08)'}
            stroke={dark ? '#93c5fd' : '#1d4ed8'}
            strokeWidth="1.2"
            style={{
              transform: `translate3d(${-offset.x * 0.45}px, ${-offset.y * 0.45}px, 0)`,
              transformOrigin: 'center',
            }}
          />
          <circle cx="160" cy="150" r="3" fill={state.accent} />
          <text
            x="160"
            y="174"
            textAnchor="middle"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fill={dark ? '#e2e8f0' : '#0f172a'}
          >
            {state.label.toUpperCase()}
          </text>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Latent states">
        {LATENT_STATES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`border px-3 py-1 dp-font-mono text-[11px] uppercase transition-colors ${
              active === i
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'gi-frame hover:border-blue-500'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-xs gi-muted">{state.desc}</p>
    </div>
  )
}
