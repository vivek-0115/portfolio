<script setup>
import { Icon } from '@iconify/vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const comingSoon = [
  { icon: 'mdi:percent-outline', label: 'Percentage Converter' },
  { icon: 'mdi:currency-usd', label: 'Unit & Currency Converter' },
  { icon: 'mdi:calendar-refresh-outline', label: 'Date Difference' }
]

const topics = [
  {
    icon: 'mdi:bank',
    title: 'Interest Calculator',
    slug: 'interest-calculator',
    desc: 'Calculates interest and generates summary or detailed reports — built with FastAPI and downloadable output.',
    tech: 'FastAPI · Report Generation · Downloadable'
  }
]

const toolsSectionRef = ref(null)
let io

onMounted(() => {
  const root = toolsSectionRef.value
  const targets = root
    ? root.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    : []

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    targets.forEach((el) => io.observe(el))
  } else {
    targets.forEach((el) => el.classList.add('is-visible'))
  }

  // Pointer glow on the tool cards (independent of reveal)
  root?.querySelectorAll('.tool-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--sx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
      card.style.setProperty('--sy', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    })
  })
})

onBeforeUnmount(() => {
  io?.disconnect()
})
</script>

<template>
  <section ref="toolsSectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="tools-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="tools-hero-inner">
          <div class="reveal flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">Tools</span>
            <span class="h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="reveal mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            Little utilities that
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              do real work.
            </span>
          </h2>

          <p class="reveal mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Practical apps I built to scratch my own itches — each with a real backend, real
            logic, and a shareable result.
          </p>
        </div>
      </div>

      <!-- TOOL LAUNCHER -->
      <div class="px-6 md:px-8 py-8 md:py-10 [perspective:1400px]">
        <div class="grid gap-5 md:grid-cols-3">
          <router-link
            v-for="topic in topics"
            :key="topic.slug"
            :to="`/tools/${topic.slug}`"
            class="tool-card reveal-left group relative overflow-hidden border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-[0_18px_50px_rgba(59,130,246,0.2)] hover:text-inherit"
          >
            <div class="flex items-center justify-between">
              <div class="p-2.5 border-all border-hover bg-gradient-to-br from-blue-500/10 to-sky-400/10 group-hover:from-blue-500/20 group-hover:to-sky-400/20 transition-colors duration-300">
                <Icon :icon="topic.icon" class="w-7 h-7 text-blue-600 dark:text-blue-400" />
              </div>
              <Icon
                icon="mdi:arrow-top-right"
                class="w-5 h-5 text-gray-400 dark:text-gray-500 transition-all duration-300 group-hover:text-blue-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>

            <h3 class="mt-5 text-xl md:text-2xl font-semibold">{{ topic.title }}</h3>

            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {{ topic.desc }}
            </p>

            <div class="mt-6 flex items-center justify-between">
              <span class="text-[10px] tracking-[2px] uppercase text-gray-400 dark:text-gray-500">
                {{ topic.tech }}
              </span>
              <span class="text-xs font-medium text-blue-600 dark:text-blue-400 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                Open tool
              </span>
            </div>
          </router-link>

          <!-- COMING SOON -->
          <div class="border-all border-dashed border-gray-300 dark:border-gray-700 p-6 flex flex-col">
            <div class="flex items-center gap-2.5">
              <div class="p-2.5 border border-dashed border-gray-300 dark:border-gray-700">
                <Icon icon="mdi:hammer-wrench" class="w-6 h-6 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 class="text-lg font-semibold text-gray-500 dark:text-gray-400">In the Workshop</h3>
            </div>

            <div class="tools-soon-row mt-5 flex flex-wrap gap-2">
              <span
                v-for="item in comingSoon"
                :key="item.label"
                class="tool-soon reveal-scale flex items-center gap-2 border border-dashed border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400"
              >
                <Icon :icon="item.icon" class="w-4 h-4" />
                {{ item.label }}
              </span>
            </div>

            <p class="mt-auto pt-5 text-xs text-gray-400 dark:text-gray-500">
              Shipping as I validate the math — no vaporware.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tool-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
  background: radial-gradient(
    320px circle at var(--sx, 50%) var(--sy, 50%),
    rgba(59, 130, 246, 0.13),
    transparent 65%
  );
}

.tool-card:hover::before {
  opacity: 1;
}

.tool-card > * {
  position: relative;
  z-index: 2;
}

/* ===== Reliable scroll reveal (IntersectionObserver) =====
   Uses the `transform` property only — Tailwind v4 emits hover
   translate/scale as the separate `translate`/`scale` properties,
   so animating `transform` here never clobbers hover effects. */
.reveal,
.reveal-left,
.reveal-right,
.reveal-scale {
  opacity: 0;
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1),
    translate 0.3s ease,
    scale 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease,
    background-color 0.3s ease;
  will-change: opacity, transform;
}

.reveal       { transform: translateY(40px); }
.reveal-left  { transform: translateX(-46px); }
.reveal-right { transform: translateX(46px); }
.reveal-scale { transform: scale(0.82); }

.reveal.is-visible,
.reveal-left.is-visible,
.reveal-right.is-visible,
.reveal-scale.is-visible {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .reveal-left,
  .reveal-right,
  .reveal-scale {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
</style>