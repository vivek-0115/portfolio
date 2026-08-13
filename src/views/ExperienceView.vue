<script setup>
import { Icon } from '@iconify/vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const experiences = [
  {
    role: 'Machine Learning & Data Science Student',
    place: 'IIT Madras BS Degree Program',
    icon: 'mdi:school-outline',
    duration: '2023 – Present',
    points: [
      'Strong foundations in Data Science, ML, Statistics, and Python.',
      'Applied projects covering regression, classification, and data analysis.',
      'Hands-on predictive modeling with real-world datasets.'
    ]
  },
  {
    role: 'Backend & Web Development Practitioner',
    place: 'Self-Driven Projects & Learning',
    icon: 'mdi:code-braces',
    duration: '2024 – Present',
    points: [
      'Python, Flask, and FastAPI services with clean RESTful API patterns.',
      'Authentication, sessions, and SQL models (SQL, SQLite).',
      'Caching and async automation with Redis + Celery.'
    ]
  },
  {
    role: 'AI, Deep Learning & GenAI Learner',
    place: 'Self Projects & Research',
    icon: 'mdi:creation-outline',
    duration: '2025 – Present',
    points: [
      'PyTorch, TensorFlow — CNNs, Transformers, and LLMs.',
      'LangChain, LangGraph, RAG pipelines, and vector databases.',
      'Exploring MCP and LLM-based system integrations.'
    ]
  }
]

const expSectionRef = ref(null)
let io

onMounted(() => {
  const root = expSectionRef.value
  const targets = root
    ? root.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .exp-timeline')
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
})

onBeforeUnmount(() => {
  io?.disconnect()
})
</script>

<template>
  <section ref="expSectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="exp-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="exp-hero-inner">
          <div class="reveal flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">Experience</span>
            <span class="h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="reveal mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            The path that shaped
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              how I build today.
            </span>
          </h2>

          <p class="reveal mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            From math foundations to production-minded AI systems — a deliberately chosen
            learning journey, one layer at a time.
          </p>
        </div>
      </div>

      <!-- TIMELINE -->
      <div class="exp-timeline relative px-6 md:px-8 py-10 md:py-14 [perspective:1400px]">
        <div class="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800 -translate-x-1/2" aria-hidden="true">
          <div
            class="exp-line-fill absolute inset-0 origin-top bg-gradient-to-b from-blue-500 via-sky-400 to-blue-500"
            :style="{ boxShadow: '0 0 12px rgba(59,130,246,0.55)' }"
          ></div>
        </div>

        <div
          v-for="(exp, index) in experiences"
          :key="index"
          class="exp-entry relative md:grid md:grid-cols-2 md:gap-12 md:mb-8"
        >
          <!-- NODE -->
          <div class="absolute left-[11px] md:left-1/2 top-6 w-4 h-4 -translate-x-1/2 z-10" aria-hidden="true">
            <span class="absolute inset-0 rounded-full bg-blue-500/60 animate-ping-slow"></span>
            <span class="absolute inset-0 rounded-full border-2 border-blue-500 bg-white dark:bg-gray-950"></span>
          </div>

          <!-- CARD -->
          <div
            class="exp-card pl-12 md:pl-0"
            :class="index % 2 === 0 ? 'reveal-left md:col-start-1 md:pr-4 lg:pr-10' : 'reveal-right md:col-start-2 md:pl-4 lg:pl-10'"
          >
            <article
              class="group relative border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-[0_18px_50px_rgba(59,130,246,0.2)]"
            >
              <div class="flex items-start justify-between gap-4">
                <div class="flex items-center gap-3">
                  <div class="p-2.5 border-all border-hover bg-gradient-to-br from-blue-500/10 to-sky-400/10 group-hover:from-blue-500/20 group-hover:to-sky-400/20 transition-colors duration-300">
                    <Icon :icon="exp.icon" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 class="text-lg md:text-xl font-semibold leading-snug">{{ exp.role }}</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1.5">
                      <Icon icon="mdi:map-marker-outline" class="w-3.5 h-3.5" />
                      {{ exp.place }}
                    </p>
                  </div>
                </div>
              </div>

              <span
                class="inline-block mt-4 text-[10px] tracking-[2px] uppercase px-2.5 py-1 border border-blue-500/50 text-blue-600 dark:text-blue-400 bg-blue-500/10"
              >
                {{ exp.duration }}
              </span>

              <ul class="mt-4 flex flex-col gap-2.5">
                <li
                  v-for="(point, i) in exp.points"
                  :key="i"
                  class="exp-point reveal flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  <Icon icon="mdi:check-circle" class="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  {{ point }}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes exp-node-ping {
  0% {
    transform: scale(0.6);
    opacity: 0.8;
  }
  100% {
    transform: scale(2.1);
    opacity: 0;
  }
}

.animate-ping-slow {
  animation: exp-node-ping 2.6s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-ping-slow {
    animation: none;
  }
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

.exp-line-fill {
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s;
}

.exp-timeline.is-visible .exp-line-fill {
  transform: scaleY(1);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .reveal-left,
  .reveal-right,
  .reveal-scale,
  .exp-line-fill {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
</style>