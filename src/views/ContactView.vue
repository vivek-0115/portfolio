<script setup>
import { Icon } from '@iconify/vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const channels = [
  {
    icon: 'mdi:email-outline',
    label: 'Email me',
    value: 'vivekraj0620@gmail.com',
    href: 'mailto:vivekraj0620@gmail.com',
    note: 'Personal'
  },
  {
    icon: 'mdi:email-fast-outline',
    label: 'Email BytesCode',
    value: 'bytescode0115@gmail.com',
    href: 'mailto:bytescode0115@gmail.com',
    note: 'Work'
  },
  {
    icon: 'mdi:whatsapp',
    label: 'WhatsApp',
    value: '+91 72540 36259',
    href: 'https://wa.me/7254036259',
    note: 'Fastest reply'
  },
  {
    icon: 'mdi:phone-outline',
    label: 'Call',
    value: '+91 62073 78171',
    href: 'tel:+916207378171',
    note: 'Available Mon–Sat'
  },
  {
    icon: 'mdi:home-map-marker',
    label: 'Location',
    value: 'Patna, Bihar · India',
    href: null,
    note: 'Remote-friendly'
  }
]

const socials = [
  { icon: 'mdi:github', href: 'https://github.com/vivek-0115', label: 'GitHub' },
  { icon: 'mdi:linkedin', href: 'https://www.linkedin.com/in/vivek-0115-kumar/', label: 'LinkedIn' },
  { icon: 'mdi:twitter', href: 'https://x.com/yourusername', label: 'X / Twitter' },
  { icon: 'mdi:youtube', href: 'https://www.youtube.com/@bytescode-21', label: 'YouTube' }
]

const submitted = ref(false)
const contactSectionRef = ref(null)
let io

const handleSubmit = (e) => {
  e.preventDefault()
  const form = e.target
  submitted.value = true
  form.reset()
  window.setTimeout(() => {
    submitted.value = false
  }, 4500)
}

onMounted(() => {
  const root = contactSectionRef.value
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
  io?.disconnect()
})
</script>

<template>
  <section ref="contactSectionRef" class="border-ob relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div class="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
    </div>

    <div class="container mx-auto border-lr relative">
      <!-- HERO HEADER -->
      <div class="contact-hero border-ob py-10 md:py-14 px-6 md:px-8">
        <div class="contact-hero-inner">
          <div class="reveal flex items-center gap-3">
            <span class="text-blue-600 dark:text-blue-400 text-sm tracking-[3px] uppercase">Contact</span>
            <span class="h-px w-16 bg-blue-500/70"></span>
          </div>

          <h2 class="reveal mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-3xl">
            Let's build something
            <span class="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 bg-clip-text text-transparent">
              worth shipping.
            </span>
          </h2>

          <p class="reveal mt-4 max-w-2xl text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Backend, ML, or GenAI — if you have a problem worth solving, I'd like to hear about it.
          </p>
        </div>
      </div>

      <!-- BODY -->
      <div class="px-6 md:px-8 py-8 md:py-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

          <!-- CHANNELS -->
          <div class="contact-channels flex flex-col gap-3">
            <a
              v-for="channel in channels"
              :key="channel.label"
              :href="channel.href"
              :class="channel.href ? 'cursor-pointer' : 'cursor-default'"
              class="contact-channel reveal-left group relative flex items-center gap-4 border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/70 dark:hover:bg-gray-900/60 hover:border-blue-400/70 dark:hover:border-blue-500/60 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)]"
            >
              <div class="shrink-0 p-2.5 border-all border-hover bg-gradient-to-br from-blue-500/10 to-sky-400/10 group-hover:from-blue-500/20 group-hover:to-sky-400/20 transition-colors duration-300">
                <Icon :icon="channel.icon" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>

              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium">{{ channel.label }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400 truncate">{{ channel.value }}</p>
              </div>

              <span class="shrink-0 text-[10px] tracking-[2px] uppercase text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-700 px-2 py-1">
                {{ channel.note }}
              </span>
            </a>

            <!-- SOCIALS -->
            <div class="mt-4">
              <p class="text-sm text-gray-500 dark:text-gray-400">Follow along —</p>
              <div class="mt-3 flex gap-3">
                <a
                  v-for="social in socials"
                  :key="social.label"
                  :href="social.href"
                  target="_blank"
                  rel="noopener"
                  :aria-label="social.label"
                  class="border-all border-hover p-2.5 transition-all duration-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 hover:-translate-y-0.5"
                >
                  <Icon :icon="social.icon" class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <!-- FORM -->
          <div class="contact-form-panel reveal-right relative">
            <form
              class="border-all border-hover bg-white/45 dark:bg-gray-950/40 backdrop-blur-[2px] p-6 md:p-8 space-y-5"
              @submit="handleSubmit"
            >
              <div class="contact-field reveal space-y-1.5">
                <label for="contact-name" class="block text-sm font-medium">
                  Name <span class="text-red-500">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Your name"
                  class="contact-input w-full bg-transparent border-all px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-300"
                />
              </div>

              <div class="contact-field reveal space-y-1.5">
                <label for="contact-email" class="block text-sm font-medium">
                  Email <span class="text-red-500">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="you@company.com"
                  class="contact-input w-full bg-transparent border-all px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-300"
                />
              </div>

              <div class="contact-field reveal space-y-1.5">
                <label for="contact-message" class="block text-sm font-medium">
                  Message <span class="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  placeholder="Tell me about your project, timeline, or idea…"
                  class="contact-input w-full resize-none bg-transparent border-all px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-300"
                ></textarea>
              </div>

              <button
                type="submit"
                class="contact-field reveal relative w-full py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-medium inline-flex items-center justify-center gap-2 hover:from-blue-700 hover:to-sky-600 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(37,99,235,0.35)] group"
              >
                Send message
                <Icon icon="mdi:send" class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              <transition name="fade-slide">
                <p
                  v-if="submitted"
                  class="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"
                >
                  <Icon icon="mdi:check-circle" class="w-5 h-5" />
                  Thanks — your message is on its way. I'll reply within 24 hours.
                </p>
              </transition>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-input:hover {
  border-color: color-mix(in srgb, var(--primary-blue, #2563eb) 45%, transparent);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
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