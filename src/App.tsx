import { useCallback, useEffect, useRef, useState } from 'react'
import type Lenis from 'lenis'
import { initSmoothScroll, prefersReducedMotion, ScrollTrigger } from './animations/gsapConfig'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { BackToTop } from './components/BackToTop'
import { BackgroundEffects } from './components/BackgroundEffects'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LiquidScrollBar } from './components/LiquidScrollBar'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Projects } from './components/Projects'
import { ResumeModal, type ResumeOriginPoint } from './components/ResumeModal'
import { Skills } from './components/Skills'

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const preloaderDoneRef = useRef(prefersReducedMotion())
  const [resumeOpen, setResumeOpen] = useState(false)
  const [resumeOrigin, setResumeOrigin] = useState<ResumeOriginPoint | null>(null)

  const handleOpenResume = useCallback((sourceEl?: HTMLElement | null) => {
    if (sourceEl) {
      const rect = sourceEl.getBoundingClientRect()
      setResumeOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      })
    } else {
      setResumeOrigin(null)
    }
    setResumeOpen(true)
  }, [])

  useEffect(() => {
    const { lenis, destroy } = initSmoothScroll()
    lenisRef.current = lenis

    // Keep Lenis paused while the preloader is active so scrolling is completely blocked
    if (!preloaderDoneRef.current) {
      lenis?.stop()
    }

    const onResize = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((href: string) => {
    const maxScroll = Math.max(
      0,
      Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) -
        window.innerHeight
    )

    if (lenisRef.current) {
      const target =
        href === '#home' ? 0 : href === '#contact' ? maxScroll : href
      lenisRef.current.scrollTo(target, {
        offset: typeof target === 'string' ? -72 : 0,
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        lock: false,
      })
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (href === '#contact') {
      window.scrollTo({ top: maxScroll, behavior: 'smooth' })
    } else {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleBackToTop = useCallback(() => {
    const startY = window.scrollY
    const duration = Math.min(2.8, Math.max(1.85, startY / 2600))
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
    } else {
      const startTime = performance.now()
      const ms = duration * 1000
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / ms)
        const eased = 1 - Math.pow(1 - t, 4)
        window.scrollTo(0, startY * (1 - eased))
        if (t < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }
  }, [])

  const handleSeekScroll = useCallback((progress: number) => {
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    )
    const target = progress * maxScroll
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { immediate: true })
    } else {
      window.scrollTo({ top: target, behavior: 'auto' })
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    preloaderDoneRef.current = true
    lenisRef.current?.start()
    // Re-measure ScrollTrigger positions once preloader clears and scroll unlocks
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [])

  return (
    <div className="relative min-h-screen bg-bg-primary text-white">
      <Preloader onComplete={handlePreloaderComplete} />
      <BackgroundEffects />

      {/* Accessible skip link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#101827]"
      >
        Skip to content
      </a>

      <Navbar
        onNavigate={handleNavigate}
        onOpenResume={handleOpenResume}
      />

      <main>
        <Hero
          onNavigate={handleNavigate}
          onOpenResume={handleOpenResume}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <LiquidScrollBar onSeekProgress={handleSeekScroll} />
      <BackToTop onClick={handleBackToTop} />
      <ResumeModal
        isOpen={resumeOpen}
        origin={resumeOrigin}
        onClose={() => setResumeOpen(false)}
      />
      <CustomCursor />
    </div>
  )
}
