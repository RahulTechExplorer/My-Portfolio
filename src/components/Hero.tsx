import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'
import { PERSONAL_INFO } from '../data/personal'
import { handleSpotlightMove } from '../utils/spotlight'

interface HeroProps {
  onNavigate?: (href: string) => void
  onOpenResume?: (sourceEl?: HTMLElement | null) => void
}

/**
 * Fully responsive pinned 360° scroll-scrub video hero:
 * - Mobile / Tablet / Desktop / Ultrawide safe framing using svh + aspect-4/3
 * - Unlocks muted inline video on iOS Safari, Android Chrome & in-app browsers
 *   via webkit-playsinline/x5-playsinline + silent play/pause priming on mount
 *   and first user gesture
 * - Seamlessly crossfades between the 4 real 360° portrait images whenever the
 *   device hasn't decoded video frames yet (e.g. Low Power Mode, Data Saver, slow 4G)
 *   so the 360° effect NEVER looks stuck as a static picture
 * - GSAP ScrollTrigger smoothly scrubs video.currentTime with rAF damping
 */
export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenResume }) => {
  const wrapperRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const ringOuterRef = useRef<SVGSVGElement>(null)
  const targetTimeRef = useRef(0)
  const durationRef = useRef(0)
  const unlockedRef = useRef(false)
  const seekingSinceRef = useRef<number | null>(null)
  const [activeChapter, setActiveChapter] = useState(0)
  const [videoCanScrub, setVideoCanScrub] = useState(false)

  const chapters = PERSONAL_INFO.heroChapters

  // Preload all 4 fallback angle portraits so angle switches are instantaneous
  useEffect(() => {
    chapters.forEach((c) => {
      const img = new Image()
      img.src = c.image
    })
  }, [chapters])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Required attributes for inline decoding on iOS Safari & Android in-app browsers
    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', 'true')
    video.setAttribute('x5-playsinline', 'true')

    const markScrubbable = () => {
      if (video.readyState >= 2 && durationRef.current > 0) {
        setVideoCanScrub(true)
      }
    }

    const tryUnlock = () => {
      if (unlockedRef.current || !video) return
      const playPromise = video.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            unlockedRef.current = true
            video.pause()
            if (durationRef.current > 0) {
              try {
                video.currentTime = Math.max(
                  0.04,
                  Math.min(durationRef.current - 0.04, targetTimeRef.current)
                )
              } catch {
                // Ignore seek errors while media finishes buffering
              }
            }
            markScrubbable()
          })
          .catch(() => {
            // Autoplay blocked (e.g. Low Power Mode) — retry on first user gesture
          })
      }
    }

    const onLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration
        try {
          video.currentTime = 0.04
        } catch {
          // Ignore seek errors before readyState allows
        }
        tryUnlock()
      }
    }

    const onCanPlay = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration
      }
      tryUnlock()
      markScrubbable()
    }

    const onSeeked = () => {
      seekingSinceRef.current = null
      markScrubbable()
    }

    const onError = () => {
      setVideoCanScrub(false)
    }

    const onUserGesture = () => {
      if (video.readyState === 0) {
        video.load()
      }
      tryUnlock()
    }

    if (video.readyState >= 1) {
      onLoadedMetadata()
    }
    if (video.readyState >= 2) {
      markScrubbable()
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('loadeddata', onCanPlay)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('error', onError)
    window.addEventListener('touchstart', onUserGesture, { passive: true, once: true })
    window.addEventListener('pointerdown', onUserGesture, { passive: true, once: true })

    let rafId = 0
    const tick = (now: number) => {
      if (video && durationRef.current > 0 && video.readyState >= 2) {
        const diff = targetTimeRef.current - video.currentTime

        // Safety watchdog: some mobile decoders leave video.seeking stuck true
        if (video.seeking) {
          if (seekingSinceRef.current === null) {
            seekingSinceRef.current = now
          } else if (now - seekingSinceRef.current > 260) {
            seekingSinceRef.current = null
          }
        } else {
          seekingSinceRef.current = null
        }

        const canSeekNow = !video.seeking || seekingSinceRef.current === null
        if (Math.abs(diff) > 0.016 && canSeekNow) {
          const next = video.currentTime + diff * 0.24
          try {
            video.currentTime = Math.max(
              0,
              Math.min(durationRef.current - 0.04, next)
            )
            if (video.seeking) {
              seekingSinceRef.current = now
            }
          } catch {
            // Ignore transient seek errors on constrained mobile decoders
          }
        }
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('loadeddata', onCanPlay)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('error', onError)
      window.removeEventListener('touchstart', onUserGesture)
      window.removeEventListener('pointerdown', onUserGesture)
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

                if (durationRef.current > 0) {
                  targetTimeRef.current = p * Math.max(0, durationRef.current - 0.04)
                }

                const idx = p < 0.24 ? 0 : p < 0.44 ? 1 : p < 0.65 ? 2 : 3
                setActiveChapter(idx)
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
      className="relative flex h-[100svh] min-h-[540px] w-full flex-col justify-between overflow-hidden bg-bg-primary"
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

      {/* Centered Enhanced HD 360° Video + Instant 4-Angle Fallback for All Devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden pt-16 pb-36 sm:pt-18 sm:pb-32 lg:items-end lg:pb-0"
      >
        <div
          className="relative flex aspect-4/3 w-full max-w-[340px] items-end justify-center overflow-hidden min-[420px]:max-w-[420px] sm:max-w-[540px] lg:h-[calc(100svh-64px)] lg:max-h-[900px] lg:w-auto lg:max-w-full"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)',
          }}
        >
          {/* Fallback 4-angle portrait crossfade (keeps 360° effect alive on Low Power Mode / slow networks) */}
          <div
            className={`absolute inset-0 flex items-end justify-center transition-opacity duration-500 ${
              videoCanScrub ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, #000 8%, #000 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, #000 8%, #000 88%, transparent 100%)',
            }}
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={chapter.image}
                src={chapter.image}
                alt=""
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            </AnimatePresence>
          </div>

          {/* Primary HD 360° Scroll-Scrub Video */}
          <video
            ref={videoRef}
            src="/videos/rahul-360.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            className={`relative z-10 h-full w-full object-contain object-bottom transition-opacity duration-500 ${
              videoCanScrub ? 'opacity-100' : 'opacity-0'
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
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-32 bg-linear-to-t from-bg-primary via-bg-primary/80 to-transparent lg:h-28" />
        {/* Soft left & right vignettes */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[10%] bg-linear-to-r from-bg-primary to-transparent sm:w-[14%] lg:w-[30%] lg:via-bg-primary/70" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[10%] bg-linear-to-l from-bg-primary to-transparent sm:w-[14%] lg:w-[30%] lg:via-bg-primary/70" />
      </div>

      {/* Subtle rotating 360° orbital ring */}
      <svg
        ref={ringOuterRef}
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="pointer-events-none absolute top-[43%] left-1/2 z-20 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 opacity-30 will-change-transform min-[400px]:h-[310px] min-[400px]:w-[310px] sm:h-[460px] sm:w-[460px] lg:top-[52%] lg:h-[680px] lg:w-[680px] lg:opacity-35"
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
      <div className="relative z-30 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-4 pt-18 pb-18 sm:px-8 sm:pt-20 sm:pb-20 lg:flex-row lg:items-center lg:px-12">
        <div className="grid w-full flex-1 grid-cols-1 content-between gap-3 sm:gap-4 lg:flex-none lg:grid-cols-12 lg:items-center lg:gap-6">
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
                  HI, I&apos;M <span className="text-accent">RAHUL KUMAR</span>
                </p>
                <h1 className="font-condensed text-[clamp(2.15rem,9vw,6.1rem)] leading-[0.88] font-extrabold tracking-[-0.015em] text-white uppercase drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)]">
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
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
                  {chapter.sideLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
                  {chapter.sideDescription}
                </p>

                <div className="mt-4 flex flex-wrap justify-end gap-1.5">
                  {chapter.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 bg-bg-primary/80 px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-white/95 backdrop-blur-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile & Tablet Skill Set Strip (visible below lg!) */}
          <div className="pb-1 sm:pb-2 lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mobile-${chapter.index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 bg-bg-primary/78 p-3 backdrop-blur-md sm:p-4"
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-accent uppercase sm:text-[11px]">
                  {chapter.sideLabel}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/85 sm:text-sm">
                  {chapter.sideDescription}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {chapter.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 bg-white/6 px-2.5 py-0.5 font-mono text-[9px] text-white/95 sm:text-[10px]"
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

      {/* Bottom Edge Bar: CTAs */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-6">
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-end gap-3 px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={() => handleScroll('#projects')}
              className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_24px_-8px_rgba(245,130,32,0.45)]"
            >
              <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-white sm:px-6 sm:py-2.5 sm:text-xs">
                <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                  Work<span className="hidden sm:inline"> · View All</span>
                </span>
              </span>
            </button>

            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={(e) => onOpenResume?.(e.currentTarget)}
              className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_26px_-8px_rgba(245,130,32,0.55)]"
            >
              <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-4 py-2 text-[11px] font-bold tracking-wide text-white sm:px-6 sm:py-2.5 sm:text-xs">
                <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#f58220] transition-transform duration-250 group-hover:scale-125 group-hover:shadow-[0_0_12px_2px_rgba(255,156,66,0.9)]" />
                <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                  Resume
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
