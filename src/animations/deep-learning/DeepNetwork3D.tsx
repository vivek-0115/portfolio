import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../shared/useReducedMotion'

const LAYER_CONFIG = [
  { name: 'Input', x: -1.65, count: 3, color: [34, 211, 238] as const },
  { name: 'Hidden 1', x: -0.55, count: 5, color: [59, 130, 246] as const },
  { name: 'Hidden 2', x: 0.55, count: 5, color: [139, 92, 246] as const },
  { name: 'Output', x: 1.65, count: 3, color: [245, 158, 11] as const },
]

interface DNode { li: number; x: number; y: number; z: number; color: readonly [number, number, number]; phase: number }
interface DEdge { from: number; to: number; pulse: boolean; speed: number; offset: number }

const nodes: DNode[] = []
LAYER_CONFIG.forEach((layer, li) => {
  for (let i = 0; i < layer.count; i++) {
    const y = (i - (layer.count - 1) / 2) * 0.52
    const z = (i % 2 === 0 ? 1 : -1) * 0.24 + (li === 1 || li === 2 ? Math.sin(i * 1.6) * 0.18 : 0)
    nodes.push({ li, x: layer.x, y, z, color: layer.color, phase: li * 0.9 + i * 0.45 })
  }
})
const edges: DEdge[] = []
for (let i = 0; i < nodes.length; i++) {
  for (let j = 0; j < nodes.length; j++) {
    if (nodes[j].li === nodes[i].li + 1 && Math.abs(nodes[i].y - nodes[j].y) <= 1.15) {
      edges.push({
        from: i,
        to: j,
        pulse: (i * 5 + j * 11) % 4 === 0,
        speed: 0.00055 + ((i + j) % 3) * 0.00014,
        offset: ((i * 7 + j * 3) % 10) / 10,
      })
    }
  }
}

export default function DeepNetwork3D() {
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
    const tilt = { rx: 0.16, ry: -0.35, trx: 0.16, try: -0.35 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 560
      height = canvas.clientHeight || 380
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const project = (pt: { x: number; y: number; z: number }, rx: number, ry: number) => {
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const x1 = pt.x * cosY - pt.z * sinY
      const z1 = pt.x * sinY + pt.z * cosY
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const y2 = pt.y * cosX - z1 * sinX
      const z2 = pt.y * sinX + z1 * cosX
      const fov = 4.6
      const scale = fov / (fov + z2 + 1.8)
      const compact = width < 400
      const unit = Math.min(width * (compact ? 0.3 : 0.36), height * 0.34)
      return {
        sx: width / 2 + x1 * unit * scale * (compact ? 1.0 : 1.15),
        sy: height / 2 + y2 * unit * scale,
        z: z2,
        scale,
      }
    }

    const draw = (now: number) => {
      const elapsed = reduced ? 9999 : now - start
      const compact = width < 400
      const autoYaw = reduced ? -0.32 : Math.sin(elapsed * 0.00028) * (compact ? 0.22 : 0.34)
      tilt.rx += (tilt.trx - tilt.rx) * 0.05
      tilt.ry += (tilt.try + autoYaw - tilt.ry) * 0.05
      ctx.clearRect(0, 0, width, height)

      const projected = nodes.map((n) => ({
        ...project(n, tilt.rx, tilt.ry),
        n,
        appear: reduced ? 1 : Math.min(1, Math.max(0, (elapsed - n.li * 220) / 480)),
      }))

      ctx.font = compact
        ? '600 8px "JetBrains Mono", monospace'
        : '600 10px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      LAYER_CONFIG.forEach((layer, li) => {
        const p = project({ x: layer.x, y: 1.45, z: 0 }, tilt.rx, tilt.ry)
        const alpha = reduced ? 0.72 : Math.min(0.72, Math.max(0, (elapsed - li * 220) / 500))
        const label = compact ? layer.name.replace('Hidden ', 'H').toUpperCase() : layer.name.toUpperCase()
        ctx.fillStyle = `rgba(${layer.color.join(',')},${alpha})`
        ctx.fillText(label, Math.max(22, Math.min(width - 22, p.sx)), Math.min(height - 12, p.sy))
      })

      for (const e of edges) {
        const a = projected[e.from]
        const b = projected[e.to]
        const alpha = Math.min(a.appear, b.appear)
        if (alpha <= 0) continue
        const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy)
        grad.addColorStop(0, `rgba(${a.n.color.join(',')},${0.14 * alpha})`)
        grad.addColorStop(1, `rgba(${b.n.color.join(',')},${0.18 * alpha})`)
        ctx.strokeStyle = grad
        ctx.lineWidth = e.pulse ? 1.15 : 0.75
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()

        if (e.pulse && !reduced && alpha >= 0.9) {
          const t = (elapsed * e.speed + e.offset) % 1
          ctx.beginPath()
          ctx.fillStyle = `rgba(245,158,11,${0.85 * Math.sin(t * Math.PI)})`
          ctx.arc(a.sx + (b.sx - a.sx) * t, a.sy + (b.sy - a.sy) * t, 2.2 * ((a.scale + b.scale) / 2), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      const sorted = [...projected].sort((a, b) => b.z - a.z)
      for (const p of sorted) {
        if (p.appear <= 0) continue
        const w = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(elapsed * 0.0022 - p.n.li * 1.1 + p.n.phase)
        const r = (4.8 + w * 1.6) * p.scale
        ctx.beginPath()
        ctx.fillStyle = `rgba(${p.n.color.join(',')},${(0.16 + w * 0.14) * p.appear})`
        ctx.arc(p.sx, p.sy, r * 2.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.fillStyle = `rgba(${p.n.color.join(',')},${p.appear})`
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${0.7 * p.appear})`
        ctx.arc(p.sx - r * 0.25, p.sy - r * 0.25, r * 0.28, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      if (!running || !inView || reduced) { rafId = null; return }
      draw(now)
      rafId = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      tilt.trx = 0.16 + ((e.clientY - rect.top) / rect.height - 0.5) * 0.35
      tilt.try = -0.15 + ((e.clientX - rect.left) / rect.width - 0.5) * 0.45
    }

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
    draw(performance.now())
    if (!reduced) rafId = requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io?.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D-projected neural network showing Input, Hidden 1, Hidden 2, and Output layers"
      className="h-[320px] w-full sm:h-[380px]"
    />
  )
}
