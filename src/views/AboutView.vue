<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { Icon } from '@iconify/vue'

const sections = [
  {
    id: 1,
    icon: 'mdi:account-star-outline',
    badge: 'Profile',
    title: 'Who I Am',
    desc: 'I build reliable software at the intersection of backend engineering and AI — from APIs that scale to GenAI systems that ship.',
    points: [
      'Backend-first engineering',
      'AI / ML product focus',
      'Clean, maintainable architecture'
    ]
  },
  {
    id: 2,
    icon: 'mdi:code-braces',
    badge: 'Expertise',
    title: 'What I Do',
    desc: 'I design scalable backend services and turn raw data into intelligent, production-ready products.',
    points: [
      'REST APIs & backend systems',
      'ML / DL model pipelines',
      'GenAI & LLM applications',
      'RAG & agent workflows (LangChain, LangGraph)'
    ]
  },
  {
    id: 3,
    icon: 'mdi:radar',
    badge: 'Focus',
    title: 'Current Focus',
    desc: 'Going past demos — building dependable AI systems with real engineering discipline.',
    points: [
      'Deep learning & LLMs',
      'RAG & agentic systems',
      'Evaluation, reliability & scaling'
    ]
  },
  {
    id: 4,
    icon: 'mdi:target',
    badge: 'Direction',
    title: 'Goal',
    desc: 'Become an AI engineer who can own intelligent products end to end.',
    points: [
      'End-to-end product ownership',
      'Hybrid backend + AI engineering',
      'Scalable, real-world impact'
    ]
  }
]

const arsenal = [
  'Backend',
  'Python',
  'APIs',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'LLMs',
  'Data',
  'Problem Solving'
]

const activeIndex = ref(0)

let observer
let io

const aboutSectionRef = ref(null)

onMounted(() => {
  // Active-section tracking for the sticky summary
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeIndex.value = Number(entry.target.dataset.index || 0)
        }
      })
    },
    { threshold: 0.4 }
  )
  document.querySelectorAll('.about-card').forEach((card) => observer.observe(card))

  // Reliable scroll reveals via IntersectionObserver (no stale-position bugs)
  const root = aboutSectionRef.value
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
})

onBeforeUnmount(() => {
  observer?.disconnect()
  io?.disconnect()
})
</script>

<template>
  <section id="about" ref="aboutSectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      ></div>
      <div
        class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
      ></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="about-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="about-hero-inner">
          <div class="about-eyebrow reveal flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">About Me</span>
            <span class="about-eyebrow-line h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="reveal mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            Building intelligent systems with
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              backend discipline
            </span>
            and an AI-native mindset.
          </h2>

          <p class="reveal mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Data Science & ML student, backend developer, and GenAI practitioner — focused on
            turning models and data into dependable, real-world products.
          </p>
        </div>
      </div>

      <!-- CONTENT: sticky summary + scrolling cards -->
      <div class="px-6 md:px-8 py-8 md:py-10">
        <div class="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-14">

          <!-- STICKY SUMMARY -->
          <div class="about-aside hidden lg:flex lg:sticky lg:top-28 self-start flex-col gap-6">
            <div class="flex items-start justify-between">
              <transition name="swap" mode="out-in">
                <span
                  :key="activeIndex"
                  class="text-7xl font-black leading-none bg-gradient-to-br from-blue-500 to-sky-400 bg-clip-text text-transparent"
                >
                  {{ String(activeIndex + 1).padStart(2, '0') }}
                </span>
              </transition>

              <div class="flex flex-col gap-2 pt-2">
                <span
                  v-for="(dot, i) in sections"
                  :key="i"
                  class="h-1.5 rounded-full transition-all duration-300"
                  :class="i === activeIndex ? 'w-6 bg-blue-500' : 'w-1.5 bg-gray-300 dark:bg-gray-600'"
                ></span>
              </div>
            </div>

            <transition name="swap" mode="out-in">
              <div :key="activeIndex" class="space-y-2">
                <p class="text-[10px] tracking-[3px] uppercase text-blue-500">
                  {{ sections[activeIndex].badge }}
                </p>
                <h3 class="text-2xl font-semibold">{{ sections[activeIndex].title }}</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {{ sections[activeIndex].desc }}
                </p>
              </div>
            </transition>

              <div class="about-progress-track h-32 w-px bg-gray-200 dark:bg-gray-700 relative overflow-hidden">
                <div
                  class="about-progress-fill absolute inset-0 origin-top bg-gradient-to-b from-blue-500 to-sky-400"
                ></div>
              </div>
          </div>

          <!-- CARDS -->
          <div class="about-cards flex flex-col gap-5 [perspective:1200px]">
              <article
                v-for="(section, index) in sections"
                :key="section.id"
                class="about-card reveal group relative border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:shadow-[0_12px_40px_rgba(59,130,246,0.15)]"
                :data-index="index"
                @mouseenter="activeIndex = index"
              >
              <div class="flex flex-col md:flex-row md:items-start gap-5">
                <div class="shrink-0 p-3 border-all border-hover bg-gradient-to-br from-blue-500/10 to-sky-400/10 group-hover:from-blue-500/20 group-hover:to-sky-400/20 transition-colors duration-300">
                  <Icon :icon="section.icon" class="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>

                <div class="flex-1">
                  <div class="flex items-center justify-between gap-4">
                    <span class="text-[10px] tracking-[3px] uppercase text-blue-500">
                      {{ section.badge }}
                    </span>
                    <span class="text-xs font-mono text-gray-400 dark:text-gray-500 tabular-nums">
                      {{ String(index + 1).padStart(2, '0') }} / {{ String(sections.length).padStart(2, '0') }}
                    </span>
                  </div>

                  <h3 class="mt-1.5 text-xl md:text-2xl font-semibold">{{ section.title }}</h3>
                  <p class="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {{ section.desc }}
                  </p>

                  <ul class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <li
                      v-for="point in section.points"
                      :key="point"
                      class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <Icon icon="mdi:check-circle" class="w-4 h-4 text-blue-500 shrink-0" />
                      {{ point }}
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- ARSENAL CHIPS -->
        <div class="about-chips mt-10 flex flex-wrap gap-2.5">
          <span
            v-for="chip in arsenal"
            :key="chip"
            class="about-chip reveal-scale border-all border-hover px-3.5 py-1.5 text-sm text-gray-700 dark:text-gray-300 transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10"
          >
            {{ chip }}
          </span>
        </div>

        <!-- CTA -->
        <div class="mt-10 border-all border-hover p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p class="text-lg md:text-xl font-medium">Have a project in mind?</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Let's turn that idea into a reliable, AI-powered product.
            </p>
          </div>
          <a
            href="/#contact"
            class="border-all px-5 py-2.5 border-hover inline-flex items-center gap-2 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
          >
            Let's talk
            <Icon icon="mdi:arrow-right" class="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(14px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-14px);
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

.about-progress-fill {
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s;
}

.about-aside.is-visible .about-progress-fill {
  transform: scaleY(1);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .reveal-left,
  .reveal-right,
  .reveal-scale,
  .about-progress-fill {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
</style>