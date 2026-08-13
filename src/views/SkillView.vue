<script setup>
import { Icon } from '@iconify/vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const sectionRef = ref(null)

const categories = [
  {
    name: 'Backend Engineering',
    icon: 'carbon:server',
    level: 'Advanced',
    width: 92,
    color: '#2563eb',
    desc: 'Designing reliable APIs and services that power data-heavy products.',
    skills: [
      { name: 'Flask', icon: 'skill-icons:flask' },
      { name: 'FastAPI', icon: 'skill-icons:fastapi' },
      { name: 'Django', icon: 'skill-icons:django' },
      { name: 'REST APIs', icon: 'mdi:api' }
    ]
  },
  {
    name: 'Languages',
    icon: 'codicon:code',
    level: 'Proficient',
    width: 76,
    color: '#0ea5e9',
    desc: 'Writing clean, maintainable code across the data and web stack.',
    skills: [
      { name: 'Python', icon: 'skill-icons:python' },
      { name: 'JavaScript', icon: 'skill-icons:javascript' },
      { name: 'C Programming', icon: 'skill-icons:c' },
      { name: 'HTML / CSS', icon: 'mdi:language-html5' }
    ]
  },
  {
    name: 'Machine Learning',
    icon: 'mdi:robot-outline',
    level: 'Advanced',
    width: 88,
    color: '#2563eb',
    desc: 'Turning raw data into trained, evaluated models end to end.',
    skills: [
      { name: 'NumPy', icon: 'skill-icons:numpy' },
      { name: 'Pandas', icon: 'skill-icons:pandas' },
      { name: 'Scikit-Learn', icon: 'skill-icons:scikitlearn' },
      { name: 'Jupyter', icon: 'skill-icons:jupyter' }
    ]
  },
  {
    name: 'Deep Learning',
    icon: 'mdi:brain',
    level: 'Proficient',
    width: 78,
    color: '#0ea5e9',
    desc: 'Building neural networks that learn from complex, real-world data.',
    skills: [
      { name: 'PyTorch', icon: 'skill-icons:pytorch' },
      { name: 'TensorFlow', icon: 'skill-icons:tensorflow' },
      { name: 'CNNs / RNNs', icon: 'mdi:chart-line-variant' },
      { name: 'Transformers', icon: 'mdi:flash-outline' }
    ]
  },
  {
    name: 'GenAI / LLM Ecosystem',
    icon: 'mingcute:ai-line',
    level: 'Advanced',
    width: 90,
    color: '#2563eb',
    desc: 'Composing LLMs into useful products — retrieval, agents, and workflows.',
    skills: [
      { name: 'LLMs', icon: 'mdi:message-processing-outline' },
      { name: 'RAG Systems', icon: 'mdi:book-open-variant-outline' },
      { name: 'LangChain', icon: 'mdi:link-variant' },
      { name: 'Prompt Engineering', icon: 'mdi:cursor-text' }
    ]
  },
  {
    name: 'Web Development',
    icon: 'material-symbols:web',
    level: 'Proficient',
    width: 72,
    color: '#0ea5e9',
    desc: 'Shipping responsive interfaces that talk to real backends.',
    skills: [
      { name: 'Vue.js', icon: 'skill-icons:vuejs' },
      { name: 'Tailwind CSS', icon: 'skill-icons:tailwindcss' },
      { name: 'Responsive UI', icon: 'mdi:monitor-cellphone' },
      { name: 'Vite', icon: 'skill-icons:vite' }
    ]
  },
  {
    name: 'Tools & DevOps',
    icon: 'mdi:tools',
    level: 'Proficient',
    width: 74,
    color: '#0ea5e9',
    desc: 'Keeping projects reproducible, testable, and deployable.',
    skills: [
      { name: 'Git / GitHub', icon: 'skill-icons:github' },
      { name: 'Docker', icon: 'skill-icons:docker' },
      { name: 'VS Code', icon: 'skill-icons:vscode' },
      { name: 'Linux', icon: 'skill-icons:linux' }
    ]
  }
]

const marqueeItems = [
  'Backend Development',
  'REST APIs',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'LLMOps',
  'RAG Systems',
  'Python',
  'FastAPI',
  'Problem Solving'
]

let io

onMounted(() => {
  const cards = sectionRef.value
    ? sectionRef.value.querySelectorAll('.skill-hero, .skill-card')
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
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    cards.forEach((el) => io.observe(el))
  } else {
    cards.forEach((el) => el.classList.add('is-visible'))
  }

  // Pointer tilt (independent of reveal animation)
  const tiltCards = sectionRef.value
    ? sectionRef.value.querySelectorAll('.skill-card')
    : []
  tiltCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect()
      const sx = ((e.clientX - rect.left) / rect.width) * 100
      const sy = ((e.clientY - rect.top) / rect.height) * 100
      card.style.setProperty('--sx', `${sx}%`)
      card.style.setProperty('--sy', `${sy}%`)

      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5

      card.classList.add('tilt-live')
      card.style.transform =
        `translateY(-6px) rotateX(${-ny * 8}deg) rotateY(${nx * 10}deg)`
    })

    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilt-live')
      card.style.transform = ''
    })
  })
})

onBeforeUnmount(() => {
  io?.disconnect()
})
</script>

<template>
  <section id="skills" ref="sectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="skill-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="skill-hero-inner">
          <div class="flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">Skills</span>
            <span class="h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            A toolkit for the
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              full AI stack
            </span>
            — from REST to reasoning.
          </h2>

          <p class="mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Self-assessed proficiency across the layers I actually build with — backend systems,
            machine learning pipelines, and production LLM workflows.
          </p>
        </div>
      </div>

      <!-- MARQUEE STRIP -->
      <div class="border-ob overflow-hidden py-3" aria-hidden="true">
        <div class="marquee flex w-max items-center gap-8 whitespace-nowrap">
          <template v-for="copy in 2" :key="copy">
            <span
              v-for="item in marqueeItems"
              :key="`${copy}-${item}`"
              class="flex items-center gap-8 text-sm tracking-wide uppercase text-gray-500 dark:text-gray-400"
            >
              {{ item }}
              <Icon icon="mdi:sparkles" class="w-4 h-4 text-blue-500" />
            </span>
          </template>
        </div>
      </div>

      <!-- DOMAIN CARDS -->
      <div class="px-6 md:px-8 py-8 md:py-10 [perspective:1400px]">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article
            v-for="category in categories"
            :key="category.name"
            class="skill-card group relative overflow-hidden border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-6 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-[0_18px_50px_rgba(59,130,246,0.22)]"
            style="transition: transform 0.35s ease, box-shadow 0.3s ease, border-color 0.3s ease, background-color 0.3s ease"
          >
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <div class="p-2.5 border-all border-hover bg-gradient-to-br from-blue-500/10 to-sky-400/10 group-hover:from-blue-500/20 group-hover:to-sky-400/20 transition-colors duration-300">
                  <Icon :icon="category.icon" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 class="text-lg md:text-xl font-semibold">{{ category.name }}</h3>
              </div>

              <span
                class="shrink-0 text-[10px] tracking-[2px] uppercase px-2.5 py-1 border"
                :class="category.level === 'Advanced'
                  ? 'border-blue-500/60 text-blue-600 dark:text-blue-400 bg-blue-500/10'
                  : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400'"
              >
                {{ category.level }}
              </span>
            </div>

            <p class="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {{ category.desc }}
              </p>

            <!-- SKILL CHIPS -->
            <div class="mt-4 flex flex-wrap gap-2.5">
              <span
                v-for="(skill, i) in category.skills"
                :key="skill.name"
                class="skill-chip flex items-center gap-2 border-all border-hover px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
                :style="{ '--i': i }"
              >
                <Icon :icon="skill.icon" class="w-5 h-5 shrink-0" />
                {{ skill.name }}
              </span>
            </div>

            <!-- PROFICIENCY BAR -->
            <div class="mt-6">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-[10px] tracking-[2px] uppercase text-gray-400 dark:text-gray-500">
                  Proficiency
                </span>
                <span class="text-[10px] font-mono text-gray-500 dark:text-gray-400 tabular-nums">
                  {{ category.width }}%
                </span>
              </div>
              <div class="h-1 w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                <div
                  class="skill-bar-fill h-full origin-left"
                  :style="{
                    width: `${category.width}%`,
                    background: `linear-gradient(90deg, ${category.color}, #38bdf8)`,
                    boxShadow: `0 0 8px ${category.color}66`
                  }"
                ></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes skill-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.skill-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
  background: radial-gradient(
    360px circle at var(--sx, 50%) var(--sy, 50%),
    rgba(59, 130, 246, 0.14),
    transparent 65%
  );
}

.skill-card:hover::before {
  opacity: 1;
}

.skill-card > * {
  position: relative;
  z-index: 2;
}

.skill-card.tilt-live {
  transition: none;
  will-change: transform;
}

/* ===== REVEAL (IntersectionObserver driven) ===== */
.skill-hero-inner > * {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.skill-hero.is-visible .skill-hero-inner > * {
  opacity: 1;
  transform: none;
}

.skill-hero.is-visible .skill-hero-inner > *:nth-child(1) { transition-delay: 0s; }
.skill-hero.is-visible .skill-hero-inner > *:nth-child(2) { transition-delay: 0.08s; }
.skill-hero.is-visible .skill-hero-inner > *:nth-child(3) { transition-delay: 0.16s; }

.skill-card {
  opacity: 0;
  transform: translateY(44px) rotateY(-9deg);
  transform-origin: center;
  transition:
    opacity 0.8s ease,
    transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s ease,
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.skill-card:nth-child(even) {
  transform: translateY(44px) rotateY(9deg);
}

.skill-card.is-visible {
  opacity: 1;
  transform: translateY(0) rotateY(0deg);
}

.skill-chip {
  opacity: 0;
  transform: translateY(14px) scale(0.9);
  transition:
    opacity 0.5s ease,
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.3s ease,
    color 0.3s ease;
}

.skill-card.is-visible .skill-chip {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: calc(var(--i) * 55ms);
}

.skill-card.is-visible .skill-chip:hover {
  transform: translateY(-2px) scale(1);
  transition-delay: 0s;
}

.skill-bar-fill {
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s;
}

.skill-card.is-visible .skill-bar-fill {
  transform: scaleX(1);
}

.marquee {
  animation: skill-marquee 28s linear infinite;
}

.marquee:hover {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    animation: none;
  }

  .skill-hero-inner > *,
  .skill-card,
  .skill-chip,
  .skill-bar-fill {
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .skill-bar-fill {
    transform: scaleX(1) !important;
  }
}
</style>
