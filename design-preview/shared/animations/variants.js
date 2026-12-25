import { DURATIONS, EASINGS } from './easings.js'

// Uses full GPU-accelerated transform strings (never scale(0) or bare x/y shorthands).
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(20px)' },
  whileInView: { opacity: 1, transform: 'translateY(0px)' },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})

export const scaleReveal = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(14px) scale(0.96)' },
  whileInView: { opacity: 1, transform: 'translateY(0px) scale(1)' },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})

export const heroReveal = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(16px)' },
  animate: { opacity: 1, transform: 'translateY(0px)' },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})
