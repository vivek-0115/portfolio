import { DURATIONS, EASINGS } from './easings'

// Hardware-accelerated transform strings only (never bare x/y/scale shorthands or scale(0)).
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(18px)' },
  whileInView: { opacity: 1, transform: 'translateY(0px)' },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})

export const scaleReveal = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(12px) scale(0.96)' },
  whileInView: { opacity: 1, transform: 'translateY(0px) scale(1)' },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})

export const heroReveal = (delay = 0) => ({
  initial: { opacity: 0, transform: 'translateY(14px)' },
  animate: { opacity: 1, transform: 'translateY(0px)' },
  transition: { duration: DURATIONS.slow, delay, ease: EASINGS.out },
})
