import type { Variants } from 'framer-motion'

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: custom * 0.08,
      ease: EASE_PREMIUM,
    },
  }),
}

export const staggerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.06,
    },
  },
}

export const cardRevealVariant: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: EASE_PREMIUM,
    },
  },
}

export const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: EASE_PREMIUM,
    },
  },
}
