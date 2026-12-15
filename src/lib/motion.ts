import type { Variants } from 'framer-motion'

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

export const MOTION_VIEWPORT = {
  once: false,
  amount: 0.12,
} as const

export const spawnContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
}

export const spawnItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.98,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: MOTION_EASE,
    },
  },
}

export function spawnHeadingProps(delay = 0) {
  return {
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: MOTION_VIEWPORT,
    transition: { duration: 0.65, delay, ease: MOTION_EASE },
  }
}

export function spawnCardProps(index = 0, baseDelay = 0.05) {
  return {
    initial: { opacity: 0, y: 30, scale: 0.97, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
    viewport: MOTION_VIEWPORT,
    transition: {
      duration: 0.65,
      delay: baseDelay + Math.min(index, 6) * 0.08,
      ease: MOTION_EASE,
    },
  }
}
