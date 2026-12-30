import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FileText, X, ZoomIn, ZoomOut } from 'lucide-react'
import { EASE_PREMIUM } from '../animations/motionVariants'
import { PERSONAL_INFO } from '../data/personal'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Animated obsidian glass modal displaying Rahul Kumar's resume as a crisp,
 * high-resolution view-only image so it opens directly inside every browser
 * and mobile device (iOS Safari, Android Chrome, WebViews) without ever
 * triggering a PDF download.
 */
export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const shouldReduceMotion = useReducedMotion()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [minDelayDone, setMinDelayDone] = useState(false)
  const [revealStarted, setRevealStarted] = useState(false)
  const [zoom, setZoom] = useState(1)

  // Reset reveal state and zoom on close; time the reveal choreography on open
  useEffect(() => {
    if (!isOpen) {
      setImageLoaded(false)
      setMinDelayDone(false)
      setRevealStarted(false)
      setZoom(1)
      return
    }

    if (shouldReduceMotion) {
      setMinDelayDone(true)
      setRevealStarted(true)
      return
    }

    // Brief pause so the panel unfold lands before the document curtain lifts
    const minTimer = window.setTimeout(() => {
      setMinDelayDone(true)
    }, 320)

    // Safety fallback so the viewer never stays covered
    const fallbackTimer = window.setTimeout(() => {
      setRevealStarted(true)
    }, 1250)

    return () => {
      window.clearTimeout(minTimer)
      window.clearTimeout(fallbackTimer)
    }
  }, [isOpen, shouldReduceMotion])

  useEffect(() => {
    if (isOpen && imageLoaded && minDelayDone) {
      setRevealStarted(true)
    }
  }, [isOpen, imageLoaded, minDelayDone])

  // Lock page scroll and listen for Escape key while open
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.28, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex h-[100dvh] w-full items-center justify-center bg-black/84 px-[max(0.625rem,env(safe-area-inset-left))] pt-[max(0.625rem,env(safe-area-inset-top))] pr-[max(0.625rem,env(safe-area-inset-right))] pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:p-5 lg:p-6"
          style={{ perspective: 1400 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          data-lenis-prevent
        >
          {/* Ambient orange spotlight bloom behind the modal */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM }}
              className="pointer-events-none fixed h-[78dvh] w-[92vw] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,130,32,0.2)_0%,rgba(245,130,32,0.06)_42%,transparent_72%)] blur-2xl"
            />
          )}

          <motion.div
            key="resume-modal-panel"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.86, y: 56, rotateX: 11 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 32, rotateX: -7 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.16 : 0.52,
              ease: EASE_PREMIUM,
            }}
            style={{ transformOrigin: '50% 60%', transformStyle: 'preserve-3d' }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-bg-secondary shadow-[0_36px_100px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(245,130,32,0.12)] sm:rounded-3xl lg:h-[90dvh]"
          >
            {/* One-shot diagonal glass sheen sweep on open */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-130%', opacity: 0 }}
                animate={{ x: '260%', opacity: [0, 0.55, 0] }}
                transition={{
                  duration: 0.95,
                  delay: 0.2,
                  ease: EASE_PREMIUM,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 z-30 w-1/3 -skew-x-18 bg-linear-to-r from-transparent via-white/12 to-transparent"
              />
            )}

            {/* Animated top accent laser hairline */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.14,
                ease: EASE_PREMIUM,
              }}
              style={{ transformOrigin: '50% 50%' }}
              className="pointer-events-none h-0.5 w-full shrink-0 bg-linear-to-r from-transparent via-accent to-transparent"
            />

            {/* Header Bar with staggered reveal */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-bg-primary/90 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.55, rotate: -14 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.1 }
                      : { type: 'spring', stiffness: 380, damping: 22, delay: 0.14 }
                  }
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent shadow-[0_0_20px_-6px_rgba(245,130,32,0.5)] min-[380px]:flex sm:h-10 sm:w-10"
                >
                  <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.div>
                <div className="min-w-0">
                  <motion.h2
                    id="resume-modal-title"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.1 : 0.36,
                      delay: shouldReduceMotion ? 0 : 0.18,
                      ease: EASE_PREMIUM,
                    }}
                    className="truncate font-display text-[13px] font-bold text-white sm:text-base"
                  >
                    {PERSONAL_INFO.fullName}
                    <span className="hidden min-[400px]:inline"> — Resume</span>
                  </motion.h2>
                  <motion.p
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.1 : 0.34,
                      delay: shouldReduceMotion ? 0 : 0.24,
                      ease: EASE_PREMIUM,
                    }}
                    className="truncate font-mono text-[9px] tracking-wider text-text-secondary uppercase sm:text-[11px]"
                  >
                    Resume · View Only
                    <span className="hidden sm:inline"> · Press Esc to close</span>
                  </motion.p>
                </div>
              </div>

              {/* Zoom + Close Controls (no download action) */}
              <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out resume"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
                >
                  <ZoomOut className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  title="Reset zoom"
                  aria-label={`Zoom level ${Math.round(zoom * 100)} percent, click to reset`}
                  className="hidden min-w-[46px] rounded-full border border-white/10 bg-white/4 px-2 py-1 text-center font-mono text-[10px] text-white/80 transition-colors hover:border-accent/50 hover:text-white sm:inline-block"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in resume"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
                >
                  <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <motion.button
                  type="button"
                  onClick={onClose}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.1 : 0.34,
                    delay: shouldReduceMotion ? 0 : 0.22,
                    ease: EASE_PREMIUM,
                  }}
                  aria-label="Close resume viewer"
                  className="ml-0.5 inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/6 px-2.5 text-xs font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-bg-primary sm:h-9 sm:px-3.5"
                >
                  <X className="h-4 w-4" />
                  <span className="hidden sm:inline">Close</span>
                </motion.button>
              </div>
            </div>

            {/* Universal View-Only Resume Canvas (content-hugging on phones/tablets, full-height scrollable on desktop) */}
            <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden bg-[#0c0f15]">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: revealStarted ? 1 : 0.35 }}
                transition={{ duration: shouldReduceMotion ? 0.12 : 0.4, ease: EASE_PREMIUM }}
                className="min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-2.5 sm:p-5 lg:p-6"
                style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x pan-y pinch-zoom' }}
                onContextMenu={(e) => e.preventDefault()}
              >
                <div
                  className="mx-auto transition-[width] duration-200 ease-out"
                  style={{
                    width: zoom === 1 ? '100%' : `${Math.round(zoom * 100)}%`,
                    maxWidth: zoom === 1 ? '790px' : 'none',
                  }}
                >
                  <img
                    src={PERSONAL_INFO.resumeImage}
                    alt={`${PERSONAL_INFO.fullName} Resume`}
                    onLoad={() => setImageLoaded(true)}
                    draggable={false}
                    className="block h-auto w-full rounded-lg bg-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] select-none"
                  />
                </div>
              </motion.div>

              {/* Obsidian curtain + skeleton preview that wipes downward once ready */}
              {!shouldReduceMotion && (
                <>
                  <motion.div
                    aria-hidden="true"
                    initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    animate={
                      revealStarted
                        ? { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.96 }
                        : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                    }
                    transition={{ duration: 0.62, ease: EASE_PREMIUM }}
                    className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-bg-secondary"
                  >
                    {/* Minimal document skeleton lines */}
                    <div className="flex w-[62%] max-w-md flex-col gap-3.5 opacity-45">
                      <motion.div
                        animate={{ opacity: [0.4, 0.9, 0.4] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-5 w-2/3 rounded-full bg-white/18"
                      />
                      <motion.div
                        animate={{ opacity: [0.3, 0.75, 0.3] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.12,
                        }}
                        className="h-2.5 w-1/2 rounded-full bg-accent/35"
                      />
                      <div className="mt-3 space-y-2.5">
                        <div className="h-2 w-full rounded-full bg-white/12" />
                        <div className="h-2 w-11/12 rounded-full bg-white/10" />
                        <div className="h-2 w-4/5 rounded-full bg-white/10" />
                      </div>
                      <div className="mt-3 space-y-2.5">
                        <div className="h-2.5 w-1/3 rounded-full bg-white/16" />
                        <div className="h-2 w-full rounded-full bg-white/10" />
                        <div className="h-2 w-5/6 rounded-full bg-white/10" />
                      </div>
                    </div>

                    <p className="mt-7 font-mono text-[10px] tracking-[0.28em] text-text-secondary uppercase">
                      Opening Resume
                    </p>
                  </motion.div>

                  {/* Glowing orange scanner bar riding the leading reveal edge */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ top: '0%', opacity: 0 }}
                    animate={
                      revealStarted
                        ? { top: '100%', opacity: [0, 1, 1, 0] }
                        : { top: '0%', opacity: 0.85 }
                    }
                    transition={
                      revealStarted
                        ? { duration: 0.62, ease: EASE_PREMIUM }
                        : { duration: 0.25 }
                    }
                    className="pointer-events-none absolute right-0 left-0 z-20 h-[2px] bg-linear-to-r from-transparent via-accent to-transparent shadow-[0_0_18px_3px_rgba(245,130,32,0.75)]"
                  />
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
