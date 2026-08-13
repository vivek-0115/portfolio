<script setup>
import { Icon } from '@iconify/vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const projects = [
  {
    title: 'Quiz Master',
    tagline: 'Intelligent quiz & learning platform',
    description:
      'A full-stack quiz management platform that lets users take quizzes, track progress, and receive automated reminders and performance reports — built for real learners, not demos.',
    accent: '#2563eb',
    visual: 'mdi:clipboard-text-clock-outline',
    tech: [
      { label: 'Vue.js', icon: 'logos:vue' },
      { label: 'Bootstrap 5', icon: 'logos:bootstrap' },
      { label: 'Flask', icon: 'logos:flask' },
      { label: 'REST API', icon: 'mdi:api' },
      { label: 'SQLite', icon: 'logos:sqlite' },
      { label: 'Redis + Celery', icon: 'logos:redis' },
      { label: 'SMTP', icon: 'mdi:email-outline' }
    ],
    repoUrl: 'https://github.com/yourusername/quiz-master',
    liveUrl: 'https://your-quiz-master-demo.com'
  },
  {
    title: 'HomeEase',
    tagline: 'Smart home utility & service platform',
    description:
      'A service booking and management web app with role-based access, profile management, and real-time status updates throughout the booking lifecycle.',
    accent: '#0ea5e9',
    visual: 'mdi:home-outline',
    tech: [
      { label: 'Vue.js', icon: 'logos:vue' },
      { label: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
      { label: 'Flask', icon: 'logos:flask' },
      { label: 'PostgreSQL', icon: 'logos:postgresql' },
      { label: 'Celery + Redis', icon: 'logos:celery' },
      { label: 'Flask-Mail', icon: 'mdi:email-outline' }
    ],
    repoUrl: 'https://github.com/yourusername/homeease',
    liveUrl: 'https://homeease-demo.com'
  }
]

const projectSectionRef = ref(null)
let io

onMounted(() => {
  const root = projectSectionRef.value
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

  // Pointer tilt on the visual panels (independent of reveal)
  root?.querySelectorAll('.project-visual').forEach((visual) => {
    visual.addEventListener('pointermove', (e) => {
      const rect = visual.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      visual.style.setProperty('--px', `${nx * 14}px`)
      visual.style.setProperty('--py', `${ny * 14}px`)
    })
  })
})

onBeforeUnmount(() => {
  io?.disconnect()
})
</script>

<template>
  <section ref="projectSectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="project-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="project-hero-inner">
          <div class="reveal flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">Projects</span>
            <span class="h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="reveal mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            Work I've
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              built and shipped
            </span>
            — end to end.
          </h2>

          <p class="reveal mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Full-stack products where the backend, data layer, and UX are designed together —
            not toy screenshots.
          </p>
        </div>
      </div>

      <!-- PROJECT CARDS -->
      <div class="px-6 md:px-8 py-8 md:py-10 flex flex-col gap-6 [perspective:1400px]">
          <article
            v-for="(project, index) in projects"
            :key="project.title"
            class="project-card reveal group relative border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] overflow-hidden transition-all duration-300 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-[0_18px_50px_rgba(59,130,246,0.2)]"
          >
          <div class="grid grid-cols-1 md:grid-cols-2">
            <!-- VISUAL PANEL -->
            <div
              class="project-visual relative min-h-64 md:min-h-[340px] overflow-hidden border-b md:border-b-0"
              :class="index % 2 === 1 ? 'md:order-2 md:border-l' : 'md:border-r'"
              :style="{ borderColor: 'color-mix(in srgb, ' + project.accent + ' 25%, transparent)' }"
            >
              <div
                class="absolute inset-0"
                :style="{
                  background: `radial-gradient(circle at 30% 30%, ${project.accent}26, transparent 60%)`
                }"
              ></div>

              <div
                class="absolute inset-0 opacity-40"
                :style="{
                  backgroundImage:
                    'linear-gradient(rgba(59,130,246,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.07) 1px, transparent 1px)',
                  backgroundSize: '36px 36px'
                }"
              ></div>

              <div
                class="absolute rounded-full blur-3xl"
                :style="{
                  width: '180px',
                  height: '180px',
                  top: '10%',
                  right: '12%',
                  background: project.accent + '33'
                }"
              ></div>

              <div class="project-visual-inner reveal-scale absolute inset-0 flex items-center justify-center">
                <div
                  class="relative flex items-center justify-center"
                  style="transform: translate(var(--px, 0px), var(--py, 0px))"
                >
                  <div
                    class="absolute w-44 h-44 rounded-full border border-blue-500/25 animate-ping-slow"
                  ></div>
                  <div
                    class="absolute w-32 h-32 rounded-full border border-blue-500/15"
                  ></div>
                  <div
                    class="p-6 border-all border-hover bg-white/60 dark:bg-gray-950/60 backdrop-blur-md"
                    :style="{
                      boxShadow: `0 0 40px ${project.accent}40`
                    }"
                  >
                    <Icon :icon="project.visual" class="w-14 h-14" :style="{ color: project.accent }" />
                  </div>
                </div>
              </div>

              <span
                class="absolute top-4 left-4 text-[10px] font-mono tracking-[2px] uppercase text-gray-400 dark:text-gray-500"
              >
                {{ String(index + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}
              </span>
            </div>

            <!-- CONTENT -->
            <div class="p-6 md:p-8">
              <span
                class="inline-block text-[10px] tracking-[2px] uppercase px-2.5 py-1 border"
                :style="{
                  color: project.accent,
                  borderColor: 'color-mix(in srgb, ' + project.accent + ' 55%, transparent)',
                  background: 'color-mix(in srgb, ' + project.accent + ' 10%, transparent)'
                }"
              >
                {{ project.tagline }}
              </span>

              <h3 class="mt-3 text-2xl md:text-3xl font-semibold">{{ project.title }}</h3>

              <p class="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {{ project.description }}
              </p>

              <div class="mt-6">
                <p class="text-[10px] tracking-[2px] uppercase text-gray-400 dark:text-gray-500 mb-2.5">
                  Tech Stack
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in project.tech"
                    :key="tech.label"
                    class="project-chip reveal-scale flex items-center gap-2 border-all border-hover px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <Icon :icon="tech.icon" class="w-5 h-5 shrink-0" />
                    {{ tech.label }}
                  </span>
                </div>
              </div>

              <!-- ACTIONS -->
              <div class="mt-8 flex flex-wrap gap-3">
                <a
                  v-if="project.repoUrl"
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-2 border-all border-hover px-5 py-2.5 text-sm font-medium hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  <Icon icon="mdi:github" class="w-5 h-5" />
                  View Code
                </a>
                <a
                  v-if="project.liveUrl"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300"
                  :style="{ boxShadow: '0 8px 24px rgba(37,99,235,0.35)' }"
                >
                  Explore Project
                  <Icon icon="mdi:arrow-top-right" class="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes project-ring-ping {
  0% {
    transform: scale(0.6);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.15);
    opacity: 0;
  }
}

.animate-ping-slow {
  animation: project-ring-ping 3.2s ease-out infinite;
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