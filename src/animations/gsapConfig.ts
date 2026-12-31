import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
// Prevent mobile browser URL-bar show/hide from violently re-measuring pinned sections
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Initializes Lenis smooth scrolling synchronized cleanly with GSAP's ticker
 * and ScrollTrigger updates. Returns a cleanup function.
 */
export function initSmoothScroll(): { lenis: Lenis | null; destroy: () => void } {
  if (prefersReducedMotion()) {
    return {
      lenis: null,
      destroy: () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      },
    }
  }

  const lenis = new Lenis({
    autoRaf: false,
    autoResize: true,
    lerp: 0.1,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.15,
    touchMultiplier: 1.5,
    syncTouch: true,
    syncTouchLerp: 0.12,
  })

  const onScroll = () => {
    ScrollTrigger.update()
  }

  lenis.on('scroll', onScroll)

  const tick = (time: number) => {
    lenis.raf(time * 1000)
  }

  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return {
    lenis,
    destroy: () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tick)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    },
  }
}
