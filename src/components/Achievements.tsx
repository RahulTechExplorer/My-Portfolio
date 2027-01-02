import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { handleSpotlightMove } from '../utils/spotlight'
import {
  Briefcase,
  FileCheck2,
  Globe,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import {
  EASE_PREMIUM,
  fadeUpVariant,
  staggerContainerVariant,
} from '../animations/motionVariants'
import { ACHIEVEMENTS, type AchievementItem } from '../data/credentials'

const ICON_MAP = {
  trophy: Trophy,
  users: Users,
  sparkles: Sparkles,
  briefcase: Briefcase,
  globe: Globe,
} as const

function isPdfPath(path?: string): boolean {
  return Boolean(path && path.toLowerCase().split('?')[0].endsWith('.pdf'))
}

export const Achievements: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [selected, setSelected] = useState<AchievementItem | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const closeModal = useCallback(() => {
    setSelected(null)
  }, [])

  useEffect(() => {
    if (!selected) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected, closeModal])

  return (
    <section id="achievements" className="relative bg-bg-primary py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={fadeUpVariant}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
            06 / Recognition &amp; Impact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements &amp; Leadership
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={staggerContainerVariant}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon]
            const isHero = idx === 0
            const hasCert = Boolean(item.certificateImage)
            const hasOriginalPdf = Boolean(item.certificatePdf)
            const isHovered = hoveredId === item.id
            const hasImagePreview = hasCert && !isPdfPath(item.certificateImage)
            return (
              <motion.article
                key={item.id}
                variants={fadeUpVariant}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                whileTap={hasCert && !shouldReduceMotion ? { scale: 0.99 } : undefined}
                onMouseEnter={hasCert ? () => setHoveredId(item.id) : undefined}
                onMouseLeave={
                  hasCert
                    ? () => setHoveredId((cur) => (cur === item.id ? null : cur))
                    : undefined
                }
                onClick={hasCert ? () => setSelected(item) : undefined}
                onKeyDown={
                  hasCert
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelected(item)
                        }
                      }
                    : undefined
                }
                role={hasCert ? 'button' : undefined}
                tabIndex={hasCert ? 0 : undefined}
                aria-label={
                  hasCert
                    ? hasOriginalPdf
                      ? `View original certificate for ${item.title}`
                      : `View photo for ${item.title}`
                    : undefined
                }
                className={`group glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  isHero ? 'md:col-span-2 lg:col-span-2' : ''
                } ${hasCert ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-accent' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full blur-3xl ${
                    isHero ? 'bg-accent/20' : 'bg-accent/8'
                  }`}
                />
                <div className="relative flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/35 bg-accent/15 text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {hasOriginalPdf && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
                        <FileCheck2 className="h-3 w-3" />
                        Original
                      </span>
                    )}
                    <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#ffae66]">
                      {item.highlight}
                    </span>
                  </div>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="relative mt-1 font-mono text-xs tracking-wide text-accent/90 uppercase">
                  {item.subtitle}
                </p>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#AAB6C8] sm:text-base">
                  {item.description}
                </p>

                {/* In-box Certificate Image revealed smoothly on hover */}
                <AnimatePresence>
                  {hasImagePreview && isHovered && (
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.95 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.14 : 0.28,
                        ease: EASE_PREMIUM,
                      }}
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden rounded-3xl bg-[#090c12] p-3"
                    >
                      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-accent/35 bg-bg-primary p-1.5">
                        <img
                          src={item.certificateImage}
                          alt={`${item.title} certificate`}
                          className="h-full w-full rounded-xl object-contain"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </motion.div>
      </div>

      {/* Achievement Original Certificate Modal */}
      <AnimatePresence>
        {selected && selected.certificateImage && (
          <motion.div
            key="ach-cert-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.14 : 0.24, ease: 'easeOut' }}
            onClick={closeModal}
            className="fixed inset-0 z-95 flex items-center justify-center bg-black/84 p-3 backdrop-blur-md sm:p-6"
            style={{ perspective: 1400 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-cert-title"
            data-lenis-prevent
          >
            <motion.div
              key="ach-cert-panel"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.88, y: 42, rotateX: 10 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92, y: 24, rotateX: -6 }
              }
              transition={{ duration: shouldReduceMotion ? 0.16 : 0.44, ease: EASE_PREMIUM }}
              style={{ transformOrigin: '50% 60%' }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-bg-secondary shadow-[0_36px_100px_-20px_rgba(0,0,0,0.94)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none h-0.5 w-full bg-linear-to-r from-transparent via-accent to-transparent"
              />

              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-bg-primary/90 px-4 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                    {selected.subtitle}
                  </p>
                  <h3
                    id="achievement-cert-title"
                    className="truncate font-display text-sm font-bold text-white sm:text-base"
                  >
                    {selected.certificatePdf
                      ? `${selected.title} — Original Certificate`
                      : selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onPointerMove={handleSpotlightMove}
                  onClick={closeModal}
                  aria-label="Close certificate viewer"
                  className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_20px_-8px_rgba(245,130,32,0.5)]"
                >
                  <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-3.5 py-1.5 text-xs font-semibold text-white">
                    <X className="relative z-10 h-4 w-4 text-accent transition-transform duration-250 group-hover:rotate-90 group-hover:text-[#ffc98e]" />
                    <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                      Close
                    </span>
                  </span>
                </button>
              </div>

              <div className="overflow-y-auto bg-bg-primary/60 p-4 sm:p-6">
                {isPdfPath(selected.certificateImage) ? (
                  <div className="h-[64svh] w-full overflow-hidden rounded-xl border border-white/10 bg-white">
                    <iframe
                      src={`${selected.certificateImage}#view=Fit&toolbar=0&navpanes=0`}
                      title={`${selected.title} Certificate PDF`}
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <img
                    src={selected.certificateImage}
                    alt={`${selected.title} certificate`}
                    className="mx-auto max-h-[64svh] w-full rounded-xl object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
