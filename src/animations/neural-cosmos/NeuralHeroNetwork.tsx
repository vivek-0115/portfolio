import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../shared/useReducedMotion'

const LAYERS = [
  { x: 0.12, nodes: [0.22, 0.42, 0.62, 0.82], color: '#38bdf8' },
  { x: 0.36, nodes: [0.16, 0.34, 0.52, 0.7, 0.86], color: '#60a5fa' },
  { x: 0.64, nodes: [0.2, 0.4, 0.6, 0.8], color: '#8b5cf6' },
  { x: 0.88, nodes: [0.32, 0.52, 0.72], color: '#22d3ee' },
]

interface NNode { li: number; bx: number; by: number; color: string; appearAt: number; phase: number }
interface NEdge { from: number; to: number; appearAt: number; pulse: boolean; speed: number; offset: number }

const nodes: NNode[] = []
LAYERS.forEach((layer, li) => {
  layer.nodes.forEach((by, ni) => {
    nodes.push({ li, bx: layer.x, by, color: layer.color, appearAt: li * 220 + ni * 60, phase: li * 1.1 + ni * 0.7 })
  })
})
const edges: NEdge[] = []
for (let i = 0; i < nodes.length; i++) {
  for (let j = 0; j < nodes.length; j++) {
    if (nodes[j].li === nodes[i].li + 1 && Math.abs(nodes[i].by - nodes[j].by) < 0.36) {
      edges.push({
        from: i,
        to: j,
        appearAt: nodes[j].appearAt + 100,
        pulse: (i * 7 + j * 13) % 5 === 0,
        speed: 0.00045 + ((i + j) % 4) * 0.00012,
        offset: ((i * 3 + j) % 10) / 10,
      })
    }
  }
}

export function NeuralHeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId: number | null = null
    let running = true
    let inView = true
    const start = performance.now()
    const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: false }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 600
      height = canvas.clientHeight || 480
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const render = (now: number) => {
      const elapsed = reduced ? 9999 : now - start
      const isMobile = width < 640
      ptr.x += (ptr.tx - ptr.x) * 0.06
      ptr.y += (ptr.ty - ptr.y) * 0.06
      ctx.clearRect(0, 0, width, height)

      const pos = nodes.map((n) => {
        const depth = (n.li - 1.5) * (isMobile ? 3 : 8)
        const dx = reduced || isMobile ? 0 : Math.sin(elapsed * 0.0007 + n.phase) * 3
        const dy = reduced || isMobile ? 0 : Math.cos(elapsed * 0.0006 + n.phase) * 3
        return {
          x: n.bx * width + dx + (ptr.active ? (ptr.x - 0.5) * depth : 0),
          y: n.by * height + dy + (ptr.active ? (ptr.y - 0.5) * depth : 0),
          a: Math.min(1, Math.max(0, (elapsed - n.appearAt) / 400)),
        }
      })

      for (const e of edges) {
        const a = pos[e.from]
        const b = pos[e.to]
        const alpha = Math.min(1, Math.max(0, (elapsed - e.appearAt) / 460))
        if (alpha <= 0) continue
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        grad.addColorStop(0, `rgba(96,165,250,${0.14 * alpha})`)
        grad.addColorStop(0.5, `rgba(139,92,246,${0.2 * alpha})`)
        grad.addColorStop(1, `rgba(34,211,238,${0.18 * alpha})`)
        ctx.strokeStyle = grad
        ctx.lineWidth = e.pulse ? 1.25 : 0.9
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()

        if (e.pulse && !reduced && !isMobile && elapsed > e.appearAt) {
          const t = (elapsed * e.speed + e.offset) % 1
          ctx.beginPath()
          ctx.fillStyle = `rgba(34,211,238,${0.85 * Math.sin(t * Math.PI)})`
          ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 2.3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      nodes.forEach((n, i) => {
        const p = pos[i]
        if (p.a <= 0) return
        ctx.beginPath()
        ctx.fillStyle = `rgba(56,189,248,${0.14 * p.a})`
        ctx.arc(p.x, p.y, 11, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.globalAlpha = p.a
        ctx.fillStyle = n.color
        ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      })
    }

    const loop = (now: number) => {
      if (!running || !inView || reduced) { rafId = null; return }
      render(now)
      rafId = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (e.clientY < rect.top || e.clientY > rect.bottom) return
      ptr.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      ptr.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
      ptr.active = true
    }

    const onLeave = () => { ptr.active = false; ptr.tx = 0.5; ptr.ty = 0.5 }
    const syncLoop = () => {
      const shouldRun = running && inView && !reduced
      if (shouldRun && !rafId) rafId = requestAnimationFrame(loop)
      if (!shouldRun && rafId) { cancelAnimationFrame(rafId); rafId = null }
    }
    const onVis = () => { running = !document.hidden; syncLoop() }

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            syncLoop()
          })
        : null
    io?.observe(canvas)

    resize()
    render(performance.now())
    if (!reduced) rafId = requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io?.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
}
