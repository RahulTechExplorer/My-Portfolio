import { useCallback, useEffect, useRef, useState } from 'react'
import type Lenis from 'lenis'
import { initSmoothScroll, ScrollTrigger } from './animations/gsapConfig'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { BackToTop } from './components/BackToTop'
import { BackgroundEffects } from './components/BackgroundEffects'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Projects } from './components/Projects'
import { ResumeModal } from './components/ResumeModal'
import { Skills } from './components/Skills'

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const { lenis, destroy } = initSmoothScroll()
    lenisRef.current = lenis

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
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -20, duration: 1.05 })
    } else {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    // Re-measure ScrollTrigger positions once preloader clears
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
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTop onClick={handleBackToTop} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}
