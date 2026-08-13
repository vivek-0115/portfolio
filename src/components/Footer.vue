<script setup>
import { Icon } from '@iconify/vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const year = new Date().getFullYear()

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' }
]

const socials = [
  { icon: 'mdi:github', href: 'https://github.com/vivek-0115', label: 'GitHub' },
  { icon: 'mdi:linkedin', href: 'https://www.linkedin.com/in/vivek-0115-kumar/', label: 'LinkedIn' },
  { icon: 'mdi:youtube', href: 'https://www.youtube.com/@bytescode-21', label: 'YouTube' },
  { icon: 'mdi:twitter', href: 'https://x.com/yourusername', label: 'X / Twitter' }
]

const footerRef = ref(null)
let io

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  const root = footerRef.value
  const targets = root ? root.querySelectorAll('.reveal') : []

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
  <section ref="footerRef" class="mb-4 border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <div class="footer-inner px-6 md:px-8 pt-10 pb-6">
        <div class="reveal grid grid-cols-1 md:grid-cols-3 gap-10">

          <!-- BRAND -->
          <div class="space-y-3">
            <p class="text-3xl font-bold bonheur-royale-regular text-blue-600 dark:text-blue-500">
              Bytes Code
            </p>
            <p class="text-sm text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
              Backend engineering and AI products — turning data into dependable, real-world applications.
            </p>
          </div>

          <!-- QUICK LINKS -->
          <div>
            <p class="text-[10px] tracking-[3px] uppercase text-gray-400 dark:text-gray-500 mb-3">Navigate</p>
            <nav class="grid grid-cols-2 gap-x-6 gap-y-2">
              <a
                v-for="link in links"
                :key="link.label"
                :href="link.href"
                class="text-sm text-gray-600 dark:text-gray-400 w-fit transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {{ link.label }}
              </a>
            </nav>
          </div>

          <!-- CONNECT -->
          <div>
            <p class="text-[10px] tracking-[3px] uppercase text-gray-400 dark:text-gray-500 mb-3">Connect</p>
            <div class="space-y-2">
              <a
                href="mailto:vivekraj0620@gmail.com"
                class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 w-fit transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Icon icon="mdi:email-outline" class="w-4 h-4" />
                vivekraj0620@gmail.com
              </a>
              <a
                href="mailto:bytescode0115@gmail.com"
                class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 w-fit transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Icon icon="mdi:email-fast-outline" class="w-4 h-4" />
                bytescode0115@gmail.com
              </a>
            </div>

            <div class="mt-4 flex gap-3">
              <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href"
                target="_blank"
                rel="noopener"
                :aria-label="social.label"
                class="border-all border-hover p-2 transition-all duration-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 hover:-translate-y-0.5"
              >
                <Icon :icon="social.icon" class="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <!-- BOTTOM BAR -->
        <div class="reveal mt-10 pt-5 border-t border-gray-300 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-gray-500 dark:text-gray-400">
            © {{ year }} Vivek Kumar · BytesCode. All rights reserved.
          </p>

          <button
            class="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[2px] text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
            @click="scrollToTop"
          >
            Back to top
            <span class="inline-flex p-1.5 border-all border-hover transition-transform duration-300 group-hover:-translate-y-1">
              <Icon icon="mdi:arrow-up" class="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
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