import Lenis from 'lenis'

let lenisInstance: Lenis | null = null
let pauseCount = 0

const smoothEase = (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    return () => {}
  }

  const lenis = new Lenis({
    duration: 1.15,
    lerp: 0.085,
    easing: smoothEase,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    autoRaf: false,
  })

  lenisInstance = lenis
  if (pauseCount > 0) {
    lenis.stop()
  }

  let rafId = 0
  const raf = (time: number): void => {
    lenis.raf(time)
    rafId = window.requestAnimationFrame(raf)
  }
  rafId = window.requestAnimationFrame(raf)

  return () => {
    window.cancelAnimationFrame(rafId)
    lenis.destroy()
    if (lenisInstance === lenis) {
      lenisInstance = null
    }
  }
}

export function setSmoothScrollPaused(paused: boolean): void {
  if (paused) {
    pauseCount += 1
    lenisInstance?.stop()
  } else {
    pauseCount = Math.max(0, pauseCount - 1)
    if (pauseCount === 0) {
      lenisInstance?.start()
    }
  }
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number }
): void {
  const offset = options?.offset ?? -80
  const duration = options?.duration ?? 1.1

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: typeof target === 'number' ? 0 : offset,
      duration,
      easing: smoothEase,
    })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }

  const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
