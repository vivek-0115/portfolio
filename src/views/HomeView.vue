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

const isMobile = typeof window !== 'undefined' && window.innerWidth <= 640

const loaderVisible = ref(true)
const loadingMessage = ref('Preparing')
const loadingProgress = ref(0)

const loadingMessages = [
  'Initializing',
  'Calibrating',
  'Indexing',
  'Compiling',
  'Optimizing',
  'Generating',
  'Finalizing',
  'Almost Ready'
]

/* =========================================================
   LOADER TIMING CONFIG  — all values in seconds.
   Tweak these to change how long the intro takes.
   By default the WHOLE intro (progress bar + merge/reveal)
   finishes somewhere between LOADER_MIN and LOADER_MAX.
   ========================================================= */
const LOADER_MIN_DURATION = 5      // shortest total intro
const LOADER_MAX_DURATION = 10      // longest total intro
const LOADER_EXIT_DURATION = 2.2   // merge/reveal transition after the bar fills

const loaderWords = [
  'Vivek Kumar',
  'Bytes Code',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'Artificial Intelligence',
  'Backend Engineering',
  'Data Science',
  'Neural Networks',
  'Large Language Models',
  'Python Programming',
  'Problem Solving',
  'Prompt Engineering',
  'Application Programming Interfaces'
]

const shuffledLoaderWords = ref(
  [...loaderWords].sort(() => Math.random() - 0.5)
)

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
  // Per-load duration: total intro lands within LOADER_MIN–LOADER_MAX seconds
  const loaderDuration = LOADER_MIN_DURATION + Math.random() * (LOADER_MAX_DURATION - LOADER_MIN_DURATION)
  const loadPhase = Math.max(2.5, loaderDuration - LOADER_EXIT_DURATION)
  const timeScale = loadPhase / 10

  loader = document.querySelector('.portfolio-loader')
  core = document.querySelector('.portfolio-loader-core')
  const coreText = document.querySelector('.portfolio-loader-text')
  const wordElements = gsap.utils.toArray('.portfolio-loader-word')
  const progress = document.querySelector('.portfolio-loader-progress')
  const progressNumber = document.querySelector('.portfolio-loader-progress-number')
  const progressRing = document.querySelector('.portfolio-loader-progress-ring')
  const particles = gsap.utils.toArray('.portfolio-loader-particle')

if (!loader || !core || !coreText) return

  // Full viewport dimensions for proper full-screen loading
  const width = window.innerWidth
  const height = window.innerHeight
  const shortestSide = Math.min(width, height)

  // Responsive radius based on actual viewport - ensures circle fits with margins
  const baseRadius = Math.max(120, shortestSide * 0.32)
  const radius = height < 520
    ? Math.max(100, shortestSide * 0.30)
    : baseRadius

  // Force full viewport coverage
  loader.style.width = `${width}px`
  loader.style.height = `${height}px`

  // Ensure progress bar has adequate bottom margin (responsive)
  const progressWrap = document.querySelector('.portfolio-loader-progress-wrap')
  if (progressWrap) {
    const bottomMargin = width < 480 ? 24 : (width < 768 ? 32 : 42)
    progressWrap.style.bottom = `${bottomMargin}px`
  }

  // Shuffle words each load for fresh layout
  const shuffledWords = [...loaderWords].sort(() => Math.random() - 0.5)
  
  // Calculate non-overlapping positions using spacing algorithm
  const wordCount = wordElements.length
  const minAngleGap = (Math.PI * 2) / wordCount * 0.85 // 85% of even spacing
  
  wordElements.forEach((word, index) => {
    const baseAngle = (index / wordElements.length) * Math.PI * 2 - Math.PI / 2
    // Add controlled jitter that won't cause overlap
    const angleJitter = (Math.random() - 0.5) * Math.min(0.6, minAngleGap * 0.4)
    const angle = baseAngle + angleJitter
    
    // Use 3 rings with guaranteed spacing
    const ringIndex = index % 3
    const ringOffset = ringIndex * (isMobile ? 26 : 40)

    // On small screens, thin out the orbiting words so they don't crowd or
    // overlap the core / each other on a narrow viewport.
    if (isMobile && index % 3 === 2) {
      gsap.set(word, { opacity: 0, display: 'none' })
      return
    }

    // Pull the orbit slightly inward on mobile so words stay on-screen.
    const orbitScale = isMobile ? 0.86 : 1
    const wordRadius = (radius * (0.8 + Math.random() * 0.3) + ringOffset) * orbitScale
    const x = Math.cos(angle) * wordRadius
    const y = Math.sin(angle) * wordRadius

    gsap.set(word, {
      x,
      y,
      xPercent: -50,
      yPercent: -50,
      scale: 0.85 + Math.random() * 0.25,
      opacity: 0,
      display: 'block'
    })
  })

  gsap.set(loader, { autoAlpha: 1 })
  gsap.set(core, { scale: 0.78, opacity: 0 })
  gsap.set(coreText, { opacity: 0, y: 16 })
  gsap.set(wordElements, { opacity: 0 })
  gsap.set(progress, { width: '0%' })
  gsap.set(progressNumber, { innerText: 0 })

  loaderTimeline = gsap.timeline({
    defaults: { ease: 'power3.out' }
  })

  // ============ UNIFIED TIMELINE (same design all devices) ============
  loaderTimeline
    .to(core, {
      scale: 1,
      opacity: 1,
      duration: 0.85,
      ease: 'back.out(1.7)'
    })
    .to(coreText, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out'
    }, '-=0.4')
    .to(wordElements, {
      opacity: 1,
      duration: 0.7,
      stagger: 0.05,
      ease: 'power2.out'
    }, '-=0.45')
    .to(wordElements, {
      yoyo: true,
      repeat: 1,
      duration: 1.1,
      opacity: 0.68,
      stagger: {
        each: 0.03,
        from: 'random'
      },
      ease: 'sine.inOut'
    }, '-=0.1')
    .set(wordElements, { xPercent: -50, yPercent: -50 })

  // Words are progressively pulled into the central AI core.
  wordElements.forEach((word, index) => {
    const delay = (1.4 + index * (0.35 + Math.random() * 0.25)) * timeScale
    const duration = (0.8 + Math.random() * 0.4) * timeScale
    const jitterX = (Math.random() - 0.5) * 30
    const jitterY = (Math.random() - 0.5) * 30

    loaderTimeline.to(word, {
      x: jitterX,
      y: jitterY,
      xPercent: -50,
      yPercent: -50,
      scale: 0.05,
      opacity: 0,
      duration,
      ease: 'power3.in',
      onStart: () => word.classList.add('is-merging'),
      onComplete: () => word.classList.remove('is-merging')
    }, delay)
  })

  // Central text sequence.
  loadingMessages.forEach((message, index) => {
    const time = (1.0 + index * 1.1) * timeScale

    loaderTimeline.to(coreText, {
      opacity: 0,
      scale: 0.7,
      duration: 0.14,
      ease: 'power2.in'
    }, time)

    loaderTimeline.call(() => {
      loadingMessage.value = message
    }, [], time + 0.14)

    loaderTimeline.to(coreText, {
      opacity: 1,
      scale: 1,
      duration: 0.18,
      ease: 'back.out(2)'
    }, time + 0.14)
  })

  // Progress bar and percentage run for exactly 10 seconds.
  progressTween = gsap.to(progress, {
    width: '100%',
    duration: loadPhase,
    ease: 'none'
  })

  gsap.to({ value: 0 }, {
    value: 100,
    duration: loadPhase,
    ease: 'none',
    onUpdate() {
      const value = Math.floor(this.targets()[0].value)
      loadingProgress.value = value
      if (progressRing) progressRing.style.setProperty('--lp', value)
    }
  })

  gsap.to(progressNumber, {
    innerText: 100,
    duration: loadPhase,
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
      opacity: `random(0.15, 0.75)`,
      duration: `random(2.2, 4)`,
      repeat: -1,
      yoyo: true,
      delay: index * 0.12,
      ease: 'sine.inOut'
    })
  })

  // Mobile: reduce particle count for performance
  if (isMobile) {
    particles.slice(12).forEach((p) => {
      gsap.set(p, { opacity: 0, display: 'none' })
    })
  }

  loaderFinishTimeout = window.setTimeout(finishLoader, loadPhase * 1000)
}

let loaderFinished = false

function finishLoader() {
  if (loaderFinished || !loader) return
  loaderFinished = true

  document.body.style.overflow = ''

  loader.classList.add('is-collapsing')

  const orb = document.querySelector('.hero-orb-wrap')
  const wrap = document.querySelector('.portfolio-loader-core-wrap')
  const flash = document.querySelector('.portfolio-loader-flash')

  finishTimeline = gsap.timeline()

  // 1) Everything except the core dissolves and merges inward
  finishTimeline.to('.portfolio-loader-word', {
    opacity: 0,
    scale: 0.35,
    filter: 'blur(5px)',
    duration: 0.55,
    ease: 'power2.in',
    stagger: { each: 0.02, from: 'center' }
  }, 0)
  finishTimeline.to('.portfolio-loader-particle', { opacity: 0, duration: 0.4 }, 0)
  finishTimeline.to('.portfolio-loader-brand', { opacity: 0, y: 10, duration: 0.4 }, 0)
  finishTimeline.to('.portfolio-loader-progress-wrap', { opacity: 0, duration: 0.4 }, 0.1)
  finishTimeline.to('.portfolio-loader-text', { opacity: 0, scale: 0.8, duration: 0.5 }, 0)
  finishTimeline.to('.portfolio-loader-ring', { opacity: 0, duration: 0.6, ease: 'power2.in' }, 0)
  finishTimeline.to('.portfolio-loader-progress-ring', { opacity: 0, scale: 0.6, duration: 0.6 }, 0)

  // 2) The core (loading ring) brightens as it prepares to travel
  finishTimeline.to('.portfolio-loader-core', {
    boxShadow:
      '0 0 50px rgba(31, 81, 255, 0.5), 0 0 130px rgba(31, 81, 255, 0.22), inset 0 0 55px rgba(31, 81, 255, 0.32)',
    borderColor: 'rgba(96, 165, 250, 0.9)',
    duration: 0.7
  }, 0)

  // 3) Travel the loading ring to the profile picture ring and scale to match
  if (wrap && orb) {
    const lr = wrap.getBoundingClientRect()
    const or = orb.getBoundingClientRect()
    const dx = (or.left + or.width / 2) - (lr.left + lr.width / 2)
    const dy = (or.top + or.height / 2) - (lr.top + lr.height / 2)
    const scale = or.width / lr.width

    finishTimeline.to(wrap, {
      x: dx,
      y: dy,
      scale,
      duration: 0.95,
      ease: 'power3.inOut'
    }, 0.55)
  } else if (core) {
    finishTimeline.to(core, { scale: 0, opacity: 0, duration: 0.6, ease: 'power3.in' }, 0.55)
  }

  // 4) Flash pop exactly at the profile picture ring
  if (flash && orb) {
    const or = orb.getBoundingClientRect()
    const fx = (or.left + or.width / 2) - window.innerWidth / 2
    const fy = (or.top + or.height / 2) - window.innerHeight / 2
    gsap.set(flash, { xPercent: -50, yPercent: -50, left: '50%', top: '50%', x: fx, y: fy, scale: 0, opacity: 0 })
    finishTimeline.to(flash, { scale: 12, opacity: 0.9, duration: 0.4, ease: 'power2.out' }, 1.15)
    finishTimeline.to(flash, { scale: 30, opacity: 0, duration: 0.8, ease: 'power3.inOut' }, 1.5)
  }

  // 5) Reveal the profile picture ring as the loader ring lands on it
  if (orb) {
    gsap.set(orb, { clipPath: 'circle(0% at 50% 50%)' })
    finishTimeline.to(orb, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 0.9,
      ease: 'power2.inOut'
    }, 1.2)
    finishTimeline.add(() => {
      orb.classList.add('revealed')
      gsap.set(orb, { clipPath: 'none' })
    }, 2.1)
  }

  // 6) Drop the loader once the merge is complete
  finishTimeline.add(() => {
    loader.classList.add('is-finishing')
    loaderVisible.value = false
  }, 2.15)

  animateHeroReveal()
  startTyping()
}

function animateHeroReveal() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo('.hero-top > *', {
      y: -18,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1
    }, 0.45)
    .fromTo('.hero-word', {
      yPercent: 115,
      opacity: 0
    }, {
      yPercent: 0,
      opacity: 1,
      duration: 0.95,
      stagger: 0.14,
      ease: 'power4.out'
    }, 0.6)
    .fromTo('.hero-sub', {
      y: 28,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.7
    }, 1.1)
    .fromTo('.hero-desc', {
      y: 24,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1
    }, 1.25)
    .fromTo('.hero-chips > span', {
      y: 16,
      opacity: 0,
      scale: 0.85
    }, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.45,
      stagger: 0.06
    }, 1.4)
    .fromTo('.hero-ctas > *', {
      y: 22,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.08
    }, 1.52)
    .fromTo('.hero-socials > *', {
      y: 16,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.07
    }, 1.62)
    .fromTo('.hero-watermark', {
      opacity: 0
    }, {
      opacity: 1,
      duration: 1
    }, 1.1)
    .fromTo('.hero-scroll', {
      opacity: 0
    }, {
      opacity: 1,
      duration: 0.8
    }, 1.8)
}

onMounted(async () => {
  await nextTick()

  shuffledLoaderWords.value = [...loaderWords].sort(() => Math.random() - 0.5)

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
          v-for="word in shuffledLoaderWords"
          :key="word"
          class="portfolio-loader-word"
          :class="{ 'loader-word-long': word.length > 20 }"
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

    <div class="container mx-auto border-lr px-6 md:px-8 py-10 md:py-12 relative">
      <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <!-- AURORA BLOBS -->
        <div class="hero-aurora absolute -top-24 -left-32 w-[420px] h-[420px] rounded-full bg-blue-600/15 blur-3xl"></div>
        <div class="hero-aurora absolute -bottom-32 right-0 w-[460px] h-[460px] rounded-full bg-sky-500/15 blur-3xl" style="animation-delay: -8s"></div>
        <!-- WATERMARK -->
        <div class="hero-watermark absolute right-8 bottom-32 hidden lg:block text-[6rem] xl:text-[7rem] font-black uppercase leading-none tracking-tight text-transparent select-none" style="-webkit-text-stroke: 2px rgba(37, 99, 235, 0.28);">
          BytesCode
        </div>
      </div>

      <div class="relative grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] lg:items-center gap-12 lg:gap-6">
        <!-- ============ LEFT: TEXT ============ -->
        <div class="order-2 lg:order-1">
          <div class="hero-top flex flex-wrap items-center gap-4">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[4px] uppercase">— Hello, I'm</span>
            <span class="hero-badge inline-flex items-center gap-2 text-[11px] tracking-[2px] uppercase border-all border-hover px-3 py-1.5">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to work
            </span>
          </div>

          <h1 class="mt-5 space-grotesk leading-[0.95] tracking-tight">
            <span class="block overflow-hidden">
              <span class="hero-word block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase">Vivek</span>
            </span>
            <span class="block overflow-hidden">
              <span class="hero-word block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">Kumar</span>
            </span>
          </h1>

          <div class="hidden md:flex items-center gap-2 mt-4 text-xs tracking-[3px] uppercase text-gray-400 dark:text-gray-500">
            <span class="h-px w-10 bg-blue-500/60"></span>
            Backend & AI Engineer
          </div>

          <p class="hero-sub mt-5 text-xl md:text-2xl font-medium space-grotesk">
            Backend Developer with
            <span id="typing-text" class="typing text-blue-700 dark:text-blue-400"></span> Expertise.
          </p>

          <p class="hero-desc mt-3 max-w-xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            I build scalable backend systems and efficient APIs, developing intelligent ML,
            deep learning, and GenAI solutions that turn data into reliable, real-world AI applications.
          </p>

          <p class="hero-desc mt-4 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <Icon icon="mdi:school-outline" class="w-4 h-4 text-blue-500" />
            Currently — BS Data Science & ML, IIT Madras
          </p>

          <div class="hero-chips flex flex-wrap gap-2 mt-4">
            <span class="border-all border-hover px-3 py-1 text-xs text-gray-700 dark:text-gray-300">Python</span>
            <span class="border-all border-hover px-3 py-1 text-xs text-gray-700 dark:text-gray-300">FastAPI</span>
            <span class="border-all border-hover px-3 py-1 text-xs text-gray-700 dark:text-gray-300">PyTorch</span>
            <span class="border-all border-hover px-3 py-1 text-xs text-gray-700 dark:text-gray-300">RAG / LLMs</span>
          </div>

          <div class="hero-ctas mt-6 flex flex-wrap items-center gap-3">
            <AnimatedButton label="Download CV" />
            <a
              href="/#projects"
              class="btn-ghost group"
            >
              Explore my work
              <Icon icon="mdi:arrow-down" class="btn-ghost__arrow w-4 h-4" />
            </a>
          </div>

          <div class="hero-socials flex items-center gap-3 mt-7">
            <a href="https://github.com/vivek-0115" target="_blank" aria-label="GitHub" class="hero-social">
              <Icon icon="mdi:github" class="w-5 h-5" />
            </a>
            <a href="https://leetcode.com/u/vivek-0115/" target="_blank" aria-label="LeetCode" class="hero-social">
              <Icon icon="simple-icons:leetcode" class="w-5 h-5" />
            </a>
            <a href="https://www.kaggle.com/vivek0620" target="_blank" aria-label="Kaggle" class="hero-social">
              <Icon icon="simple-icons:kaggle" class="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/vivek-0115-kumar/" target="_blank" aria-label="LinkedIn" class="hero-social">
              <Icon icon="mdi:linkedin" class="w-5 h-5" />
            </a>
            <span class="h-4 w-px bg-gray-300 dark:bg-gray-600"></span>
            <span class="text-xs text-gray-400 dark:text-gray-500">Patna, India · Remote-friendly</span>
          </div>
        </div>

        <!-- ============ RIGHT: ORB AVATAR ============ -->
        <div class="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="hero-orb-wrap group relative w-60 h-60 md:w-80 md:h-80 xl:w-[340px] xl:h-[340px]">
            <div
              class="hero-orb-glow absolute -inset-12 rounded-full bg-blue-600/20 blur-3xl pointer-events-none transition-all duration-500"
              aria-hidden="true"
            ></div>

            <div class="hero-orb-ring" aria-hidden="true"></div>

            <!-- Base circle -->
            <div class="hero-orb-frame absolute inset-0 rounded-full border-all border-hover bg-white/50 dark:bg-gray-950/50 backdrop-blur-[2px]"></div>

            <!-- Profile photo pops out from the top of the circle -->
            <div class="hero-orb-photo" aria-hidden="true">
              <img
                src="../assets/BytesCode.png"
                alt="Vivek Kumar portrait"
                class="hero-orb-img object-cover"
              />
              <span class="hero-orb-shine" aria-hidden="true"></span>
            </div>

            <div
              class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap border-all border-hover bg-white/70 dark:bg-gray-950/70 backdrop-blur-md px-3 py-1.5 text-[11px] tracking-[2px] uppercase"
            >
              Backend · ML · GenAI
            </div>
          </div>
        </div>
      </div>

      <!-- SCROLL CUE -->
      <div class="hero-scroll relative mt-12 lg:mt-6 flex flex-col items-center gap-2" aria-hidden="true">
        <span class="text-[10px] tracking-[4px] uppercase text-gray-400 dark:text-gray-500">Scroll</span>
        <span class="relative h-10 w-px overflow-hidden bg-gray-300 dark:bg-gray-700">
          <span class="scroll-dot absolute top-0 left-0 w-px h-4 bg-blue-500"></span>
        </span>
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

  max-width: 34vw;
  white-space: normal;
  text-align: center;
  line-height: 1.15;

  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;

  color: color-mix(in srgb, var(--text-color) 65%, transparent);
  text-shadow: 0 0 12px rgba(31, 81, 255, 0.16);
  will-change: transform, opacity;
}

.portfolio-loader-word.loader-word-long {
  font-size: 12px;
  letter-spacing: 0.3px;
  max-width: 42vw;
}

.portfolio-loader-word.is-merging {
  color: #3b82f6;
  text-shadow:
    0 0 10px rgba(59, 130, 246, 0.7),
    0 0 24px rgba(59, 130, 246, 0.35);
}

.portfolio-loader-core-wrap {
  position: relative;
  width: clamp(200px, 66vmin, 330px);
  height: clamp(200px, 66vmin, 330px);
  display: grid;
  place-items: center;
  z-index: 2;
  will-change: transform;
}

.portfolio-loader-core {
  position: relative;
  width: clamp(118px, 40vmin, 168px);
  height: clamp(118px, 40vmin, 168px);
  display: grid;
  place-items: center;
  border-radius: 50%;

  background:
    radial-gradient(circle at 32% 28%,
      rgba(96, 165, 250, 0.32) 0%,
      rgba(31, 81, 255, 0.14) 42%,
      var(--background-color) 100%);

  border: 1px solid rgba(59, 130, 246, 0.65);
  box-shadow:
    0 0 26px rgba(31, 81, 255, 0.32),
    0 0 80px rgba(31, 81, 255, 0.12),
    inset 0 0 32px rgba(31, 81, 255, 0.18),
    inset 0 0 60px rgba(96, 165, 250, 0.08);

  animation: loader-core-pulse 2.5s ease-in-out infinite;
  overflow: hidden;
}

.portfolio-loader-core::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    rgba(96, 165, 250, 0.35) 60deg,
    transparent 140deg,
    transparent 220deg,
    rgba(59, 130, 246, 0.25) 300deg,
    transparent 360deg
  );
  mix-blend-mode: screen;
  animation: loader-ring-spin 6s linear infinite;
  pointer-events: none;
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
  pointer-events: none;
}

/* Leading glowing arc that sweeps around the ring */
.portfolio-loader-ring-one {
  inset: 0;
  background: conic-gradient(
    from 0deg,
    rgba(59, 130, 246, 0) 0deg,
    rgba(96, 165, 250, 0.95) 38deg,
    rgba(191, 219, 254, 1) 52deg,
    rgba(59, 130, 246, 0) 96deg,
    rgba(59, 130, 246, 0) 360deg
  );
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
  filter: drop-shadow(0 0 7px rgba(59, 130, 246, 0.55));
  animation: loader-ring-spin 7s linear infinite;
}

/* Faint full track ring with gradient shading */
.portfolio-loader-ring-two {
  inset: -14px;
  border: 1px solid transparent;
  background:
    linear-gradient(var(--background-color), var(--background-color)) padding-box,
    conic-gradient(from 180deg, rgba(59, 130, 246, 0.05), rgba(96, 165, 250, 0.4), rgba(59, 130, 246, 0.05)) border-box;
  opacity: 0.6;
  animation: loader-ring-spin 13s linear infinite reverse;
}

.portfolio-loader-ring-three {
  inset: -28px;
  border: 1px dashed rgba(59, 130, 246, 0.28);
  box-shadow: 0 0 14px rgba(31, 81, 255, 0.08) inset;
  animation: loader-ring-spin 21s linear infinite;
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
  filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.55));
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

.hero-orb-wrap {
  will-change: clip-path;
}

.hero-orb-ring {
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  border: 1px dashed rgba(59, 130, 246, 0.45);
  box-shadow: 0 0 18px rgba(59, 130, 246, 0.12);
  animation: loader-ring-spin 16s linear infinite;
  transition: opacity 0.9s ease, border-style 0.9s ease, border-color 0.9s ease, box-shadow 0.9s ease;
  pointer-events: none;
}

.hero-orb-wrap.revealed .hero-orb-ring {
  animation: none;
  border-style: solid;
  border-color: color-mix(in srgb, var(--primary-blue) 22%, transparent);
  box-shadow: none;
  opacity: 0.8;
}

.hero-orb-shine {
  position: absolute;
  top: -60%;
  left: -30%;
  width: 55%;
  height: 220%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: rotate(24deg);
  opacity: 0;
  pointer-events: none;
}

.hero-orb-wrap.revealed .hero-orb-shine {
  animation: hero-orb-shine-sweep 1s ease 0.55s forwards;
}

@keyframes hero-orb-shine-sweep {
  0% {
    opacity: 0;
    transform: translateX(-60%) rotate(24deg);
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateX(340%) rotate(24deg);
  }
}

/* ===== PROFILE PICTURE HOVER EFFECTS ===== */
.hero-orb-wrap {
  cursor: pointer;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.hero-orb-wrap:hover {
  transform: translateY(-8px);
}

.hero-orb-glow {
  opacity: 0.7;
}

.hero-orb-wrap:hover .hero-orb-glow {
  opacity: 1;
  transform: scale(1.08);
}

.hero-orb-img {
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.6s ease;
}

.hero-orb-wrap:hover .hero-orb-img {
  transform: scale(1.08);
  filter: saturate(1.15) contrast(1.05);
}

.hero-orb-frame {
  transition: box-shadow 0.45s ease, border-color 0.45s ease;
}

.hero-orb-wrap:hover .hero-orb-frame {
  border-color: rgba(96, 165, 250, 0.9);
  box-shadow:
    0 0 0 1px rgba(96, 165, 250, 0.4),
    0 18px 50px -12px rgba(37, 99, 235, 0.55);
}

.hero-orb-wrap:hover .hero-orb-ring {
  border-color: rgba(96, 165, 250, 0.9);
  box-shadow: 0 0 28px rgba(59, 130, 246, 0.4);
  animation-duration: 6s;
}

.hero-orb-wrap:hover .hero-orb-shine {
  animation: hero-orb-shine-sweep 1.1s ease;
}

/* Photo sits inside the circle, then emerges from the top on hover */
.hero-orb-photo {
  position: absolute;
  left: 50%;
  top: 7%;
  width: 85%;
  height: 85%;
  transform: translateX(-50%) scale(1);
  border-radius: 50%;
  overflow: hidden;
  z-index: 2;
  background: var(--background-color);
  border: 3px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
  transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.45s ease, border-color 0.45s ease;
}

.hero-orb-wrap:hover .hero-orb-photo {
  transform: translateX(-50%) translateY(-42%) scale(1.01);
  border-color: #fff;
  box-shadow: 0 20px 46px -12px rgba(0, 0, 0, 0.38);
}

@media (prefers-reduced-motion: reduce) {
  .hero-orb-wrap,
  .hero-orb-img,
  .hero-orb-glow,
  .hero-orb-frame,
  .hero-orb-ring {
    transition: none;
  }
  .hero-orb-wrap:hover .hero-orb-shine {
    animation: none;
  }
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
  filter: drop-shadow(0 0 25px rgba(0, 150, 255, 0.25));
}

@keyframes hero-aurora-drift {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(40px, -30px) scale(1.15);
  }
}

.hero-aurora {
  animation: hero-aurora-drift 14s ease-in-out infinite;
}

@keyframes hero-scroll-drop {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(300%);
  }
}

.scroll-dot {
  animation: hero-scroll-drop 1.8s ease-in-out infinite;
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
  .portfolio-loader-progress-ring {
    inset: -13px;
  }

  .portfolio-loader-core-wrap {
    width: clamp(170px, 62vmin, 260px);
    height: clamp(170px, 62vmin, 260px);
  }

  .portfolio-loader-core {
    width: clamp(104px, 38vmin, 150px);
    height: clamp(104px, 38vmin, 150px);
  }

  .portfolio-loader-text {
    font-size: 11px;
    letter-spacing: 1.3px;
  }

  .portfolio-loader-word {
    max-width: 36vw;
    font-size: 9px;
    letter-spacing: 0.3px;
  }

  .portfolio-loader-progress-wrap {
    bottom: 28px;
    width: 150px;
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

  .hero-aurora,
  .scroll-dot {
    animation: none;
  }

  .hero-orb-ring,
  .hero-orb-shine {
    transition: none;
    animation: none;
  }

  .portfolio-loader.is-finishing {
    transition-duration: 0.15s;
  }
}

/* Progress bar & brand protection */
.portfolio-loader-progress-wrap {
  z-index: 3;
  /* Dynamic bottom margin handled via JS, fallback here */
  bottom: 42px;
}

.portfolio-loader-brand {
  z-index: 3;
}

/* Responsive progress bar positioning */
@media (max-width: 768px) {
  .portfolio-loader-progress-wrap {
    bottom: 32px;
  }
}

@media (max-width: 480px) {
  .portfolio-loader-progress-wrap {
    bottom: 24px;
  }
}

/* Mobile brand position fix */
@media (max-width: 640px) {
  .portfolio-loader-brand {
    bottom: 8px;
  }
}

/* Mobile compact mode for landscape/short screens */
@media (max-height: 560px) {
  .portfolio-loader-core-wrap {
    width: 150px;
    height: 150px;
  }

  .portfolio-loader-core {
    width: 100px;
    height: 100px;
  }

  .portfolio-loader-text {
    font-size: 10px;
    letter-spacing: 1px;
  }

  .portfolio-loader-word {
    max-width: 48vw;
    font-size: 9px;
    letter-spacing: 0.4px;
  }

  .portfolio-loader-progress-wrap {
    bottom: 18px;
    width: 140px;
  }

  .portfolio-loader-brand {
    bottom: 6px;
    font-size: 7px;
    letter-spacing: 2px;
  }

  .portfolio-loader-progress-ring {
    inset: -10px;
  }
}

/* Long word mobile adjustments */
@media (max-width: 640px) {
  .portfolio-loader-word.loader-word-long {
    font-size: 8px;
    max-width: 52vw;
  }
}

@media (max-width: 380px) {
  .portfolio-loader-word.loader-word-long {
    font-size: 7px;
  }
}

/* Word collision prevention - ensure words don't overlap progress bar */
.portfolio-loader-word {
  /* Ensure words stay within safe zone */
  max-height: 70vh;
  overflow: hidden;
}

@media (max-width: 640px) {
  .portfolio-loader-word {
    max-width: 50vw;
  }
}

/* =========================================
   HERO BUTTONS — theme-colored UI
   ========================================= */

/* Secondary / ghost button */
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.4rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--text-color);
  border: 1px solid color-mix(in srgb, #3b82f6 45%, transparent);
  background-color: color-mix(in srgb, #3b82f6 0%, transparent);
  position: relative;
  transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease,
    box-shadow 0.3s ease, transform 0.3s ease;
}

.btn-ghost:hover {
  color: #2563eb;
  border-color: #3b82f6;
  background-color: color-mix(in srgb, #3b82f6 9%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, #3b82f6 14%, transparent);
  transform: translateY(-2px);
}

.dark .btn-ghost {
  color: var(--text-color);
  border-color: color-mix(in srgb, #60a5fa 40%, transparent);
}

.dark .btn-ghost:hover {
  color: #93c5fd;
  border-color: #60a5fa;
  background-color: color-mix(in srgb, #60a5fa 12%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, #60a5fa 16%, transparent);
}

.btn-ghost__arrow {
  transition: transform 0.3s ease;
}

.btn-ghost:hover .btn-ghost__arrow {
  transform: translateY(3px);
}

/* Social icon buttons */
.hero-social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  border: 1px solid color-mix(in srgb, var(--text-color) 18%, transparent);
  color: var(--text-color);
  background-color: transparent;
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease,
    transform 0.3s ease, box-shadow 0.3s ease;
}

.hero-social:hover {
  color: #fff;
  background: linear-gradient(120deg, #2563eb, #0ea5e9);
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(37, 99, 235, 0.65);
}

.dark .hero-social:hover {
  color: #fff;
  box-shadow: 0 10px 20px -10px rgba(56, 130, 246, 0.7);
}

@media (prefers-reduced-motion: reduce) {
  .btn-ghost,
  .btn-ghost__arrow,
  .hero-social {
    transition: none;
  }
}
</style>
