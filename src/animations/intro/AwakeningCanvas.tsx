import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../shared/useReducedMotion'

export function AwakeningCanvas() {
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
    const start = performance.now()
    let pts: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = []

    const seed = () => {
      const cap = width < 768 ? 22 : width < 1024 ? 36 : 54
      const count = Math.min(cap, Math.max(14, Math.floor((width * height) / 28000)))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 1 + Math.random() * 1.4,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const draw = (now: number) => {
      const alpha = reduced ? 0.5 : Math.min(0.75, (now - start) / 1100)
      ctx.clearRect(0, 0, width, height)

      // Subtle concentric intelligence rings
      const cx = width / 2
      const cy = height * 0.36
      const maxR = Math.min(width, height) * 0.48
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(148, 163, 184, ${0.06 * alpha})`
        ctx.lineWidth = 1
        ctx.arc(cx, cy, (maxR * i) / 3, 0, Math.PI * 2)
        ctx.stroke()
      }

      for (const p of pts) {
        if (!reduced) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10
        }
        ctx.beginPath()
        ctx.fillStyle = `rgba(186, 230, 253, ${0.55 * alpha})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 130) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 130) * 0.14 * alpha})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const loop = (now: number) => {
      if (!running || reduced) return
      draw(now)
      rafId = requestAnimationFrame(loop)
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
    draw(performance.now())
    if (!reduced) rafId = requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  )
}
