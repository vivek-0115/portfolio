<script setup>
import { Icon } from '@iconify/vue'
import AnimatedButton from '../components/AniButton.vue'
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import { gsap } from 'gsap'

let typingTimeout
let loaderTimeline
let loaderFinishTimeout
let progressTween
let finishTimeline

let loader
let core

const loaderVisible = ref(true)
const loadingMessage = ref('Preparing')
const loadingProgress = ref(0)

const loadingMessages = [
  'Preparing',
  'Gathering',
  'Mixing',
  'Arranging',
  'Connecting',
  'Building',
  'Thinking',
  'Almost Ready'
]

const loaderWords = [
  'Vivek Kumar',
  'Bytes Code',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'Artificial Intelligence',
  'Engineering',
  'Backend',
  'Python',
  'Neural Networks',
  'Data',
  'APIs',
  'DL / GenAI',
  'Problem Solving'
]

const typeWords = ['Machine Learning', 'Deep Learning', 'Generative AI']
let typeIndex = 0
let typeChar = 0
let isDeleting = false
const typeSpeed = 120
const deleteSpeed = 60
const delayBetweenWords = 1000
let typingStarted = false

function startTyping() {
  if (typingStarted) return
  typingStarted = true
  type()
}

function type() {
  const element = document.getElementById('typing-text')
  if (!element) return

  const currentWord = typeWords[typeIndex]
  const currentText = currentWord.substring(0, typeChar)
  element.textContent = currentText

  if (!isDeleting) {
    if (typeChar < currentWord.length) {
      typeChar++
      typingTimeout = setTimeout(type, typeSpeed)
    } else {
      isDeleting = true
      typingTimeout = setTimeout(type, delayBetweenWords)
    }
  } else if (typeChar > 0) {
    typeChar--
    typingTimeout = setTimeout(type, deleteSpeed)
  } else {
    isDeleting = false
    typeIndex = (typeIndex + 1) % typeWords.length
    typingTimeout = setTimeout(type, 300)
  }
}

function runPortfolioLoader() {
  loader = document.querySelector('.portfolio-loader')
  core = document.querySelector('.portfolio-loader-core')
  const coreText = document.querySelector('.portfolio-loader-text')
  const wordElements = gsap.utils.toArray('.portfolio-loader-word')
  const progress = document.querySelector('.portfolio-loader-progress')
  const progressNumber = document.querySelector('.portfolio-loader-progress-number')
  const progressRing = document.querySelector('.portfolio-loader-progress-ring')
  const particles = gsap.utils.toArray('.portfolio-loader-particle')

  if (!loader || !core || !coreText) return

  const width = window.innerWidth
  const height = window.innerHeight
  const shortestSide = Math.min(width, height)
  const isMobile = width < 640
  const radius = isMobile
    ? Math.max(125, shortestSide * 0.34)
    : Math.max(220, shortestSide * 0.38)

  wordElements.forEach((word, index) => {
    const angle = (index / wordElements.length) * Math.PI * 2 - Math.PI / 2
    const ringOffset = (index % 3) * (isMobile ? 28 : 45)
    const wordRadius = radius + ringOffset

    gsap.set(word, {
      x: Math.cos(angle) * wordRadius,
      y: Math.sin(angle) * wordRadius,
      scale: isMobile ? 0.82 : 1,
      opacity: 0
    })
  })

  gsap.set(loader, { autoAlpha: 1 })
  gsap.set(core, { scale: 0.82, opacity: 0 })
  gsap.set(wordElements, { opacity: 0 })
  gsap.set(progress, { width: '0%' })
  gsap.set(progressNumber, { innerText: 0 })

  loaderTimeline = gsap.timeline({
    defaults: { ease: 'power3.out' }
  })

  loaderTimeline
    .to(core, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(1.7)'
    })
    .to(wordElements, {
      opacity: 1,
      duration: 0.65,
      stagger: 0.055,
      ease: 'power2.out'
    }, '-=0.35')
    .to(wordElements, {
      yoyo: true,
      repeat: 1,
      duration: 1.2,
      opacity: 0.72,
      stagger: {
        each: 0.035,
        from: 'random'
      },
      ease: 'sine.inOut'
    }, '-=0.05')

  // Words are progressively pulled into the central AI core.
  wordElements.forEach((word, index) => {
    const delay = 1.35 + index * 0.48
    const duration = 0.85

    loaderTimeline.to(word, {
      x: 0,
      y: 0,
      scale: 0.08,
      opacity: 0,
      duration,
      ease: 'power3.in',
      onStart: () => word.classList.add('is-merging'),
      onComplete: () => word.classList.remove('is-merging')
    }, delay)
  })

  // Central text sequence.
  loadingMessages.forEach((message, index) => {
    const time = 0.9 + index * 1.1

    loaderTimeline.to(coreText, {
      opacity: 0,
      scale: 0.72,
      duration: 0.16,
      ease: 'power2.in'
    }, time)

    loaderTimeline.call(() => {
      loadingMessage.value = message
    }, [], time + 0.16)

    loaderTimeline.to(coreText, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: 'back.out(2)'
    }, time + 0.16)
  })

  // Progress bar and percentage run for exactly 10 seconds.
  progressTween = gsap.to(progress, {
    width: '100%',
    duration: 10,
    ease: 'none'
  })

  gsap.to({ value: 0 }, {
    value: 100,
    duration: 10,
    ease: 'none',
    onUpdate() {
      const value = Math.floor(this.targets()[0].value)
      loadingProgress.value = value
      if (progressRing) progressRing.style.setProperty('--lp', value)
    }
  })

  gsap.to(progressNumber, {
    innerText: 100,
    duration: 10,
    ease: 'none',
    snap: { innerText: 1 },
    onUpdate() {
      progressNumber.textContent = `${Math.round(Number(progressNumber.textContent) || 0)}%`
    }
  })

  particles.forEach((particle, index) => {
    gsap.to(particle, {
      x: `random(-35, 35)`,
      y: `random(-35, 35)`,
      opacity: 'random(0.15, 0.75)',
      duration: `random(2.2, 4)`,
      repeat: -1,
      yoyo: true,
      delay: index * 0.12,
      ease: 'sine.inOut'
    })
  })

  loaderFinishTimeout = window.setTimeout(finishLoader, 10000)
}

let loaderFinished = false

function finishLoader() {
  if (loaderFinished || !loader) return
  loaderFinished = true

  document.body.style.overflow = ''

  loader.classList.add('is-collapsing')

  finishTimeline = gsap.timeline()

  if (core) {
    finishTimeline
      .to(core, {
        scale: 1.35,
        opacity: 1,
        duration: 0.35,
        ease: 'power2.out'
      })
      .to(core, {
        scale: 0,
        opacity: 0,
        duration: 0.45,
        ease: 'power3.in'
      })
  }

  const flash = document.querySelector('.portfolio-loader-flash')
  if (flash) {
    finishTimeline
      .set(flash, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })
      .to(flash, { scale: 15, opacity: 0.95, duration: 0.4, ease: 'power2.out' }, 0.05)
      .to(flash, { scale: 55, opacity: 0, duration: 0.95, ease: 'power3.inOut' }, '-=0.1')
  }

  finishTimeline.add(() => {
    loader.classList.add('is-finishing')
    loaderFinishTimeout = window.setTimeout(() => {
      loaderVisible.value = false
    }, 1050)
  }, '-=0.75')

  revealHero()
  startTyping()
}

function revealHero() {
  const rightBox = document.querySelector('.load-box-right')
  const leftBox = document.querySelector('.load-box-left')
  const bottomBox = document.querySelector('.load-box-bottom')

  if (leftBox) leftBox.style.transitionDelay = '0.1s'
  if (bottomBox) bottomBox.style.transitionDelay = '0.2s'
  if (rightBox) rightBox.style.transitionDelay = '0.35s'

  leftBox?.classList.add('show')
  bottomBox?.classList.add('show')
  rightBox?.classList.add('show')
}

onMounted(async () => {
  await nextTick()

  document.body.style.overflow = 'hidden'

  runPortfolioLoader()
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  if (typingTimeout) clearTimeout(typingTimeout)
  if (loaderFinishTimeout) clearTimeout(loaderFinishTimeout)
  loaderTimeline?.kill()
  finishTimeline?.kill()
  progressTween?.kill()
  gsap.killTweensOf('.portfolio-loader-particle')
})
</script>

<template>
  <section class="border-ob relative">
    <!-- =========================================
         PORTFOLIO INTRO LOADER
         ========================================= -->
    <div
      v-if="loaderVisible"
      class="portfolio-loader"
      aria-label="Loading portfolio"
      aria-live="polite"
    >
      <div class="portfolio-loader-word-field" aria-hidden="true">
        <span
          v-for="word in loaderWords"
          :key="word"
          class="portfolio-loader-word"
        >
          {{ word }}
        </span>
      </div>

      <span
        v-for="particle in 18"
        :key="`particle-${particle}`"
        class="portfolio-loader-particle"
        :style="{
          left: `${5 + ((particle * 17) % 90)}%`,
          top: `${8 + ((particle * 29) % 82)}%`
        }"
        aria-hidden="true"
      ></span>

      <div class="portfolio-loader-core-wrap">
        <div class="portfolio-loader-progress-ring"></div>

        <div class="portfolio-loader-ring portfolio-loader-ring-one"></div>
        <div class="portfolio-loader-ring portfolio-loader-ring-two"></div>
        <div class="portfolio-loader-ring portfolio-loader-ring-three"></div>

        <div class="portfolio-loader-core">
          <div class="portfolio-loader-core-glow"></div>
          <div class="portfolio-loader-text">{{ loadingMessage }}</div>
        </div>
      </div>

      <div class="portfolio-loader-flash" aria-hidden="true"></div>

      <div class="portfolio-loader-brand">Vivek Kumar · Portfolio</div>

      <div class="portfolio-loader-progress-wrap">
        <div class="portfolio-loader-progress-number">
          {{ loadingProgress }}%
        </div>
        <div class="portfolio-loader-progress-track">
          <div class="portfolio-loader-progress"></div>
        </div>
      </div>
    </div>

    <div class="container mx-auto border-lr px-6 md:px-8 py-6">
      <!-- GRID: mobile = single column stack; md+ = 3 columns -->
      <div class="flex flex-col gap-6 md:flex-row md:justify-between md:items-center md:gap-8">
        <!-- IMAGE -->
        <div class="load-box-bottom order-1 md:order-2 flex justify-center">
          <img
            src="../assets/vivek.png"
            alt="Vivek portrait"
            class="w-45 md:w-[800px] object-contain"
          />
        </div>

        <!-- NAME + SOCIALS -->
        <div
          class="load-box-left order-2 md:order-1 flex flex-col justify-center items-center md:items-start text-center md:text-left gap-3"
        >
          <p class="text-6xl md:text-6xl font-bold tracking-wider bonheur-royale-regular name leading-none">
            Vivek Kumar
          </p>

          <div class="h-0.5 w-65 bg-[#7e4848]"></div>

          <div class="flex flex-row justify-center gap-4 md:justify-around mt-2 w-full">
            <a href="https://github.com/vivek-0115" target="_blank" class="border-all p-2 border-hover transition rounded">
              <Icon icon="mdi:github" class="w-6 h-6" />
            </a>

            <a href="https://leetcode.com/u/vivek-0115/" target="_blank" class="border-all p-2 border-hover transition rounded">
              <Icon icon="simple-icons:leetcode" class="w-6 h-6" />
            </a>

            <a href="https://www.kaggle.com/vivek0620" target="_blank" class="border-all p-2 border-hover transition rounded">
              <Icon icon="simple-icons:kaggle" class="w-6 h-6" />
            </a>

            <a href="https://www.linkedin.com/in/vivek-0115-kumar/" target="_blank" class="border-all p-2 border-hover transition rounded">
              <Icon icon="mdi:linkedin" class="w-6 h-6" />
            </a>
          </div>
        </div>

        <!-- INTRODUCTION -->
        <div class="load-box-right order-3 md:order-3 mt-6 md:mt-0 px-1">
          <p class="text-blue-600 tracking-[2px] -mb-1">-Introduction</p>

          <p class="text-2xl md:text-3xl font-medium leading-snug mt-2">
            Backend Developer with <br />
            <span id="typing-text" class="typing text-blue-700 dark:text-blue-400"></span> Expertise.
          </p>

          <p class="text-gray-600 text-sm md:text-base mt-2">
            I build scalable backend systems and efficient APIs, developing intelligent ML,
            deep learning, and GenAI solutions that turn data into reliable, real-world AI applications.
          </p>

          <div class="mt-4">
            <AnimatedButton label="Download CV" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =========================================
   PORTFOLIO LOADER
   ========================================= */

.portfolio-loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  background:
    radial-gradient(circle at center,
      rgba(31, 81, 255, 0.08) 0%,
      transparent 32%),
    var(--background-color);

  color: var(--text-color);

  clip-path: circle(150% at 50% 50%);
  will-change: clip-path;
  transition: clip-path 0.9s cubic-bezier(0.65, 0.05, 0.36, 1);
}

.portfolio-loader::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px);
  background-size: 44px 44px;
  -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 68%);
  mask-image: radial-gradient(circle at center, black 0%, transparent 68%);
}

.portfolio-loader.is-finishing {
  clip-path: circle(0% at 50% 50%);
  pointer-events: none;
}

.portfolio-loader.is-collapsing .portfolio-loader-core,
.portfolio-loader.is-collapsing .portfolio-loader-core-glow {
  animation: none;
}

.portfolio-loader.is-collapsing .portfolio-loader-ring-one {
  animation-duration: 0.7s;
}

.portfolio-loader.is-collapsing .portfolio-loader-ring-two {
  animation-duration: 0.9s;
}

.portfolio-loader.is-collapsing .portfolio-loader-ring-three {
  animation-duration: 1.25s;
}

.portfolio-loader-word-field {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.portfolio-loader-word {
  position: absolute;
  top: 50%;
  left: 50%;

  max-width: 30vw;
  white-space: nowrap;

  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;

  color: color-mix(in srgb, var(--text-color) 65%, transparent);
  text-shadow: 0 0 12px rgba(31, 81, 255, 0.16);
  will-change: transform, opacity;
}

.portfolio-loader-word.is-merging {
  color: #3b82f6;
  text-shadow:
    0 0 10px rgba(59, 130, 246, 0.7),
    0 0 24px rgba(59, 130, 246, 0.35);
}

.portfolio-loader-core-wrap {
  position: relative;
  width: 240px;
  height: 240px;
  display: grid;
  place-items: center;
  z-index: 2;
}

.portfolio-loader-core {
  position: relative;
  width: 148px;
  height: 148px;
  display: grid;
  place-items: center;
  border-radius: 50%;

  background:
    radial-gradient(circle,
      rgba(31, 81, 255, 0.2) 0%,
      rgba(31, 81, 255, 0.08) 40%,
      var(--background-color) 100%);

  border: 1px solid rgba(59, 130, 246, 0.55);
  box-shadow:
    0 0 24px rgba(31, 81, 255, 0.28),
    0 0 70px rgba(31, 81, 255, 0.1),
    inset 0 0 28px rgba(31, 81, 255, 0.15);

  animation: loader-core-pulse 2.5s ease-in-out infinite;
}

.portfolio-loader-core-glow {
  position: absolute;
  inset: 18%;
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.14);
  filter: blur(18px);
  animation: loader-glow-pulse 2s ease-in-out infinite;
}

.portfolio-loader-text {
  position: relative;
  z-index: 1;
  width: 90%;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1.8px;
  color: color-mix(in srgb, var(--text-color) 88%, #3b82f6 12%);
}

.portfolio-loader-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(59, 130, 246, 0.22);
  pointer-events: none;
}

.portfolio-loader-ring-one {
  inset: 0;
  animation: loader-ring-spin 8s linear infinite;
}

.portfolio-loader-ring-one::after {
  content: "";
  position: absolute;
  top: -4px;
  left: calc(50% - 3px);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 12px 2px rgba(96, 165, 250, 0.8);
}

.portfolio-loader-progress-ring {
  position: absolute;
  inset: -17px;
  border-radius: 50%;
  background: conic-gradient(
    from -90deg,
    #3b82f6 calc(var(--lp, 0) * 1%),
    rgba(59, 130, 246, 0.12) 0
  );
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px));
  filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.45));
  pointer-events: none;
}

.portfolio-loader-flash {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(59, 130, 246, 0.55) 0%,
    rgba(59, 130, 246, 0.18) 45%,
    transparent 70%
  );
  opacity: 0;
  pointer-events: none;
}

.portfolio-loader-ring-two {
  inset: -15px;
  border-color: rgba(59, 130, 246, 0.12);
  animation: loader-ring-spin 12s linear infinite reverse;
}

.portfolio-loader-ring-three {
  inset: -30px;
  border-color: color-mix(in srgb, var(--text-color) 9%, transparent);
  animation: loader-ring-spin 18s linear infinite;
}

.portfolio-loader-progress-wrap {
  position: absolute;
  left: 50%;
  bottom: 42px;
  width: 190px;
  transform: translateX(-50%);
  text-align: center;
}

.portfolio-loader-progress-number {
  margin-bottom: 9px;
  font-size: 10px;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
  color: color-mix(in srgb, var(--text-color) 48%, transparent);
}

.portfolio-loader-progress-track {
  width: 100%;
  height: 1px;
  overflow: hidden;
  background: color-mix(in srgb, var(--text-color) 14%, transparent);
}

.portfolio-loader-progress {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #1d4ed8, #3b82f6, #60a5fa, #3b82f6, #1d4ed8);
  background-size: 200% 100%;
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
  animation: loader-bar-shimmer 2.4s linear infinite;
}

@keyframes loader-bar-shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

.portfolio-loader-brand {
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  font-size: 8px;
  letter-spacing: 4px;
  text-transform: uppercase;
  white-space: nowrap;
  color: color-mix(in srgb, var(--text-color) 34%, transparent);
}

.portfolio-loader-particle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #60a5fa;
  box-shadow: 0 0 9px rgba(96, 165, 250, 0.75);
  opacity: 0.25;
  pointer-events: none;
}

@keyframes loader-core-pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.045);
  }
}

@keyframes loader-glow-pulse {
  0%, 100% {
    opacity: 0.4;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.15);
  }
}

@keyframes loader-ring-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* =========================================
   EXISTING HERO EFFECTS
   ========================================= */

img {
  filter: drop-shadow(0 0 25px rgba(0, 150, 255, 0.6));
}

.name {
  text-shadow: 3px 5px 8px rgba(0, 150, 255, 0.6);
}

.load-box-right {
  opacity: 0;
  transform: translateX(150px);
  transition: all 0.8s ease-out;
}

.load-box-right.show {
  opacity: 1;
  transform: translateX(0px);
}

.load-box-left {
  opacity: 0;
  transform: translateX(-150px);
  transition: all 0.8s ease-out;
}

.load-box-left.show {
  opacity: 1;
  transform: translateX(0px);
}

.load-box-bottom {
  opacity: 0;
  transform: translateY(200px);
  transition: all 0.8s ease-out;
}

.load-box-bottom.show {
  opacity: 1;
  transform: translateY(0px);
}

.typing {
  border-right: 2px solid var(--primary-blue);
  white-space: nowrap;
  overflow: hidden;
  animation: blink 0.7s infinite;
}

@keyframes blink {
  0% {
    border-color: transparent;
  }
  50% {
    border-color: var(--primary-blue);
  }
  100% {
    border-color: transparent;
  }
}

@media (max-width: 640px) {
  .portfolio-loader-core-wrap {
    width: 190px;
    height: 190px;
  }

  .portfolio-loader-core {
    width: 122px;
    height: 122px;
  }

  .portfolio-loader-progress-ring {
    inset: -13px;
  }

  .portfolio-loader-text {
    font-size: 11px;
    letter-spacing: 1.3px;
  }

  .portfolio-loader-word {
    max-width: 40vw;
    font-size: 10px;
    letter-spacing: 0.6px;
  }

  .portfolio-loader-progress-wrap {
    bottom: 28px;
    width: 160px;
  }
}

@media (max-width: 380px) {
  .typing {
    white-space: normal;
  }

  .portfolio-loader-word {
    font-size: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio-loader-core,
  .portfolio-loader-core-glow,
  .portfolio-loader-ring {
    animation: none;
  }

  .portfolio-loader.is-finishing {
    transition-duration: 0.15s;
  }
}
</style>
