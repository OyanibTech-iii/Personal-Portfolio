import { useRef, type ReactNode } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  })

  if (prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-neutral-900 dark:bg-white pointer-events-none"
      style={{ scaleX }}
    />
  )
}

interface SectionRevealProps {
  children: ReactNode
  className?: string
}

export function SectionReveal({ children, className }: SectionRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.45,
  })

  const y = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [44, 0, 0, -44])
  const scale = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.98, 1, 1, 0.98])
  const opacity = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.25, 1, 1, 0.25])

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={containerRef}
      className={className}
      style={{
        y,
        scale,
        opacity,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
