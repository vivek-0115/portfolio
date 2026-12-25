import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion.js'

export function ParticleCanvas({
  color = '59, 130, 246',
  linkColor = '96, 165, 250',
  density = 18000,
  maxNodes = 72,
  maxDistance = 120,
  className = '',
}) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let nodes = []
    let rafId = null
    let active = true
    const pointer = { x: -9999, y: -9999, inside: false }

    const spawn = () => {
      const count = Math.min(maxNodes, Math.max(24, Math.floor((width * height) / density)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 1 + Math.random() * 1.8,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      spawn()
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        if (!reduced) {
          if (pointer.inside) {
            const dx = pointer.x - n.x
            const dy = pointer.y - n.y
            const dist = Math.hypot(dx, dy)
            if (dist < 140 && dist > 0.01) {
              n.vx += (dx / dist) * 0.012
              n.vy += (dy / dist) * 0.012
              n.vx *= 0.96
              n.vy *= 0.96
            }
          }
          n.x += n.vx
          n.y += n.vy
          if (n.x < -10) n.x = width + 10
          if (n.x > width + 10) n.x = -10
          if (n.y < -10) n.y = height + 10
          if (n.y > height + 10) n.y = -10
        }

        ctx.beginPath()
        ctx.fillStyle = `rgba(${color}, 0.7)`
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxDistance) {
            ctx.strokeStyle = `rgba(${linkColor}, ${(1 - dist / maxDistance) * 0.22})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
    }

    const tick = () => {
      if (!active || reduced) return
      drawFrame()
      rafId = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.inside = true
    }

    const onLeave = () => {
      pointer.inside = false
    }

    const onVisibility = () => {
      active = !document.hidden
      if (active && !reduced && !rafId) rafId = requestAnimationFrame(tick)
      if (!active && rafId) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    resize()
    drawFrame()
    if (!reduced) rafId = requestAnimationFrame(tick)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [color, linkColor, density, maxNodes, maxDistance, reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full ${className}`}
    />
  )
}
