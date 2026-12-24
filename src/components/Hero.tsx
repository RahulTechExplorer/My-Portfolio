import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'
import { PERSONAL_INFO } from '../data/personal'

interface HeroProps {
  onNavigate?: (href: string) => void
}

/** Normalized seek targets matching each exact angle inside the 10s 360° video */
const CHAPTER_SEEK_PROGRESS = [0.02, 0.27, 0.49, 0.74] as const

/**
 * Fully responsive pinned 360° scroll-scrub video hero:
 * - Mobile / Tablet / Desktop / Ultrawide safe framing using svh + aspect-[4/3]
 * - Full head, hair & forehead always visible below the navbar on every viewport
 * - Shows active skill-set label & pills on mobile/tablet as well as desktop
 * - GSAP ScrollTrigger smoothly scrubs video.currentTime with rAF damping
 */
export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const wrapperRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const ringOuterRef = useRef<SVGSVGElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const targetTimeRef = useRef(0)
  const durationRef = useRef(0)
  const isManualJumpRef = useRef(false)
  const [activeChapter, setActiveChapter] = useState(0)
  const [videoReady, setVideoReady] = useState(false)

  const chapters = PERSONAL_INFO.heroChapters
  const totalChapters = chapters.length

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onLoaded = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration
        try {
          video.currentTime = 0.04
        } catch {
          // Ignore seek errors before readyState allows
        }
        setVideoReady(true)
      }
    }

    if (video.readyState >= 1) {
      onLoaded()
    } else {
      video.addEventListener('loadedmetadata', onLoaded)
    }

    let rafId = 0
    const tick = () => {
      if (video && durationRef.current > 0) {
        const diff = targetTimeRef.current - video.currentTime
        if (Math.abs(diff) > 0.014 && !video.seeking) {
          const next = video.currentTime + diff * 0.24
          video.currentTime = Math.max(0, Math.min(durationRef.current - 0.04, next))
        } else if (isManualJumpRef.current && Math.abs(diff) <= 0.014) {
          isManualJumpRef.current = false
        }
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      video.removeEventListener('loadedmetadata', onLoaded)
      cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop)
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: 'top top',
              // Shorter scrub distance on phones/tablets feels much snappier on touch
              end: isDesktop ? '+=240%' : '+=155%',
              pin: true,
              scrub: isDesktop ? 0.38 : 0.3,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress

                if (!isManualJumpRef.current && durationRef.current > 0) {
                  targetTimeRef.current = p * Math.max(0, durationRef.current - 0.04)
                }

                const idx = p < 0.24 ? 0 : p < 0.44 ? 1 : p < 0.65 ? 2 : 3
                setActiveChapter(idx)

                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`
                }
              },
            },
          })

          if (ringOuterRef.current) {
            tl.to(ringOuterRef.current, { rotation: 360, ease: 'none' }, 0)
          }
        }
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  const chapter = chapters[activeChapter]

  const handleJumpChapter = (idx: number) => {
    setActiveChapter(idx)
    const p = CHAPTER_SEEK_PROGRESS[idx] ?? 0
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`
    }
    if (durationRef.current > 0) {
      isManualJumpRef.current = true
      targetTimeRef.current = p * Math.max(0, durationRef.current - 0.04)
    }
  }

  const handleScroll = (href: string) => {
    if (onNavigate) {
      onNavigate(href)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      ref={wrapperRef}
      className="relative flex h-[100svh] min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#050608]"
    >
      {/* Subtle overhead ambient glow kept high behind head */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 50% 34%, rgba(255, 255, 255, 0.11) 0%, rgba(245, 130, 32, 0.05) 45%, rgba(5, 6, 8, 1) 82%), #050608',
        }}
      />

      {/* Centered Enhanced HD 360° Video — responsive on phones, tablets & desktops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden pt-16 pb-28 sm:pt-18 sm:pb-24 lg:items-end lg:pb-0"
      >
        <div
          className="relative flex aspect-[4/3] w-full max-w-[540px] items-end justify-center overflow-hidden sm:max-w-[680px] lg:h-[calc(100svh-64px)] lg:max-h-[900px] lg:w-auto lg:max-w-full"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
          }}
        >
          <video
            ref={videoRef}
            src="/videos/rahul-360.mp4"
            poster={PERSONAL_INFO.profileImage}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            className={`h-full w-full object-contain object-bottom transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-95'
            }`}
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, #000 8%, #000 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, #000 8%, #000 88%, transparent 100%)',
            }}
          />
        </div>

        {/* Clean dark bottom vignette blending blazer seamlessly into #050608 */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-32 bg-gradient-to-t from-[#050608] via-[#050608]/80 to-transparent lg:h-28" />
        {/* Soft left & right vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[14%] bg-gradient-to-r from-[#050608] to-transparent lg:w-[30%] lg:via-[#050608]/70" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[14%] bg-gradient-to-l from-[#050608] to-transparent lg:w-[30%] lg:via-[#050608]/70" />
      </div>

      {/* Subtle rotating 360° orbital ring */}
      <svg
        ref={ringOuterRef}
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-1/2 z-20 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 opacity-30 will-change-transform sm:h-[460px] sm:w-[460px] lg:top-[52%] lg:h-[680px] lg:w-[680px] lg:opacity-35"
      >
        <defs>
          <linearGradient id="heroVideoRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F58220" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="300"
          cy="300"
          r="272"
          fill="none"
          stroke="url(#heroVideoRing)"
          strokeWidth="1.5"
          strokeDasharray="390 1320"
          strokeLinecap="round"
        />
      </svg>

      {/* Foreground Typography Grid */}
      <div className="relative z-30 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-4 pt-20 pb-20 sm:px-8 lg:flex-row lg:items-center lg:px-12 lg:pb-20">
        <div className="grid w-full flex-1 grid-cols-1 content-between gap-4 lg:flex-none lg:grid-cols-12 lg:items-center lg:gap-6">
          {/* LEFT: Monumental Chapter Title */}
          <div className="pt-1 lg:col-span-5 lg:pt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${chapter.index}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.22em] text-[#cbd5e1] uppercase sm:mb-2 sm:text-xs sm:tracking-[0.26em]">
                  HI, I&apos;M <span className="text-[#F58220]">RAHUL KUMAR</span>
                </p>
                <h1 className="font-condensed text-[clamp(2.35rem,9vw,6.1rem)] leading-[0.88] font-extrabold tracking-[-0.015em] text-white uppercase drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)]">
                  <span className="block">{chapter.line1}</span>
                  <span className="block text-white/95">{chapter.line2}</span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center breathing room for 360° video on desktop */}
          <div className="hidden lg:col-span-3 lg:block" />

          {/* RIGHT: Desktop Skill Set Readout */}
          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-${chapter.index}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xs text-right"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F58220] uppercase">
                  {chapter.sideLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
                  {chapter.sideDescription}
                </p>

                <div className="mt-4 flex flex-wrap justify-end gap-1.5">
                  {chapter.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 bg-[#050608]/80 px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-white/95 backdrop-blur-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile & Tablet Skill Set Strip (visible below lg!) */}
          <div className="pb-2 lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mobile-${chapter.index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 bg-[#050608]/75 p-3.5 backdrop-blur-md sm:p-4"
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#F58220] uppercase sm:text-[11px]">
                  {chapter.sideLabel}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                  {chapter.sideDescription}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {chapter.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-white/95"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Edge Bar: 01/04 Progress Timeline + Angle Jump Dots + CTAs */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 pb-4 sm:pb-6">
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-[11px] font-semibold tracking-widest text-white sm:text-xs">
              {chapter.index}
            </span>
            <div className="relative h-[2px] w-12 overflow-hidden rounded-full bg-white/20 sm:w-28 lg:w-32">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#F58220]"
                style={{ transform: 'scaleX(0.08)' }}
              />
            </div>
            <span className="font-mono text-[11px] tracking-widest text-white/45 sm:text-xs">
              0{totalChapters}
            </span>

            <div className="ml-1 flex items-center gap-1 sm:ml-2 sm:gap-1.5">
              {chapters.map((c, idx) => (
                <button
                  key={c.index}
                  type="button"
                  onClick={() => handleJumpChapter(idx)}
                  aria-label={`Jump to chapter ${c.index}: ${c.line1} ${c.line2}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeChapter
                      ? 'w-4 bg-[#F58220] sm:w-5'
                      : 'w-1.5 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleScroll('#projects')}
              className="rounded-full border border-white/25 bg-[#050608]/80 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md transition-all hover:border-[#F58220] hover:text-[#F58220] sm:px-6 sm:py-2.5 sm:text-xs"
            >
              Work
              <span className="hidden sm:inline"> · View All</span>
            </button>
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              className="rounded-full bg-white px-4 py-2 text-[11px] font-bold tracking-wide text-[#050608] transition-all hover:bg-[#F58220] hover:text-[#050608] sm:px-6 sm:py-2.5 sm:text-xs"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
