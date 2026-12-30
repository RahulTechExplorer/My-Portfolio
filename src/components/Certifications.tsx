import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Award,
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  FileCheck2,
  Globe,
  Trophy,
  X,
} from 'lucide-react'
import {
  EASE_PREMIUM,
  fadeUpVariant,
} from '../animations/motionVariants'
import { CERTIFICATIONS, type CertificationItem } from '../data/credentials'
import { PERSONAL_INFO } from '../data/personal'

const DOMAIN_META: Record<
  CertificationItem['domain'],
  {
    Icon: React.ElementType
    color: string
    bg: string
    borderGlow: string
    frameBorder: string
    cornerColor: string
    accentLine: string
    glowColor: string
    pillBg: string
  }
> = {
  'Data & SQL': {
    Icon: Database,
    color: 'text-sky-300',
    bg: 'border-sky-400/30 bg-sky-400/10',
    borderGlow: 'hover:border-sky-400/55 hover:shadow-[0_24px_56px_-24px_rgba(56,189,248,0.28)]',
    frameBorder: 'border-sky-400/30',
    cornerColor: 'border-sky-400/75',
    accentLine: 'via-sky-400',
    glowColor: 'rgba(56, 189, 248, 0.2)',
    pillBg: 'bg-sky-400/15 text-sky-200 border-sky-400/35',
  },
  'BI & Analytics': {
    Icon: BarChart3,
    color: 'text-amber-300',
    bg: 'border-amber-400/30 bg-amber-400/10',
    borderGlow: 'hover:border-amber-400/55 hover:shadow-[0_24px_56px_-24px_rgba(251,191,36,0.28)]',
    frameBorder: 'border-amber-400/30',
    cornerColor: 'border-amber-400/75',
    accentLine: 'via-amber-400',
    glowColor: 'rgba(251, 191, 36, 0.2)',
    pillBg: 'bg-amber-400/15 text-amber-200 border-amber-400/35',
  },
  Python: {
    Icon: Code2,
    color: 'text-[#ffae66]',
    bg: 'border-accent/30 bg-accent/10',
    borderGlow: 'hover:border-accent/55 hover:shadow-[0_24px_56px_-24px_rgba(245,130,32,0.3)]',
    frameBorder: 'border-accent/35',
    cornerColor: 'border-accent/80',
    accentLine: 'via-accent',
    glowColor: 'rgba(245, 130, 32, 0.22)',
    pillBg: 'bg-accent/15 text-[#ffd0a6] border-accent/40',
  },
  'AI & GenAI': {
    Icon: BrainCircuit,
    color: 'text-emerald-300',
    bg: 'border-emerald-400/30 bg-emerald-400/10',
    borderGlow: 'hover:border-emerald-400/55 hover:shadow-[0_24px_56px_-24px_rgba(52,211,153,0.28)]',
    frameBorder: 'border-emerald-400/30',
    cornerColor: 'border-emerald-400/75',
    accentLine: 'via-emerald-400',
    glowColor: 'rgba(52, 211, 153, 0.2)',
    pillBg: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/35',
  },
  'Cloud & Web': {
    Icon: Cloud,
    color: 'text-cyan-300',
    bg: 'border-cyan-400/30 bg-cyan-400/10',
    borderGlow: 'hover:border-cyan-400/55 hover:shadow-[0_24px_56px_-24px_rgba(34,211,238,0.28)]',
    frameBorder: 'border-cyan-400/35',
    cornerColor: 'border-cyan-400/80',
    accentLine: 'via-cyan-400',
    glowColor: 'rgba(34, 211, 238, 0.22)',
    pillBg: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/40',
  },
  Communication: {
    Icon: Globe,
    color: 'text-violet-300',
    bg: 'border-violet-400/30 bg-violet-400/10',
    borderGlow: 'hover:border-violet-400/55 hover:shadow-[0_24px_56px_-24px_rgba(167,139,250,0.3)]',
    frameBorder: 'border-violet-400/35',
    cornerColor: 'border-violet-400/80',
    accentLine: 'via-violet-400',
    glowColor: 'rgba(167, 139, 250, 0.22)',
    pillBg: 'bg-violet-400/15 text-violet-200 border-violet-400/40',
  },
  Recognition: {
    Icon: Trophy,
    color: 'text-yellow-300',
    bg: 'border-yellow-400/30 bg-yellow-400/10',
    borderGlow: 'hover:border-yellow-400/55 hover:shadow-[0_24px_56px_-24px_rgba(250,204,21,0.28)]',
    frameBorder: 'border-yellow-400/35',
    cornerColor: 'border-yellow-400/80',
    accentLine: 'via-yellow-400',
    glowColor: 'rgba(250, 204, 21, 0.2)',
    pillBg: 'bg-yellow-400/15 text-yellow-200 border-yellow-400/40',
  },
}

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    scale: 0.96,
  }),
}

function isPdfPath(path?: string): boolean {
  return Boolean(path && path.toLowerCase().split('?')[0].endsWith('.pdf'))
}

interface InkOrigin {
  x: number
  y: number
}

const EASE_INK_IN = [0.16, 1, 0.3, 1] as const
const EASE_INK_OUT = [0.4, 0, 0.2, 1] as const

const inkRevealVariants = {
  initial: (origin: InkOrigin) => ({
    clipPath: `circle(0% at ${origin.x}% ${origin.y}%)`,
    WebkitClipPath: `circle(0% at ${origin.x}% ${origin.y}%)`,
    opacity: 0.92,
  }),
  animate: (origin: InkOrigin) => ({
    clipPath: `circle(155% at ${origin.x}% ${origin.y}%)`,
    WebkitClipPath: `circle(155% at ${origin.x}% ${origin.y}%)`,
    opacity: 1,
    transition: {
      clipPath: { duration: 0.64, ease: EASE_INK_IN },
      WebkitClipPath: { duration: 0.64, ease: EASE_INK_IN },
      opacity: { duration: 0.18, ease: 'easeOut' as const },
    },
  }),
  exit: (origin: InkOrigin) => ({
    clipPath: `circle(0% at ${origin.x}% ${origin.y}%)`,
    WebkitClipPath: `circle(0% at ${origin.x}% ${origin.y}%)`,
    opacity: 0.85,
    transition: {
      clipPath: { duration: 0.44, ease: EASE_INK_OUT },
      WebkitClipPath: { duration: 0.44, ease: EASE_INK_OUT },
      opacity: { duration: 0.38, delay: 0.08, ease: 'easeIn' as const },
    },
  }),
}

function getRelativeOrigin(
  e: React.MouseEvent<HTMLElement> | React.PointerEvent<HTMLElement>
): InkOrigin {
  const rect = e.currentTarget.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return { x: 50, y: 50 }
  const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
  const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
  return { x, y }
}

export const Certifications: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [direction, setDirection] = useState(1)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [touchRevealedId, setTouchRevealedId] = useState<string | null>(null)
  const [inkOrigins, setInkOrigins] = useState<Record<string, InkOrigin>>({})
  const lastPointerTypeRef = useRef<string>('mouse')

  const handleInkEnter = useCallback(
    (certId: string, e: React.PointerEvent<HTMLElement>) => {
      lastPointerTypeRef.current = e.pointerType
      if (e.pointerType !== 'mouse') return
      const origin = getRelativeOrigin(e)
      setInkOrigins((prev) => ({ ...prev, [certId]: origin }))
      setHoveredId(certId)
    },
    []
  )

  const handleInkLeave = useCallback(
    (certId: string, e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return
      const origin = getRelativeOrigin(e)
      setInkOrigins((prev) => ({ ...prev, [certId]: origin }))
      setHoveredId((cur) => (cur === certId ? null : cur))
    },
    []
  )

  // Clear hover/touch ink state on window blur or tapping outside any certificate card
  useEffect(() => {
    const resetHover = () => {
      setHoveredId(null)
      setTouchRevealedId(null)
    }
    const handleOutsidePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (!target?.closest('[data-cert-card]')) {
        setTouchRevealedId(null)
      }
    }
    window.addEventListener('blur', resetHover)
    document.addEventListener('pointerdown', handleOutsidePointerDown)
    return () => {
      window.removeEventListener('blur', resetHover)
      document.removeEventListener('pointerdown', handleOutsidePointerDown)
    }
  }, [])

  const selectedCert =
    selectedIndex !== null ? CERTIFICATIONS[selectedIndex] : null

  const openCertificate = useCallback((idx: number) => {
    setDirection(1)
    setSelectedIndex(idx)
  }, [])

  const closeCertificate = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const showPrev = useCallback(() => {
    setDirection(-1)
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
    )
  }, [])

  const showNext = useCallback(() => {
    setDirection(1)
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % CERTIFICATIONS.length
    )
  }, [])

  // Keyboard navigation (Escape to exit, Left/Right arrows to browse) & scroll lock
  useEffect(() => {
    if (selectedIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCertificate()
      } else if (e.key === 'ArrowLeft') {
        showPrev()
      } else if (e.key === 'ArrowRight') {
        showNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, closeCertificate, showPrev, showNext])

  const activeMeta = selectedCert ? DOMAIN_META[selectedCert.domain] : null

  return (
    <section id="certifications" className="relative bg-[#07080b] py-14 sm:py-16 lg:py-20">
      {/* Shared organic fractal-noise filter powering the liquid ink blot edges */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      >
        <defs>
          <filter id="cert-ink-edge" x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.032"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={fadeUpVariant}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
            05 / Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Certifications &amp; Learning
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Structured learning across SQL, Python, Power BI, Data Analytics and
            Generative AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CERTIFICATIONS.map((cert, index) => {
            const meta = DOMAIN_META[cert.domain]
            const Icon = meta.Icon
            const isHovered = hoveredId === cert.id || touchRevealedId === cert.id
            const origin = inkOrigins[cert.id] ?? { x: 50, y: 50 }
            const hasImagePreview =
              Boolean(cert.certificateImage) && !isPdfPath(cert.certificateImage)

            return (
              <motion.article
                key={cert.id}
                data-cert-card
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.4,
                  delay: shouldReduceMotion ? 0 : (index % 4) * 0.05,
                  ease: EASE_PREMIUM,
                }}
                onPointerDown={(e) => {
                  lastPointerTypeRef.current = e.pointerType
                }}
                onPointerEnter={(e) => handleInkEnter(cert.id, e)}
                onPointerLeave={(e) => handleInkLeave(cert.id, e)}
                onFocus={(e) => {
                  if (!e.currentTarget.matches(':focus-visible')) return
                  setInkOrigins((prev) => ({
                    ...prev,
                    [cert.id]: { x: 50, y: 50 },
                  }))
                  setHoveredId(cert.id)
                }}
                onBlur={() => setHoveredId((cur) => (cur === cert.id ? null : cur))}
                onClick={(e) => {
                  const isTouchLike =
                    lastPointerTypeRef.current === 'touch' ||
                    lastPointerTypeRef.current === 'pen'
                  if (isTouchLike && touchRevealedId !== cert.id) {
                    const tapOrigin = getRelativeOrigin(e)
                    setInkOrigins((prev) => ({ ...prev, [cert.id]: tapOrigin }))
                    setTouchRevealedId(cert.id)
                    return
                  }
                  setTouchRevealedId(null)
                  openCertificate(index)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openCertificate(index)
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
                className={`group relative flex h-full min-h-60 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#11151d_0%,#090b10_100%)] p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent ${meta.borderGlow}`}
              >
                {/* Base card content */}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.bg} ${meta.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <Award className="h-4 w-4 text-white/25 transition-colors duration-300 group-hover:text-accent" />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#AAB6C8] uppercase">
                        {cert.domain}
                      </span>
                      {cert.certificateImage && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-emerald-300 uppercase">
                          <FileCheck2 className="h-2.5 w-2.5" />
                          Original
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-base leading-snug font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#ffae66]">
                      {cert.issuer}
                    </p>
                    {cert.issuedOn && (
                      <p className="mt-0.5 font-mono text-[10px] text-white/45">
                        Issued {cert.issuedOn}
                      </p>
                    )}
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#AAB6C8]">
                    {cert.focus}
                  </p>
                </div>

                {/* Liquid Ink Reveal Overlay originating from cursor entry/exit point */}
                <AnimatePresence custom={origin}>
                  {isHovered && (
                    <>
                      {/* Organic displaced ink splash blotch expanding slightly ahead of the certificate */}
                      {!shouldReduceMotion && (
                        <motion.div
                          key={`ink-blot-${cert.id}`}
                          aria-hidden="true"
                          initial={{ opacity: 0.92 }}
                          animate={{ opacity: 0.95 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE_INK_OUT }}
                          className="pointer-events-none absolute inset-0 z-15 overflow-hidden rounded-2xl"
                          style={{ filter: 'url(#cert-ink-edge)' }}
                        >
                          {/* Primary liquid ink pool */}
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 3.4 }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.62, ease: EASE_INK_IN }}
                            className="absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{
                              left: `${origin.x}%`,
                              top: `${origin.y}%`,
                              background: `radial-gradient(circle, #090c12 52%, ${meta.glowColor} 88%, transparent 100%)`,
                            }}
                          />
                          {/* Offset satellite ink droplet 1 */}
                          <motion.span
                            initial={{ scale: 0, opacity: 0.9 }}
                            animate={{ scale: 2.35, opacity: 0.7 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.56, delay: 0.04, ease: EASE_INK_IN }}
                            className="absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{
                              left: `${Math.max(8, Math.min(92, origin.x - 14))}%`,
                              top: `${Math.max(8, Math.min(92, origin.y - 12))}%`,
                              background: `radial-gradient(circle, ${meta.glowColor} 40%, #090c12 75%, transparent 100%)`,
                            }}
                          />
                          {/* Offset satellite ink droplet 2 */}
                          <motion.span
                            initial={{ scale: 0, opacity: 0.85 }}
                            animate={{ scale: 2.1, opacity: 0.65 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.54, delay: 0.07, ease: EASE_INK_IN }}
                            className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{
                              left: `${Math.max(8, Math.min(92, origin.x + 16))}%`,
                              top: `${Math.max(8, Math.min(92, origin.y + 14))}%`,
                              background: `radial-gradient(circle, #090c12 48%, ${meta.glowColor} 82%, transparent 100%)`,
                            }}
                          />
                        </motion.div>
                      )}

                      {/* Crisp un-distorted Certificate Layer revealed by expanding ink clip-path */}
                      <motion.div
                        key={`ink-cert-${cert.id}`}
                        custom={origin}
                        variants={shouldReduceMotion ? undefined : inkRevealVariants}
                        initial={shouldReduceMotion ? { opacity: 0 } : 'initial'}
                        animate={shouldReduceMotion ? { opacity: 1 } : 'animate'}
                        exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                        transition={
                          shouldReduceMotion ? { duration: 0.16 } : undefined
                        }
                        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden rounded-2xl bg-[#090c12] p-2.5 will-change-[clip-path,opacity]"
                      >
                        {/* Subtle domain-tinted leading ring pulse as ink spreads */}
                        {!shouldReduceMotion && (
                          <motion.div
                            aria-hidden="true"
                            initial={{ scale: 0.15, opacity: 0.85 }}
                            animate={{ scale: 3.1, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.68, ease: EASE_INK_IN }}
                            className="pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
                            style={{
                              left: `${origin.x}%`,
                              top: `${origin.y}%`,
                              borderColor: meta.glowColor.replace(/[\d.]+\)$/, '0.75)'),
                            }}
                          />
                        )}

                        {hasImagePreview ? (
                          <motion.div
                            initial={shouldReduceMotion ? undefined : { scale: 1.07 }}
                            animate={shouldReduceMotion ? undefined : { scale: 1 }}
                            exit={shouldReduceMotion ? undefined : { scale: 1.04 }}
                            transition={{ duration: 0.6, ease: EASE_INK_IN }}
                            className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border bg-bg-primary p-1.5 ${meta.frameBorder}`}
                          >
                            <img
                              src={cert.certificateImage}
                              alt={`${cert.title} certificate`}
                              className="h-full w-full rounded-lg object-contain"
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            initial={shouldReduceMotion ? undefined : { scale: 1.06 }}
                            animate={shouldReduceMotion ? undefined : { scale: 1 }}
                            exit={shouldReduceMotion ? undefined : { scale: 1.04 }}
                            transition={{ duration: 0.6, ease: EASE_INK_IN }}
                            className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-[linear-gradient(155deg,#111621_0%,#090c12_55%,#0f141e_100%)] p-4 text-center ${meta.frameBorder}`}
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 opacity-65"
                              style={{
                                background: `radial-gradient(ellipse at 50% 25%, ${meta.glowColor}, transparent 70%)`,
                              }}
                            />
                            <span className={`absolute top-2 left-2 h-3 w-3 border-t border-l ${meta.cornerColor}`} />
                            <span className={`absolute top-2 right-2 h-3 w-3 border-t border-r ${meta.cornerColor}`} />
                            <span className={`absolute bottom-2 left-2 h-3 w-3 border-b border-l ${meta.cornerColor}`} />
                            <span className={`absolute right-2 bottom-2 h-3 w-3 border-r border-b ${meta.cornerColor}`} />

                            <div
                              className={`relative z-10 mb-2 flex h-10 w-10 items-center justify-center rounded-full border ${meta.bg} ${meta.color}`}
                            >
                              <Award className="h-5 w-5" />
                            </div>
                            <span className="relative z-10 font-mono text-[8px] tracking-[0.24em] text-white/55 uppercase">
                              Certificate
                            </span>
                            <p className="orange-text-gradient relative z-10 mt-1 font-display text-sm font-bold">
                              {PERSONAL_INFO.fullName}
                            </p>
                            <p className="relative z-10 mt-1.5 line-clamp-2 text-xs leading-snug font-semibold text-white">
                              {cert.title}
                            </p>
                            <span className={`relative z-10 mt-2 text-[10px] font-medium ${meta.color}`}>
                              {cert.issuer}
                            </span>
                          </motion.div>
                        )}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Fullscreen Animated Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && activeMeta && selectedIndex !== null && (
          <motion.div
            key="cert-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.26, ease: 'easeOut' }}
            onClick={closeCertificate}
            className="fixed inset-0 z-95 flex items-center justify-center bg-black/84 p-3 backdrop-blur-md sm:p-6"
            style={{ perspective: 1400 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            data-lenis-prevent
          >
            {/* Ambient domain-tinted spotlight bloom */}
            {!shouldReduceMotion && (
              <motion.div
                key={`glow-${selectedCert.id}`}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                className="pointer-events-none fixed h-[72svh] w-[90vw] max-w-4xl rounded-full blur-3xl"
                style={{
                  background: `radial-gradient(ellipse at center, ${activeMeta.glowColor} 0%, transparent 68%)`,
                }}
              />
            )}

            <motion.div
              key="cert-modal-panel"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.88, y: 48, rotateX: 10 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 30, rotateX: -7 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.16 : 0.48,
                ease: EASE_PREMIUM,
              }}
              style={{ transformOrigin: '50% 60%', transformStyle: 'preserve-3d' }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-bg-secondary shadow-[0_36px_100px_-20px_rgba(0,0,0,0.94)] ${
                selectedCert.certificateImage ? 'max-w-4xl' : 'max-w-3xl'
              }`}
            >
              {/* Animated top laser accent line */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ scaleX: 0, opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.1 : 0.48,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: EASE_PREMIUM,
                }}
                style={{ transformOrigin: '50% 50%' }}
                className={`pointer-events-none h-0.5 w-full bg-linear-to-r from-transparent ${activeMeta.accentLine} to-transparent`}
              />

              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-bg-primary/90 px-4 py-3.5 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${activeMeta.bg} ${activeMeta.color}`}
                  >
                    <activeMeta.Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] tracking-[0.2em] text-text-secondary uppercase">
                      {selectedCert.domain} · {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(CERTIFICATIONS.length).padStart(2, '0')}
                    </p>
                    <h3
                      id="certificate-modal-title"
                      className="truncate font-display text-sm font-bold text-white sm:text-base"
                    >
                      {selectedCert.title}
                    </h3>
                  </div>
                </div>

                {/* Exit / Close Button */}
                <motion.button
                  type="button"
                  onClick={closeCertificate}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                  aria-label="Close certificate viewer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/6 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-accent hover:bg-accent hover:text-bg-primary"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </motion.button>
              </div>

              {/* Certificate Display Area */}
              <div className="relative overflow-y-auto bg-bg-primary/60 p-4 sm:p-7">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={selectedCert.id}
                    custom={direction}
                    variants={shouldReduceMotion ? undefined : slideVariants}
                    initial={shouldReduceMotion ? { opacity: 0 } : 'enter'}
                    animate={shouldReduceMotion ? { opacity: 1 } : 'center'}
                    exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                    transition={{
                      duration: shouldReduceMotion ? 0.14 : 0.32,
                      ease: EASE_PREMIUM,
                    }}
                    className={`relative overflow-hidden rounded-2xl border bg-[#090c12] p-1.5 shadow-[inset_0_0_50px_rgba(0,0,0,0.65)] sm:p-2.5 ${activeMeta.frameBorder}`}
                  >
                    {/* Diagonal glass sheen sweep */}
                    {!shouldReduceMotion && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: '-140%', opacity: 0 }}
                        animate={{ x: '250%', opacity: [0, 0.5, 0] }}
                        transition={{ duration: 0.95, delay: 0.14, ease: EASE_PREMIUM }}
                        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -skew-x-18 bg-linear-to-r from-transparent via-white/12 to-transparent"
                      />
                    )}

                    {selectedCert.certificateImage ? (
                      isPdfPath(selectedCert.certificateImage) ? (
                        <div className="h-[64svh] w-full overflow-hidden rounded-xl bg-white">
                          <iframe
                            src={`${selectedCert.certificateImage}#view=Fit&toolbar=0&navpanes=0`}
                            title={`${selectedCert.title} certificate PDF`}
                            className="h-full w-full border-0"
                          />
                        </div>
                      ) : (
                        <div className="overflow-hidden rounded-xl bg-bg-primary">
                          <img
                            src={selectedCert.certificateImage}
                            alt={`${selectedCert.title} issued by ${selectedCert.issuer}`}
                            className="mx-auto max-h-[60svh] w-full object-contain"
                          />
                        </div>
                      )
                    ) : (
                      /* Ornate Digital Certificate Frame */
                      <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(155deg,#111621_0%,#090c12_55%,#0f141e_100%)] px-6 py-10 text-center sm:px-12 sm:py-14">
                        {/* Subtle radial background glow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: `radial-gradient(ellipse 65% 55% at 50% 25%, ${activeMeta.glowColor}, transparent 70%)`,
                          }}
                        />

                        {/* Architectural grid overlay */}
                        <div
                          aria-hidden="true"
                          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-30"
                        />

                        {/* Ornate L-shaped corner brackets */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 border-t-2 border-l-2 ${activeMeta.cornerColor}`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 border-t-2 border-r-2 ${activeMeta.cornerColor}`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 border-b-2 border-l-2 ${activeMeta.cornerColor}`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute right-3.5 bottom-3.5 h-6 w-6 border-r-2 border-b-2 ${activeMeta.cornerColor}`}
                        />

                        {/* Embossed Seal Medallion */}
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { scale: 0.6, rotate: -16, opacity: 0 }
                          }
                          animate={{ scale: 1, rotate: 0, opacity: 1 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.1 }
                              : { type: 'spring', stiffness: 320, damping: 20, delay: 0.08 }
                          }
                          className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 ${activeMeta.bg} ${activeMeta.color} shadow-[0_0_32px_-8px_rgba(245,130,32,0.45)]`}
                        >
                          <Award className="h-8 w-8" />
                        </motion.div>

                        <p className="relative z-10 mt-5 font-mono text-[10px] font-semibold tracking-[0.3em] text-text-secondary uppercase sm:text-[11px]">
                          Certificate of Completion
                        </p>

                        <div
                          aria-hidden="true"
                          className={`relative z-10 my-3 h-px w-24 bg-linear-to-r from-transparent ${activeMeta.accentLine} to-transparent`}
                        />

                        <p className="relative z-10 text-xs tracking-wide text-white/60 sm:text-sm">
                          Presented to
                        </p>
                        <p className="orange-text-gradient relative z-10 mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                          {PERSONAL_INFO.fullName}
                        </p>

                        <p className="relative z-10 mt-4 text-xs text-white/60 sm:text-sm">
                          for completing
                        </p>
                        <h4 className="relative z-10 mt-1.5 max-w-lg font-display text-xl leading-snug font-bold text-white sm:text-2xl">
                          {selectedCert.title}
                        </h4>

                        <p className="relative z-10 mt-3 max-w-md text-xs leading-relaxed text-[#AAB6C8] sm:text-sm">
                          {selectedCert.focus}
                        </p>

                        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium ${activeMeta.pillBg}`}
                          >
                            <activeMeta.Icon className="h-3.5 w-3.5" />
                            {selectedCert.issuer}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-wider text-white/75 uppercase">
                            {selectedCert.domain}
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
