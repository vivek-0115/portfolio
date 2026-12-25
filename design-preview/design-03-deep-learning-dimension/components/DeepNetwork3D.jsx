import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../shared/animations/useReducedMotion.js'

const LAYER_CONFIG = [
  { name: 'Input', x: -1.65, count: 3, color: [34, 211, 238] },
  { name: 'Hidden 1', x: -0.55, count: 5, color: [59, 130, 246] },
  { name: 'Hidden 2', x: 0.55, count: 5, color: [139, 92, 246] },
  { name: 'Output', x: 1.65, count: 3, color: [245, 158, 11] },
]

function build3DNetwork() {
  const nodes = []
  LAYER_CONFIG.forEach((layer, li) => {
    for (let i = 0; i < layer.count; i++) {
      const y = (i - (layer.count - 1) / 2) * 0.52
      const z = ((i % 2 === 0 ? 1 : -1) * 0.24) + (li === 1 || li === 2 ? Math.sin(i * 1.6) * 0.18 : 0)
      nodes.push({
        li,
        name: layer.name,
        x: layer.x,
        y,
        z,
        color: layer.color,
        phase: li * 0.9 + i * 0.45,
      })
    }
  })

  const edges = []
  for (let i = 0; i < nodes.length; i++) {
    for (let j = 0; j < nodes.length; j++) {
      if (nodes[j].li === nodes[i].li + 1) {
        if (Math.abs(nodes[i].y - nodes[j].y) <= 1.15) {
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
  }
  return { nodes, edges }
}

const NET = build3DNetwork()

export default function DeepNetwork3D() {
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
    const tilt = { rx: 0.16, ry: -0.35, trx: 0.16, try: -0.35 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 560
      height = canvas.clientHeight || 380
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const project = (node, rx, ry) => {
      // Y-axis rotation
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const x1 = node.x * cosY - node.z * sinY
      const z1 = node.x * sinY + node.z * cosY
      // X-axis rotation
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const y2 = node.y * cosX - z1 * sinX
      const z2 = node.y * sinX + z1 * cosX

      const fov = 4.6
      const scale = fov / (fov + z2 + 1.8)
      const unit = Math.min(width, height) * 0.34
      return {
        sx: width / 2 + x1 * unit * scale * 1.15,
        sy: height / 2 + y2 * unit * scale,
        z: z2,
        scale,
      }
    }

    const draw = (now) => {
      const elapsed = reduced ? 9999 : now - startTime
      const autoYaw = reduced ? -0.32 : Math.sin(elapsed * 0.00028) * 0.34
      tilt.rx += (tilt.trx - tilt.rx) * 0.05
      tilt.ry += (tilt.try + autoYaw - tilt.ry) * 0.05

      ctx.clearRect(0, 0, width, height)

      const projected = NET.nodes.map((n) => {
        const appear = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - n.li * 220) / 480))
        return { ...project(n, tilt.rx, tilt.ry), n, appear }
      })

      // Subtle layer labels along bottom
      ctx.font = '600 10px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      LAYER_CONFIG.forEach((layer, li) => {
        const p = project({ x: layer.x, y: 1.45, z: 0 }, tilt.rx, tilt.ry)
        const alpha = reduced ? 0.72 : Math.min(0.72, Math.max(0, (elapsed - li * 220) / 500))
        ctx.fillStyle = `rgba(${layer.color.join(',')}, ${alpha})`
        ctx.fillText(layer.name.toUpperCase(), p.sx, Math.min(height - 14, p.sy))
      })

      // Draw connections
      for (const e of NET.edges) {
        const a = projected[e.from]
        const b = projected[e.to]
        const alpha = Math.min(a.appear, b.appear)
        if (alpha <= 0) continue

        const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy)
        grad.addColorStop(0, `rgba(${a.n.color.join(',')}, ${0.14 * alpha})`)
        grad.addColorStop(1, `rgba(${b.n.color.join(',')}, ${0.18 * alpha})`)
        ctx.strokeStyle = grad
        ctx.lineWidth = e.pulse ? 1.15 : 0.75
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()

        // Signal packet
        if (e.pulse && !reduced && alpha >= 0.9) {
          const t = (elapsed * e.speed + e.offset) % 1
          const px = a.sx + (b.sx - a.sx) * t
          const py = a.sy + (b.sy - a.sy) * t
          ctx.beginPath()
          ctx.fillStyle = `rgba(245, 158, 11, ${0.85 * Math.sin(t * Math.PI)})`
          ctx.arc(px, py, 2.2 * ((a.scale + b.scale) / 2), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Depth-sort nodes
      const sorted = [...projected].sort((a, b) => b.z - a.z)
      for (const p of sorted) {
        if (p.appear <= 0) continue
        const pulseWave = reduced
          ? 0.5
          : 0.5 + 0.5 * Math.sin(elapsed * 0.0022 - p.n.li * 1.1 + p.n.phase)
        const r = (4.8 + pulseWave * 1.6) * p.scale

        ctx.beginPath()
        ctx.fillStyle = `rgba(${p.n.color.join(',')}, ${(0.16 + pulseWave * 0.14) * p.appear})`
        ctx.arc(p.sx, p.sy, r * 2.4, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = `rgba(${p.n.color.join(',')}, ${p.appear})`
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${0.7 * p.appear})`
        ctx.arc(p.sx - r * 0.25, p.sy - r * 0.25, r * 0.28, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now) => {
      if (!running || reduced) return
      draw(now)
      rafId = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      tilt.trx = 0.16 + ny * 0.35
      tilt.try = -0.15 + nx * 0.45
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
    canvas.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)

    return () => {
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
      aria-label="Interactive 3D-projected neural network showing Input, Hidden 1, Hidden 2, and Output layers with sequential signal transmission"
      className="h-[320px] w-full sm:h-[380px]"
    />
  )
}
