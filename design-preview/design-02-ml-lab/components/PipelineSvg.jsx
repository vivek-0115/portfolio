import { useState } from 'react'

const STEPS = [
  { id: 'ingest', x: 10, label: 'INGEST', sub: 'SQL / Docs', detail: 'Structured SQL models, PDFs, and raw datasets.' },
  { id: 'process', x: 158, label: 'PROCESS', sub: 'FastAPI / Redis', detail: 'REST services, caching, and Celery async tasks.' },
  { id: 'model', x: 306, label: 'MODEL', sub: 'PyTorch / RAG', detail: 'ML/DL pipelines, LangChain, LangGraph, and LLMs.' },
  { id: 'serve', x: 454, label: 'SERVE', sub: 'REST / UI', detail: 'Reliable APIs paired with responsive web interfaces.' },
]

export function PipelineSvg() {
  const [selected, setSelected] = useState(0)

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 584 104"
        className="h-auto w-full"
        role="img"
        aria-label="Interactive ML engineering pipeline schematic: Ingest to Process to Model to Serve"
      >
        {STEPS.map((s, i) => {
          const active = i === selected
          return (
            <g
              key={s.id}
              onClick={() => setSelected(i)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={s.x}
                y="14"
                width="120"
                height="74"
                rx="4"
                fill={active ? '#eff6ff' : '#ffffff'}
                stroke={active ? '#1d4ed8' : 'rgba(17,19,24,0.2)'}
                strokeWidth={active ? '1.8' : '1'}
              />
              <text
                x={s.x + 60}
                y="45"
                textAnchor="middle"
                fill={active ? '#1d4ed8' : '#0f172a'}
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {s.label}
              </text>
              <text
                x={s.x + 60}
                y="65"
                textAnchor="middle"
                fill="#475569"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {s.sub}
              </text>
              {i < STEPS.length - 1 ? (
                <path
                  d={`M ${s.x + 122} 51 L ${STEPS[i + 1].x - 2} 51`}
                  stroke="#1d4ed8"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
              ) : null}
            </g>
          )
        })}
      </svg>
      <p className="text-xs text-slate-700">
        <span className="dp-font-mono font-semibold text-blue-700">
          [{STEPS[selected].label}]
        </span>{' '}
        {STEPS[selected].detail}
      </p>
    </div>
  )
}
