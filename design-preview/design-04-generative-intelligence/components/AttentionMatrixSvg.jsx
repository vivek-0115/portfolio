import { useState } from 'react'

const TOKENS = ['Backend', 'APIs', 'PyTorch', 'RAG', 'LLMs']
const WEIGHTS = [
  [0.9, 0.8, 0.3, 0.4, 0.3],
  [0.8, 0.9, 0.2, 0.5, 0.4],
  [0.3, 0.2, 0.95, 0.7, 0.75],
  [0.5, 0.6, 0.7, 0.95, 0.9],
  [0.4, 0.5, 0.8, 0.9, 0.95],
]

export function AttentionMatrixSvg({ dark = false }) {
  const [activeRow, setActiveRow] = useState(3)
  const cell = 42
  const pad = 64

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {TOKENS.map((tok, i) => (
          <button
            key={tok}
            type="button"
            onClick={() => setActiveRow(i)}
            aria-pressed={activeRow === i}
            className={`rounded-md border px-2.5 py-1 dp-font-mono text-[11px] transition-colors ${
              activeRow === i
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-current/20 opacity-75 hover:opacity-100'
            }`}
          >
            {tok}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${pad + TOKENS.length * cell + 8} ${pad + TOKENS.length * cell + 8}`}
        className="h-auto w-full max-w-[300px]"
        role="img"
        aria-label="Interactive attention-weight grid illustrating relationships across Backend, APIs, PyTorch, RAG, and LLMs"
      >
        {TOKENS.map((tok, col) => (
          <text
            key={`c-${tok}`}
            x={pad + col * cell + cell / 2}
            y={pad - 12}
            textAnchor="middle"
            fontSize="9"
            fill={dark ? '#cbd5e1' : '#334155'}
            fontFamily="JetBrains Mono, monospace"
          >
            {tok}
          </text>
        ))}

        {TOKENS.map((rowTok, row) => (
          <g key={`r-${rowTok}`}>
            <text
              x={pad - 8}
              y={pad + row * cell + cell / 2 + 3}
              textAnchor="end"
              fontSize="9"
              fill={row === activeRow ? '#2563eb' : dark ? '#cbd5e1' : '#334155'}
              fontWeight={row === activeRow ? '700' : '400'}
              fontFamily="JetBrains Mono, monospace"
            >
              {rowTok}
            </text>
            {TOKENS.map((_, col) => {
              const w = WEIGHTS[row][col]
              const highlight = row === activeRow ? 1 : 0.45
              return (
                <rect
                  key={`${row}-${col}`}
                  x={pad + col * cell + 2}
                  y={pad + row * cell + 2}
                  width={cell - 4}
                  height={cell - 4}
                  rx="4"
                  fill={`rgba(37, 99, 235, ${(w * highlight).toFixed(2)})`}
                  stroke={row === activeRow ? '#3b82f6' : 'transparent'}
                  strokeWidth="1"
                />
              )
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}
