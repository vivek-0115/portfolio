import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../shared/animations/useReducedMotion.js'

const LAYERS = [
  { x: 0.12, nodes: [0.22, 0.42, 0.62, 0.82], color: '#38bdf8' },
  { x: 0.36, nodes: [0.16, 0.34, 0.52, 0.7, 0.86], color: '#60a5fa' },
  { x: 0.64, nodes: [0.2, 0.4, 0.6, 0.8], color: '#8b5cf6' },
  { x: 0.88, nodes: [0.32, 0.52, 0.72], color: '#22d3ee' },
]

function buildGraph() {
  const nodes = []
  LAYERS.forEach((layer, li) => {
    layer.nodes.forEach((y, ni) => {
      nodes.push({
        id: `${li}-${ni}`,
        li,
        bx: layer.x,
        by: y,
        color: layer.color,
        appearAt: li * 260 + ni * 70,
        phase: li * 1.1 + ni * 0.7,
      })
    })
  })

  const edges = []
  for (let i = 0; i < nodes.length; i++) {
    for (let j = 0; j < nodes.length; j++) {
      if (nodes[j].li === nodes[i].li + 1) {
        const dy = Math.abs(nodes[i].by - nodes[j].by)
        if (dy < 0.36) {
          edges.push({
            from: i,
            to: j,
            appearAt: nodes[j].appearAt + 120,
            pulse: (i * 7 + j * 13) % 5 === 0,
            speed: 0.00045 + ((i + j) % 4) * 0.00012,
            offset: ((i * 3 + j) % 10) / 10,
          })
        }
      }
    }
  }
  return { nodes, edges }
}

const GRAPH = buildGraph()

export function NeuralHeroNetwork() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = null
    let running = true
    const startTime = performance.now()
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: false }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 600
      height = canvas.clientHeight || 480
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const renderFrame = (now) => {
      const elapsed = reduced ? 9999 : now - startTime
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      ctx.clearRect(0, 0, width, height)

      const positions = GRAPH.nodes.map((n) => {
        const depth = (n.li - 1.5) * 8
        const driftX = reduced ? 0 : Math.sin(elapsed * 0.0007 + n.phase) * 3
        const driftY = reduced ? 0 : Math.cos(elapsed * 0.0006 + n.phase) * 3
        const px = pointer.active ? (pointer.x - 0.5) * depth : 0
        const py = pointer.active ? (pointer.y - 0.5) * depth : 0
        return {
          x: n.bx * width + driftX + px,
          y: n.by * height + driftY + py,
          alpha: Math.min(1, Math.max(0, (elapsed - n.appearAt) / 420)),
        }
      })

      // Draw edges sequentially
      for (const e of GRAPH.edges) {
        const a = positions[e.from]
        const b = positions[e.to]
        const alpha = Math.min(1, Math.max(0, (elapsed - e.appearAt) / 500))
        if (alpha <= 0) continue

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        grad.addColorStop(0, `rgba(96, 165, 250, ${0.14 * alpha})`)
        grad.addColorStop(0.5, `rgba(139, 92, 246, ${0.2 * alpha})`)
        grad.addColorStop(1, `rgba(34, 211, 238, ${0.18 * alpha})`)

        ctx.strokeStyle = grad
        ctx.lineWidth = e.pulse ? 1.25 : 0.9
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()

        // Signal particle traveling along selected connections
        if (e.pulse && !reduced && elapsed > e.appearAt) {
          const t = (elapsed * e.speed + e.offset) % 1
          const sx = a.x + (b.x - a.x) * t
          const sy = a.y + (b.y - a.y) * t
          ctx.beginPath()
          ctx.fillStyle = `rgba(34, 211, 238, ${0.85 * Math.sin(t * Math.PI)})`
          ctx.arc(sx, sy, 2.3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Draw nodes
      GRAPH.nodes.forEach((n, i) => {
        const p = positions[i]
        if (p.alpha <= 0) return

        ctx.beginPath()
        ctx.fillStyle = `rgba(56, 189, 248, ${0.14 * p.alpha})`
        ctx.arc(p.x, p.y, 11, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = n.color
        ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      })
    }

    const loop = (now) => {
      if (!running || reduced) return
      renderFrame(now)
      rafId = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      if (e.clientY < rect.top || e.clientY > rect.bottom) return
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
      pointer.active = true
    }

    const onLeave = () => {
      pointer.active = false
      pointer.tx = 0.5
      pointer.ty = 0.5
    }

    const onVis = () => {
      running = !document.hidden
      if (running && !reduced && !rafId) rafId = requestAnimationFrame(loop)
      if (!running && rafId) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    resize()
    renderFrame(performance.now())
    if (!reduced) rafId = requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  )
}
