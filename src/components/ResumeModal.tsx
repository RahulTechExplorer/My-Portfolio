import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  FileText,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { EASE_PREMIUM } from '../animations/motionVariants'
import { PERSONAL_INFO } from '../data/personal'
import { handleSpotlightMove } from '../utils/spotlight'

export interface ResumeOriginPoint {
  x: number
  y: number
}

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
  origin?: ResumeOriginPoint | null
}

type ModalPhase = 'closed' | 'opening' | 'open' | 'closing'

const A4_RATIO = 210 / 297
const ZOOM_STEPS = [1, 1.5, 2, 2.5] as const

const OPEN_DURATION_MS = 1180
const CLOSE_DURATION_MS = 1040
const REDUCED_DURATION_MS = 200

/**
 * 3D Tri-Fold Booklet Resume Viewer:
 * - Launches as a matte-obsidian folded "01 / PROFILE" booklet from the clicked
 *   Resume button, surrounded by a receding orange perspective grid, orbital
 *   telemetry rings, and subtle HUD labels.
 * - Unfolds in true 3D CSS (left & right wings swinging flat with golden crease
 *   hairlines and a horizontal scan beam), then reveals a frosted obsidian glass
 *   view-only viewer with a clean top toolbar (Zoom Out, 100%, Zoom In, Close)
 *   and full-width scrollable resume canvas (no download or external PDF actions).
 * - On close, reverses the entire choreography and folds straight back into the
 *   Resume button.
 * - Fully responsive across mobile, tablet, laptop, desktop, and ultrawide.
 */
export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  origin,
}) => {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<ModalPhase>('closed')
  const [zoomIndex, setZoomIndex] = useState(0) // 100%
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }))
  const timersRef = useRef<number[]>([])
  const wasOpenRef = useRef(false)

  const zoom = ZOOM_STEPS[zoomIndex]

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  // Preload the crisp resume image on mount so the first unfold is instantaneous
  useEffect(() => {
    const img = new Image()
    img.src = PERSONAL_INFO.resumeImage
  }, [])

  // Track viewport size for responsive 3D booklet dimensions
  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Drive phase state machine from `isOpen`
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true
      clearTimers()
      setZoomIndex(0)

      if (shouldReduceMotion) {
        setPhase('open')
        return
      }

      setPhase('opening')
      const openTimer = window.setTimeout(() => {
        setPhase('open')
      }, OPEN_DURATION_MS)
      timersRef.current.push(openTimer)
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false
      clearTimers()

      if (shouldReduceMotion) {
        setPhase('closed')
        return
      }

      setPhase('closing')
      const closeTimer = window.setTimeout(() => {
        setPhase('closed')
      }, CLOSE_DURATION_MS)
      timersRef.current.push(closeTimer)
    }
  }, [isOpen, shouldReduceMotion, clearTimers])

  useEffect(() => clearTimers, [clearTimers])

  const requestClose = useCallback(() => {
    if (phase === 'closing' || phase === 'closed') return
    clearTimers()
    if (shouldReduceMotion) {
      wasOpenRef.current = false
      setPhase('closed')
      onClose()
      return
    }
    wasOpenRef.current = false
    setPhase('closing')
    const id = window.setTimeout(() => {
      setPhase('closed')
      onClose()
    }, CLOSE_DURATION_MS)
    timersRef.current.push(id)
  }, [phase, shouldReduceMotion, clearTimers, onClose])

  // Lock page scroll & handle Escape while modal is mounted
  useEffect(() => {
    if (phase === 'closed') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        requestClose()
      } else if ((e.key === '+' || e.key === '=') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
      } else if (e.key === '-' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setZoomIndex((i) => Math.max(0, i - 1))
      } else if (e.key === '0' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setZoomIndex(0)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [phase, requestClose])

  // Compute responsive 3D booklet dimensions (exact A4 ratio)
  const isCompact = viewport.w < 640
  const maxBookletH = Math.min(viewport.h * (isCompact ? 0.62 : 0.72), 680)
  const maxBookletW = Math.min(viewport.w * (isCompact ? 0.84 : 0.68), maxBookletH * A4_RATIO)
  const docW = Math.max(210, Math.round(maxBookletW))
  const docH = Math.round(docW / A4_RATIO)
  const panelW = docW / 3
  const overlap = 0.75

  // Calculate vector offset from viewport center to the clicked Resume button
  const originDelta = useMemo(() => {
    const fallbackX = viewport.w * 0.5
    const fallbackY = viewport.h * 0.9
    const ox = origin?.x ?? fallbackX
    const oy = origin?.y ?? fallbackY
    return {
      x: Math.round(ox - viewport.w * 0.5),
      y: Math.round(oy - viewport.h * 0.5),
    }
  }, [origin, viewport.w, viewport.h])

  if (phase === 'closed') return null

  const isStageActive = phase === 'opening' || phase === 'closing'
  const isViewerVisible = phase === 'open' || (phase === 'opening' && shouldReduceMotion)

  // Keyframes for the 3D booklet container
  const bookletTransition =
    phase === 'opening'
      ? {
          duration: 1.0,
          ease: EASE_PREMIUM,
          times: [0, 0.44, 0.84, 1],
        }
      : {
          duration: 0.96,
          ease: [0.36, 0, 0.66, -0.02] as const,
          times: [0, 0.24, 0.62, 1],
        }

  const wingTransition =
    phase === 'opening'
      ? {
          duration: 0.94,
          ease: EASE_PREMIUM,
          times: [0, 0.34, 0.78, 1],
        }
      : {
          duration: 0.88,
          ease: [0.42, 0, 0.58, 1] as const,
          times: [0, 0.16, 0.62, 1],
        }

  const ringSize = Math.round(Math.min(viewport.w * 0.92, Math.max(docW, docH) * 1.18, 660))

  return (
    <div
      className="fixed inset-0 z-[100] flex h-[100dvh] w-full items-center justify-center overflow-hidden px-[max(0.5rem,env(safe-area-inset-left))] pt-[max(0.5rem,env(safe-area-inset-top))] pr-[max(0.5rem,env(safe-area-inset-right))] pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-5 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      onClick={requestClose}
    >
      {/* Blurred Obsidian Backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{
          opacity: phase === 'closing' ? 0 : 1,
        }}
        transition={{
          duration: shouldReduceMotion
            ? REDUCED_DURATION_MS / 1000
            : phase === 'closing'
              ? 0.42
              : 0.34,
          delay: phase === 'closing' && !shouldReduceMotion ? 0.56 : 0,
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute inset-0 bg-[#050608]/86 backdrop-blur-lg"
      />

      {/* Ambient orange horizon glow */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{
            opacity: phase === 'closing' ? [0.65, 0.85, 0] : phase === 'opening' ? [0, 0.95, 0.35] : 0.25,
            scale: phase === 'opening' ? [0.75, 1.05, 1] : 1,
          }}
          transition={{
            duration: phase === 'opening' ? 1.15 : phase === 'closing' ? 0.96 : 0.5,
            ease: EASE_PREMIUM,
          }}
          className="pointer-events-none absolute h-[74dvh] w-[90vw] max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,130,32,0.18)_0%,rgba(245,130,32,0.06)_44%,transparent_72%)] blur-3xl"
        />
      )}

      {/* Perspective Wireframe Floor Grid (matches video stage) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{
            opacity:
              phase === 'opening'
                ? [0, 0.92, 0.85, 0]
                : phase === 'closing'
                  ? [0, 0.88, 0.85, 0]
                  : 0,
          }}
          transition={{
            duration: phase === 'opening' ? 1.16 : 1.0,
            times: [0, 0.22, 0.76, 1],
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute right-[-28%] bottom-0 left-[-28%] h-[36dvh] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)',
          }}
        >
          <div
            className="h-full w-full"
            style={{
              transform: 'perspective(540px) rotateX(68deg)',
              transformOrigin: '50% 100%',
              backgroundImage:
                'linear-gradient(to right, rgba(245,130,32,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,130,32,0.2) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </motion.div>
      )}

      {/* Orbital Telemetry Rings & HUD Callouts (during open/close transitions) */}
      {!shouldReduceMotion && isStageActive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{
            opacity:
              phase === 'opening' ? [0, 1, 0.9, 0] : [0, 0.9, 1, 0],
          }}
          transition={{
            duration: phase === 'opening' ? 1.12 : 0.96,
            times: [0, 0.22, 0.74, 1],
            ease: 'easeInOut',
          }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{ width: ringSize, height: ringSize }}
          >
            {/* Ring 1 */}
            <motion.svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full"
              animate={{
                rotate: phase === 'opening' ? [0, 48] : [48, -12],
              }}
              transition={{ duration: 1.15, ease: 'easeInOut' }}
            >
              <ellipse
                cx="200"
                cy="200"
                rx="178"
                ry="88"
                fill="none"
                stroke="rgba(245,155,70,0.34)"
                strokeWidth="0.9"
                transform="rotate(-24 200 200)"
              />
              <circle cx="355" cy="146" r="2.8" fill="#ffb169" />
              <circle cx="66" cy="242" r="2" fill="#f58220" />
            </motion.svg>

            {/* Ring 2 */}
            <motion.svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full"
              animate={{
                rotate: phase === 'opening' ? [12, -40] : [-40, 22],
              }}
              transition={{ duration: 1.15, ease: 'easeInOut' }}
            >
              <ellipse
                cx="200"
                cy="200"
                rx="168"
                ry="76"
                fill="none"
                stroke="rgba(245,130,32,0.28)"
                strokeWidth="0.8"
                strokeDasharray="6 6"
                transform="rotate(32 200 200)"
              />
              <circle cx="118" cy="108" r="2.4" fill="#ffd2a6" />
              <circle cx="298" cy="284" r="2.2" fill="#f58220" />
            </motion.svg>

            {/* Ring 3 */}
            <motion.svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full"
              animate={{
                rotate: phase === 'opening' ? [-8, 32] : [32, -16],
              }}
              transition={{ duration: 1.15, ease: 'easeInOut' }}
            >
              <ellipse
                cx="200"
                cy="200"
                rx="145"
                ry="126"
                fill="none"
                stroke="rgba(217,154,84,0.18)"
                strokeWidth="0.7"
                transform="rotate(14 200 200)"
              />
              <circle cx="200" cy="74" r="2" fill="#f58220" />
            </motion.svg>

            {/* Side HUD Labels (desktop/tablet) / Top & Bottom HUD Labels (mobile) */}
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.26em] whitespace-nowrap text-accent/85 uppercase sm:top-1/2 sm:right-[calc(50%+min(36vw,295px))] sm:left-auto sm:translate-x-0 sm:-translate-y-1/2 sm:text-[10px]">
              PROFILE // 01
            </span>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.26em] whitespace-nowrap text-accent/85 uppercase sm:top-1/2 sm:bottom-auto sm:left-[calc(50%+min(36vw,295px))] sm:translate-x-0 sm:-translate-y-1/2 sm:text-[10px]">
              VIEW ONLY // 01
            </span>
          </div>
        </motion.div>
      )}

      {/* 3D Tri-Fold Booklet Stage (visible during opening & closing choreography) */}
      {!shouldReduceMotion && isStageActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
          style={{ perspective: 1650 }}
        >
          <motion.div
            key={`booklet-${phase}`}
            initial={
              phase === 'opening'
                ? {
                    x: originDelta.x,
                    y: originDelta.y,
                    scale: 0.16,
                    rotateZ: -38,
                    rotateY: -12,
                    rotateX: 16,
                    opacity: 0.45,
                  }
                : {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotateZ: 0,
                    rotateY: 0,
                    rotateX: 0,
                    opacity: 1,
                  }
            }
            animate={
              phase === 'opening'
                ? {
                    x: [originDelta.x, originDelta.x * 0.16, 0, 0],
                    y: [originDelta.y, originDelta.y * 0.16, 0, 0],
                    scale: [0.16, 0.86, 1.0, 1.0],
                    rotateZ: [-38, -32, -3, 0],
                    rotateY: [-12, -14, -4, 0],
                    rotateX: [16, 10, 2, 0],
                    opacity: [0.45, 1, 1, 1],
                  }
                : {
                    x: [0, 0, originDelta.x * 0.18, originDelta.x],
                    y: [0, 0, originDelta.y * 0.18, originDelta.y],
                    scale: [1.0, 0.94, 0.82, 0.15],
                    rotateZ: [0, -6, -34, -40],
                    rotateY: [0, -4, -14, -12],
                    rotateX: [0, 4, 12, 16],
                    opacity: [1, 1, 0.95, 0],
                  }
            }
            transition={bookletTransition}
            style={{
              width: docW,
              height: docH,
              transformStyle: 'preserve-3d',
              position: 'relative',
            }}
          >
            {/* Subtle glowing floor shadow beneath the booklet */}
            <div
              className="absolute inset-0 rounded-[4px] bg-black/55 blur-xl"
              style={{ transform: 'translateZ(-24px) scale(0.95)' }}
            />

            {/* CENTER PANEL (middle third of resume) */}
            <div
              className="overflow-hidden bg-white shadow-[0_24px_70px_-18px_rgba(0,0,0,0.75)]"
              style={{
                position: 'absolute',
                top: 0,
                left: panelW - overlap * 0.5,
                width: panelW + overlap,
                height: docH,
                transform: 'translateZ(0px)',
              }}
            >
              <img
                src={PERSONAL_INFO.resumeImage}
                alt=""
                draggable={false}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: -(panelW - overlap * 0.5),
                  width: docW,
                  height: docH,
                  maxWidth: 'none',
                  userSelect: 'none',
                }}
              />
              {/* Subtle vertical crease tint along left/right edges */}
              <motion.div
                className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-linear-to-r from-black/14 to-transparent"
                animate={{
                  opacity: phase === 'opening' ? [0.75, 0.65, 0.18, 0] : [0, 0.35, 0.75, 0.75],
                }}
                transition={wingTransition}
              />
              <motion.div
                className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-linear-to-l from-black/14 to-transparent"
                animate={{
                  opacity: phase === 'opening' ? [0.75, 0.65, 0.18, 0] : [0, 0.35, 0.75, 0.75],
                }}
                transition={wingTransition}
              />
            </div>

            {/* RIGHT WING (hinged at left edge, folds forward toward viewer under Left Wing) */}
            <motion.div
              key={`right-wing-${phase}`}
              initial={{ rotateY: phase === 'opening' ? -174 : 0 }}
              animate={{
                rotateY:
                  phase === 'opening'
                    ? [-174, -158, -16, 0]
                    : [0, -18, -158, -174],
              }}
              transition={wingTransition}
              style={{
                position: 'absolute',
                top: 0,
                left: panelW * 2 - overlap * 0.5,
                width: panelW + overlap * 0.5,
                height: docH,
                transformOrigin: '0% 50%',
                transformStyle: 'preserve-3d',
                transform: 'translateZ(1px)',
              }}
            >
              {/* Front face: Right 1/3 of resume */}
              <div
                className="absolute inset-0 overflow-hidden bg-white"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <img
                  src={PERSONAL_INFO.resumeImage}
                  alt=""
                  draggable={false}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: -(panelW * 2 - overlap * 0.5),
                    width: docW,
                    height: docH,
                    maxWidth: 'none',
                    userSelect: 'none',
                  }}
                />
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/26 via-black/6 to-transparent"
                  animate={{
                    opacity: phase === 'opening' ? [0.8, 0.7, 0.15, 0] : [0, 0.3, 0.75, 0.85],
                  }}
                  transition={wingTransition}
                />
              </div>

              {/* Back face: Dark obsidian back panel with stacked paper edge */}
              <div
                className="absolute inset-0 overflow-hidden border border-[#d9934c]/55 bg-[#12110f]"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(1px)',
                  boxShadow: '-3px 0 0 #e9e4dc, -5px 0 0 #bdb5a9',
                  backgroundImage:
                    'linear-gradient(135deg, rgba(245,130,32,0.06) 0%, transparent 48%), repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 16px)',
                }}
              />
            </motion.div>

            {/* LEFT WING (hinged at right edge, folds forward on top showing "01 / PROFILE" cover) */}
            <motion.div
              key={`left-wing-${phase}`}
              initial={{ rotateY: phase === 'opening' ? 168 : 0 }}
              animate={{
                rotateY:
                  phase === 'opening'
                    ? [168, 148, 16, 0]
                    : [0, 18, 148, 168],
              }}
              transition={wingTransition}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: panelW + overlap * 0.5,
                height: docH,
                transformOrigin: '100% 50%',
                transformStyle: 'preserve-3d',
                transform: 'translateZ(4px)',
              }}
            >
              {/* Front face: Left 1/3 of resume */}
              <div
                className="absolute inset-0 overflow-hidden bg-white"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <img
                  src={PERSONAL_INFO.resumeImage}
                  alt=""
                  draggable={false}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: docW,
                    height: docH,
                    maxWidth: 'none',
                    userSelect: 'none',
                  }}
                />
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-linear-to-l from-black/26 via-black/6 to-transparent"
                  animate={{
                    opacity: phase === 'opening' ? [0.8, 0.7, 0.15, 0] : [0, 0.3, 0.75, 0.85],
                  }}
                  transition={wingTransition}
                />
              </div>

              {/* Back face: Signature matte-obsidian "01 / PROFILE" folio cover */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden border border-[#e0a25e]/75 bg-[#12110e]"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(1px)',
                  boxShadow:
                    '4px 0 0 #ebe6de, 7px 0 0 #c9c1b5, 0 22px 60px -12px rgba(0,0,0,0.88)',
                  backgroundImage:
                    'radial-gradient(circle at 50% 42%, rgba(245,130,32,0.12) 0%, transparent 62%), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 14px)',
                }}
              >
                {/* Thin inner amber frame */}
                <div className="pointer-events-none absolute inset-2 border border-[#e0a25e]/28" />
                <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  01
                </span>
                <span className="mt-1 font-mono text-[8px] tracking-[0.34em] text-[#e0a25e] uppercase sm:text-[9px]">
                  PROFILE
                </span>
                {/* Subtle accent tick at bottom */}
                <span className="absolute bottom-4 h-[1.5px] w-7 bg-linear-to-r from-transparent via-[#e0a25e]/80 to-transparent" />
              </div>
            </motion.div>

            {/* Glowing orange vertical fold crease hairlines */}
            <motion.div
              className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-linear-to-b from-transparent via-[#f59d45] to-transparent shadow-[0_0_12px_rgba(245,130,32,0.85)]"
              style={{ left: panelW, transform: 'translateZ(8px)' }}
              animate={{
                opacity:
                  phase === 'opening' ? [0, 0.9, 1, 0] : [0, 0.95, 0.85, 0],
              }}
              transition={{
                duration: phase === 'opening' ? 1.05 : 0.9,
                times: [0, 0.34, 0.78, 1],
              }}
            />
            <motion.div
              className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-linear-to-b from-transparent via-[#f59d45] to-transparent shadow-[0_0_12px_rgba(245,130,32,0.85)]"
              style={{ left: panelW * 2, transform: 'translateZ(8px)' }}
              animate={{
                opacity:
                  phase === 'opening' ? [0, 0.9, 1, 0] : [0, 0.95, 0.85, 0],
              }}
              transition={{
                duration: phase === 'opening' ? 1.05 : 0.9,
                times: [0, 0.34, 0.78, 1],
              }}
            />

            {/* Horizontal golden scan beam sweeping across the unfolded page */}
            <motion.div
              className="pointer-events-none absolute right-0 left-0 h-[2px] bg-linear-to-r from-transparent via-[#ffa44b] to-transparent shadow-[0_0_18px_2px_rgba(245,130,32,0.9)]"
              style={{ transform: 'translateZ(10px)' }}
              animate={
                phase === 'opening'
                  ? { top: ['4%', '50%', '96%'], opacity: [0, 1, 0] }
                  : { top: ['92%', '46%', '4%'], opacity: [0, 0.95, 0] }
              }
              transition={{
                duration: 0.72,
                delay: phase === 'opening' ? 0.34 : 0.08,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* Obsidian Glass Viewer Frame (exact clean view-only layout after 3D unfold) */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={false}
        animate={{
          opacity: isViewerVisible ? 1 : 0,
          scale: isViewerVisible ? 1 : shouldReduceMotion ? 0.98 : 0.97,
        }}
        transition={{
          duration: shouldReduceMotion
            ? REDUCED_DURATION_MS / 1000
            : isViewerVisible
              ? 0.34
              : 0.22,
          ease: EASE_PREMIUM,
        }}
        style={{
          pointerEvents: isViewerVisible ? 'auto' : 'none',
        }}
        className="relative z-30 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-bg-secondary shadow-[0_36px_100px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(245,130,32,0.12)] sm:rounded-3xl lg:h-[90dvh]"
      >
        {/* Top accent orange laser hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-0.5 w-full shrink-0 bg-linear-to-r from-transparent via-accent to-transparent"
        />

        {/* Header Bar */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-bg-primary/90 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent shadow-[0_0_20px_-6px_rgba(245,130,32,0.5)] min-[380px]:flex sm:h-10 sm:w-10">
              <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="truncate font-display text-[13px] font-bold text-white sm:text-base"
              >
                {PERSONAL_INFO.fullName}
                <span className="hidden min-[400px]:inline"> — Resume</span>
              </h2>
              <p className="truncate font-mono text-[9px] tracking-wider text-text-secondary uppercase sm:text-[11px]">
                Resume · View Only
                <span className="hidden sm:inline"> · Press Esc to close</span>
              </p>
            </div>
          </div>

          {/* Zoom + Close Controls (view-only, orbit + spotlight hover) */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
              disabled={zoomIndex === 0}
              aria-label="Zoom out resume"
              className="btn-spotlight inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white transition-all hover:-translate-y-[1px] hover:border-accent/60 hover:text-[#ffc98e] active:scale-95 disabled:pointer-events-none disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ZoomOut className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={() => setZoomIndex(0)}
              title="Reset zoom"
              aria-label={`Zoom level ${Math.round(zoom * 100)} percent, click to reset`}
              className="btn-spotlight hidden min-w-[46px] rounded-full border border-white/10 bg-white/4 px-2 py-1 text-center font-mono text-[10px] text-white/80 transition-all hover:-translate-y-[1px] hover:border-accent/55 hover:text-[#ffead1] active:scale-95 sm:inline-block"
            >
              <span className="relative z-10">{Math.round(zoom * 100)}%</span>
            </button>
            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={() =>
                setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
              }
              disabled={zoomIndex === ZOOM_STEPS.length - 1}
              aria-label="Zoom in resume"
              className="btn-spotlight inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white transition-all hover:-translate-y-[1px] hover:border-accent/60 hover:text-[#ffc98e] active:scale-95 disabled:pointer-events-none disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ZoomIn className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={requestClose}
              aria-label="Close resume viewer"
              className="btn-orbit-border group ml-0.5 inline-flex shrink-0 shadow-[0_0_20px_-8px_rgba(245,130,32,0.5)]"
            >
              <span className="btn-spotlight inline-flex h-[29px] items-center justify-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-2.5 text-xs font-semibold text-white sm:h-[33px] sm:px-3.5">
                <X className="relative z-10 h-4 w-4 text-accent transition-transform duration-250 group-hover:rotate-90 group-hover:text-[#ffc98e]" />
                <span className="relative z-10 hidden transition-colors duration-250 group-hover:text-[#ffead1] sm:inline">
                  Close
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Clean Full-Width View-Only Resume Canvas */}
        <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden bg-[#0c0f15]">
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-2.5 sm:p-5 lg:p-6"
            style={{
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-x pan-y pinch-zoom',
            }}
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
                draggable={false}
                className="block h-auto w-full rounded-lg bg-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] select-none"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
