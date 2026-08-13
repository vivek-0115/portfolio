<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let canvas
let ctx
let spriteLight
let spriteDark
let particles = []
let width = 0
let height = 0
let rafId = null
let running = true

let isDark = document.documentElement.classList.contains('dark')
let themeObserver

const mouse = { x: -9999, y: -9999, active: false }

const MAX_DISTANCE = 110
const ATTRACT_RADIUS = 150

function createSprite(r, g, b, midAlpha) {
  const size = 64
  const s = document.createElement('canvas')
  s.width = size
  s.height = size
  const c = s.getContext('2d')
  const gradient = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.95)`)
  gradient.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${midAlpha})`)
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  c.fillStyle = gradient
  c.fillRect(0, 0, size, size)
  return s
}

function spawnParticles() {
  particles = []
  const count = Math.min(90, Math.max(28, Math.floor((width * height) / 18000)))

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 0.6 + Math.random() * 1.8,
      flicker: 0.0006 + Math.random() * 0.0012,
      phase: Math.random() * Math.PI * 2
    })
  }
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  spawnParticles()
}

function draw(now) {
  if (!running) return

  ctx.clearRect(0, 0, width, height)

  const t = now || performance.now()

  const boost = isDark ? 1 : 1.15
  const sprite = isDark ? spriteDark : spriteLight

  for (const p of particles) {
    if (mouse.active) {
      const dx = mouse.x - p.x
      const dy = mouse.y - p.y
      const dist = Math.hypot(dx, dy)
      if (dist < ATTRACT_RADIUS && dist > 0.001) {
        const pull = (1 - dist / ATTRACT_RADIUS) * 0.45
        p.vx += (dx / dist) * pull
        p.vy += (dy / dist) * pull
        p.vx *= 0.88
        p.vy *= 0.88
        const speed = Math.hypot(p.vx, p.vy)
        if (speed > 2.4) {
          p.vx = (p.vx / speed) * 2.4
          p.vy = (p.vy / speed) * 2.4
        }
      }
    }

    p.x += p.vx
    p.y += p.vy

    if (p.x < -20) p.x = width + 20
    if (p.x > width + 20) p.x = -20
    if (p.y < -20) p.y = height + 20
    if (p.y > height + 20) p.y = -20

    const alpha = Math.min(1, (0.22 + 0.2 * (0.5 + 0.5 * Math.sin(t * p.flicker + p.phase))) * boost)
    ctx.globalAlpha = alpha
    const size = p.r * 6
    ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size)
  }

  ctx.globalAlpha = 1

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i]
      const b = particles[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const distSq = dx * dx + dy * dy
      if (distSq < MAX_DISTANCE * MAX_DISTANCE) {
        const alpha = (1 - Math.sqrt(distSq) / MAX_DISTANCE) * (isDark ? 0.14 : 0.16)
        ctx.strokeStyle = `rgba(${isDark ? '59, 130, 246' : '37, 99, 235'}, ${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
  }

  rafId = requestAnimationFrame(draw)
}

onMounted(() => {
  canvas = document.querySelector('.particle-field')
  if (!canvas) return
  ctx = canvas.getContext('2d')
  spriteLight = createSprite(37, 99, 235, 0.42)
  spriteDark = createSprite(96, 165, 250, 0.4)

  themeObserver = new MutationObserver(() => {
    isDark = document.documentElement.classList.contains('dark')
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerleave', onPointerLeave)
  window.addEventListener('pointermove', onPointerMove)

  resize()
  window.addEventListener('resize', resize)

  document.addEventListener('visibilitychange', onVisibilityChange)

  if (prefersReducedMotion) {
    draw(Date.now())
  } else {
    rafId = requestAnimationFrame(draw)
  }
})

function onVisibilityChange() {
  running = !document.hidden
  if (running && !rafId) rafId = requestAnimationFrame(draw)
}

function onPointerMove(e) {
  const rect = canvas.getBoundingClientRect()
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
  mouse.active = true
}

function onPointerLeave() {
  mouse.active = false
}

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  themeObserver?.disconnect()
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas
    class="particle-field fixed inset-0 pointer-events-none"
    aria-hidden="true"
  ></canvas>
</template>