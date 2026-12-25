import { useState } from 'react'

// Representative illustrative curves only — NOT actual benchmark or model metrics.
const STAGES = [
  { id: 'init', label: 'Init', x: 56, desc: 'Data ingestion & baseline setup' },
  { id: 'train', label: 'Fit', x: 168, desc: 'Iterative representation learning' },
  { id: 'eval', label: 'Validate', x: 280, desc: 'Generalization & error checks' },
  { id: 'serve', label: 'Deploy', x: 380, desc: 'FastAPI serving & reliability' },
]

const SCATTER_POINTS = [
  { x: 64, y: 122 }, { x: 88, y: 108 }, { x: 112, y: 92 }, { x: 138, y: 84 },
  { x: 164, y: 74 }, { x: 192, y: 66 }, { x: 222, y: 58 }, { x: 252, y: 52 },
  { x: 282, y: 47 }, { x: 314, y: 43 }, { x: 344, y: 40 }, { x: 374, y: 38 },
]

export function LossCurveChart() {
  const [activeStage, setActiveStage] = useState(0)
  const current = STAGES[activeStage]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="dp-font-mono text-[10px] uppercase tracking-widest text-slate-600">
          Fig. 02 — Representative learning curve
        </p>
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Workflow stages">
          {STAGES.map((stage, i) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={activeStage === i}
              onClick={() => setActiveStage(i)}
              className={`border px-2 py-0.5 dp-font-mono text-[10px] uppercase transition-colors ${
                activeStage === i
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-900/15 bg-white text-slate-600 hover:border-blue-700/50'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 420 175"
        className="h-auto w-full border border-slate-900/10 bg-white"
        role="img"
        aria-label="Illustrative training and validation curve diagram showing Init, Fit, Validate, and Deploy stages. Not real benchmark data."
      >
        {/* Grid lines */}
        {[35, 68, 101, 134].map((y) => (
          <line key={y} x1="42" y1={y} x2="394" y2={y} stroke="rgba(15,23,42,0.08)" strokeWidth="1" />
        ))}
        {[56, 168, 280, 380].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="145" stroke="rgba(15,23,42,0.06)" strokeWidth="1" />
        ))}

        {/* Active stage indicator line */}
        <line
          x1={current.x}
          y1="20"
          x2={current.x}
          y2="145"
          stroke="#1d4ed8"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          style={{ transition: 'transform 260ms cubic-bezier(0.23, 1, 0.32, 1)' }}
        />

        {/* Illustrative Train curve */}
        <path
          d="M 48 134 C 90 96, 145 70, 215 54 S 325 36, 390 34"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="2.2"
          className="ml-curve-draw"
        />

        {/* Illustrative Validation curve */}
        <path
          d="M 48 138 C 92 108, 150 82, 215 68 S 325 50, 390 47"
          fill="none"
          stroke="#059669"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          className="ml-curve-draw-delayed"
        />

        {/* Scatter observations */}
        {SCATTER_POINTS.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3"
            fill="#1d4ed8"
            className="ml-dot"
            style={{ animationDelay: `${180 + i * 70}ms` }}
          />
        ))}

        {/* Axes labels */}
        <text x="48" y="162" fontSize="9" fill="#64748b" fontFamily="JetBrains Mono, monospace">
          Init
        </text>
        <text x="160" y="162" fontSize="9" fill="#64748b" fontFamily="JetBrains Mono, monospace">
          Fit
        </text>
        <text x="264" y="162" fontSize="9" fill="#64748b" fontFamily="JetBrains Mono, monospace">
          Validate
        </text>
        <text x="358" y="162" fontSize="9" fill="#64748b" fontFamily="JetBrains Mono, monospace">
          Deploy
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-4 dp-font-mono text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-blue-700" aria-hidden="true" />
            Train trend
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-b border-dashed border-emerald-600" aria-hidden="true" />
            Val trend
          </span>
        </div>
        <span className="text-slate-600">
          <strong className="dp-font-mono text-blue-700">{current.label}:</strong> {current.desc}
        </span>
      </div>

      <p className="border-l-2 border-amber-500/70 pl-2.5 text-[11px] text-slate-600">
        Illustrative conceptual visual only — does not represent real benchmark scores or research metrics.
      </p>
    </div>
  )
}
