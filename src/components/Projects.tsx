import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Grid,
  RefreshCw,
  X,
} from 'lucide-react'
import { EASE_PREMIUM, fadeUpVariant } from '../animations/motionVariants'
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { handleSpotlightMove } from '../utils/spotlight'

interface ProjectCardProps {
  project: ProjectItem
  displayIndex: number
  onOpenDetails: (project: ProjectItem) => void
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  displayIndex,
  onOpenDetails,
}) => {
  const num = String(displayIndex + 1).padStart(2, '0')
  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/14 bg-[linear-gradient(160deg,#11141c_0%,#090b10_65%,#0d1017_100%)] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92)] transition-[border-color,box-shadow] duration-300 hover:border-white/35 hover:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(245,130,32,0.22),0_0_48px_-18px_rgba(245,130,32,0.3)]">
      {/* Compact visual header */}
      <div className="relative h-40 overflow-hidden border-b border-white/10 sm:h-44">
        <ProjectVisual type={project.visual} title={project.title} />
      </div>

      {/* Editorial Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-accent uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {num}
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-text-secondary uppercase">
            {project.category === 'data'
              ? 'Analytics'
              : project.category === 'web'
                ? 'Web Dev'
                : 'AI / ML'}
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-lg leading-snug font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[#ffae66] sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
          {project.description}
        </p>

        {/* Highlight bar / metrics pill */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            {project.metrics.map((m, idx) => (
              <span
                key={m.label}
                className="font-mono text-[10px] font-medium text-[#ffd4ad]"
              >
                {m.value} {m.label}
                {idx < project.metrics!.length - 1 && (
                  <span className="ml-2 text-white/25">•</span>
                )}
              </span>
            ))}
          </div>
        )}

        {/* Tech pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-bg-primary/90 px-2.5 py-1 font-mono text-[10px] text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            onPointerMove={handleSpotlightMove}
            onClick={() => onOpenDetails(project)}
            className="btn-spotlight group inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/4 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:-translate-y-[1px] hover:border-accent/55 hover:text-[#ffead1] active:scale-95"
          >
            <span className="relative z-10">Details</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-accent transition-transform duration-250 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#ffc98e]" />
          </button>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code →</span>
            </a>
          ) : (
            <span className="font-mono text-[10px] text-white/40 uppercase">
              Resume Project
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/** Cruise speed in cards per second (slow, smooth & readable) */
const CRUISE_SPEED = 0.22

export const Projects: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all')
  const [viewMode, setViewMode] = useState<'rotating' | 'grid'>('rotating')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const stageRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollPosRef = useRef(0)
  const targetStepRef = useRef<number | null>(null)
  const velocityRef = useRef(1)
  const hoveredIdxRef = useRef<number | null>(null)
  const modalOpenRef = useRef(false)
  const stageWidthRef = useRef(1200)
  const touchStartXRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)
  const touchStartPosRef = useRef(0)
  const isHorizontalSwipeRef = useRef<boolean | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const useRotatingLayout =
    viewMode === 'rotating' && !shouldReduceMotion && filteredProjects.length >= 4

  useEffect(() => {
    modalOpenRef.current = selectedProject !== null
  }, [selectedProject])

  // Reset carousel position when filter or view changes
  useEffect(() => {
    scrollPosRef.current = 0
    targetStepRef.current = null
    hoveredIdxRef.current = null
  }, [activeFilter, viewMode])

  const nudgeCarousel = useCallback(
    (delta: number) => {
      const count = filteredProjects.length
      if (count < 4) return
      const current = targetStepRef.current ?? Math.round(scrollPosRef.current)
      targetStepRef.current = current + delta
    },
    [filteredProjects.length]
  )

  // Track stage width cleanly for responsive 3D card spacing
  useEffect(() => {
    if (!useRotatingLayout) return
    const el = stageRef.current
    if (!el) return

    const updateWidth = () => {
      stageWidthRef.current = el.clientWidth || 1200
    }
    updateWidth()

    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [useRotatingLayout])

  // Silky 60–120fps rAF 3D curved arc engine (zero React re-renders per frame)
  useEffect(() => {
    if (!useRotatingLayout) return
    const count = filteredProjects.length
    if (count === 0) return

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const paused = hoveredIdxRef.current !== null || modalOpenRef.current

      if (targetStepRef.current !== null) {
        const diffStep = targetStepRef.current - scrollPosRef.current
        const lerpAmt = 1 - Math.exp(-dt * 6.5)
        scrollPosRef.current += diffStep * lerpAmt
        if (Math.abs(diffStep) < 0.004) {
          scrollPosRef.current = targetStepRef.current
          targetStepRef.current = null
        }
      } else {
        const targetVel = paused ? 0 : 1
        velocityRef.current +=
          (targetVel - velocityRef.current) * (1 - Math.exp(-dt * 7))
        scrollPosRef.current += CRUISE_SPEED * velocityRef.current * dt
      }

      const normalized = ((scrollPosRef.current % count) + count) % count
      const w = stageWidthRef.current
      const isTiny = w < 380
      const isMobile = w < 640
      const isTablet = w >= 640 && w < 1024
      const cardSpacing = isTiny ? 248 : isMobile ? 275 : isTablet ? 345 : 410
      const halfCount = count / 2

      for (let i = 0; i < count; i++) {
        const node = slotRefs.current[i]
        if (!node) continue

        // Shortest signed circular distance from active center
        let diff = i - normalized
        if (diff > halfCount) diff -= count
        if (diff < -halfCount) diff += count

        const abs = Math.abs(diff)
        if (abs > 2.45) {
          node.style.opacity = '0'
          node.style.pointerEvents = 'none'
          node.style.visibility = 'hidden'
          continue
        }

        node.style.visibility = 'visible'

        // Smooth concave 3D panoramic arc matching the reference video
        const tx = diff * cardSpacing
        const rotY = Math.max(-52, Math.min(52, -diff * 24))
        const tz = -Math.min(abs, 2.2) * (isMobile ? 40 : 65) + 30
        const scale = Math.max(0.7, 1 - abs * (isMobile ? 0.14 : 0.115))
        const isCardHovered = hoveredIdxRef.current === i

        let opacity = 1
        if (isCardHovered) {
          opacity = 1
        } else if (abs <= 1) {
          opacity = 1 - abs * 0.24
        } else if (abs <= 2) {
          opacity = 0.76 - (abs - 1) * 0.48
        } else {
          opacity = Math.max(0, 0.28 * (1 - (abs - 2) / 0.45))
        }

        const zIndex = isCardHovered ? 60 : Math.round(50 - abs * 10)
        const liftY = isCardHovered ? -8 : 0

        node.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${liftY}px), ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`
        node.style.opacity = opacity.toFixed(3)
        node.style.zIndex = String(zIndex)
        node.style.pointerEvents = abs <= 1.85 ? 'auto' : 'none'
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [useRotatingLayout, filteredProjects.length])

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#07080b] py-14 sm:py-16 lg:py-20"
    >
      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={fadeUpVariant}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
            03 / Selected Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Engineering Projects
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Curated across Data Analytics, Web Development and AI/ML — linked directly
            to verified GitHub repositories.
          </p>
        </motion.div>

        {/* Controls Bar: Filters + Rotating Status + Arrows + View Toggle */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onPointerMove={handleSpotlightMove}
                  onClick={() => setActiveFilter(filter.id)}
                  className={
                    isActive
                      ? 'btn-orbit-border group inline-flex shrink-0 shadow-[0_0_22px_-8px_rgba(245,130,32,0.55)]'
                      : 'btn-spotlight rounded-full border border-white/10 bg-[#0d1017] px-4 py-1.5 text-xs font-semibold text-text-secondary transition-all hover:-translate-y-[1px] hover:border-accent/50 hover:text-[#ffead1] active:scale-95'
                  }
                >
                  {isActive ? (
                    <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-4 py-1.5 text-xs font-semibold text-white">
                      <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#f58220]" />
                      <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                        {filter.label}
                      </span>
                    </span>
                  ) : (
                    <span className="relative z-10">{filter.label}</span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            {useRotatingLayout && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onPointerMove={handleSpotlightMove}
                  onClick={() => nudgeCarousel(-1)}
                  aria-label="Previous project"
                  className="btn-spotlight group flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0d1017] text-white transition-all hover:-translate-y-[1px] hover:border-accent/60 hover:text-[#ffc98e] active:scale-95"
                >
                  <ArrowLeft className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-[1.5px]" />
                </button>
                <button
                  type="button"
                  onPointerMove={handleSpotlightMove}
                  onClick={() => nudgeCarousel(1)}
                  aria-label="Next project"
                  className="btn-spotlight group flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0d1017] text-white transition-all hover:-translate-y-[1px] hover:border-accent/60 hover:text-[#ffc98e] active:scale-95"
                >
                  <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[1.5px]" />
                </button>
              </div>
            )}

            <button
              type="button"
              onPointerMove={handleSpotlightMove}
              onClick={() =>
                setViewMode((prev) => (prev === 'rotating' ? 'grid' : 'rotating'))
              }
              className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_20px_-8px_rgba(245,130,32,0.45)]"
            >
              <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-3.5 py-1.5 font-mono text-[11px] text-white/90">
                {viewMode === 'rotating' ? (
                  <>
                    <Grid className="relative z-10 h-3.5 w-3.5 text-accent" />
                    <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                      Show Grid
                    </span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="relative z-10 h-3.5 w-3.5 text-accent" />
                    <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                      Show Rotating
                    </span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3D Curved Rotating Showcase OR Static Grid */}
      {useRotatingLayout ? (
        <div
          ref={stageRef}
          className="relative mx-auto h-[475px] w-full max-w-[1600px] touch-pan-y overflow-hidden sm:h-[525px] lg:h-[540px]"
          style={{ perspective: '1350px', perspectiveOrigin: '50% 48%' }}
          onMouseLeave={() => {
            hoveredIdxRef.current = null
          }}
          onTouchStart={(e) => {
            const touch = e.touches[0]
            if (!touch) return
            touchStartXRef.current = touch.clientX
            touchStartYRef.current = touch.clientY
            touchStartPosRef.current = scrollPosRef.current
            isHorizontalSwipeRef.current = null
            targetStepRef.current = null
            hoveredIdxRef.current = 0
          }}
          onTouchMove={(e) => {
            const touch = e.touches[0]
            if (!touch || touchStartXRef.current === null || touchStartYRef.current === null) return
            const dx = touch.clientX - touchStartXRef.current
            const dy = touch.clientY - touchStartYRef.current
            if (isHorizontalSwipeRef.current === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
              isHorizontalSwipeRef.current = Math.abs(dx) > Math.abs(dy)
            }
            if (isHorizontalSwipeRef.current) {
              const cardSpacing = stageWidthRef.current < 380 ? 248 : 275
              scrollPosRef.current = touchStartPosRef.current - dx / cardSpacing
            }
          }}
          onTouchEnd={() => {
            touchStartXRef.current = null
            touchStartYRef.current = null
            isHorizontalSwipeRef.current = null
            hoveredIdxRef.current = null
          }}
          onTouchCancel={() => {
            touchStartXRef.current = null
            touchStartYRef.current = null
            isHorizontalSwipeRef.current = null
            hoveredIdxRef.current = null
          }}
        >
          {/* Left & Right Obsidian Depth Vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-40 w-16 bg-linear-to-r from-[#07080b] via-[#07080b]/70 to-transparent sm:w-32 lg:w-44"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-40 w-16 bg-linear-to-l from-[#07080b] via-[#07080b]/70 to-transparent sm:w-32 lg:w-44"
          />

          {/* Subtle center spotlight glow behind active card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[360px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,rgba(245,130,32,0.05)_45%,transparent_75%)] blur-2xl"
          />

          {/* 3D Cards Stage */}
          <div
            className="relative h-full w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                ref={(el) => {
                  slotRefs.current[index] = el
                }}
                onMouseEnter={() => {
                  hoveredIdxRef.current = index
                }}
                onMouseLeave={() => {
                  if (hoveredIdxRef.current === index) {
                    hoveredIdxRef.current = null
                  }
                }}
                onFocus={() => {
                  hoveredIdxRef.current = index
                }}
                onBlur={() => {
                  if (hoveredIdxRef.current === index) {
                    hoveredIdxRef.current = null
                  }
                }}
                className="absolute top-1/2 left-1/2 h-[435px] w-[262px] will-change-transform min-[390px]:w-[295px] sm:h-[470px] sm:w-[345px] lg:w-[385px]"
                style={{
                  transformStyle: 'preserve-3d',
                  opacity: 0,
                }}
              >
                <ProjectCard
                  project={project}
                  displayIndex={index}
                  onOpenDetails={setSelectedProject}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.42,
                  delay: shouldReduceMotion ? 0 : (index % 3) * 0.05,
                  ease: EASE_PREMIUM,
                }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  displayIndex={index}
                  onOpenDetails={setSelectedProject}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0e14] shadow-2xl"
              data-lenis-prevent
            >
              <button
                type="button"
                onPointerMove={handleSpotlightMove}
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="btn-spotlight group absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-bg-primary/85 text-white transition-all hover:-translate-y-[1px] hover:border-accent/60 hover:text-[#ffc98e] active:scale-95"
              >
                <X className="relative z-10 h-4 w-4 transition-transform duration-250 group-hover:rotate-90" />
              </button>

              <div className="h-56 overflow-hidden border-b border-white/10">
                <ProjectVisual
                  type={selectedProject.visual}
                  title={selectedProject.title}
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                  {selectedProject.subtitle}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {selectedProject.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-bg-primary px-3 py-1 font-mono text-xs text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerMove={handleSpotlightMove}
                      className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_24px_-8px_rgba(245,130,32,0.55)]"
                    >
                      <span className="btn-spotlight inline-flex items-center gap-2 rounded-full bg-[#0c0f15]/95 px-6 py-2.5 text-sm font-bold text-white">
                        <Github className="relative z-10 h-4 w-4 text-accent" />
                        <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                          Open GitHub Repo
                        </span>
                        <ArrowUpRight className="relative z-10 h-4 w-4 text-accent transition-transform duration-250 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#ffc98e]" />
                      </span>
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-text-secondary">
                      Featured on resume — no public repository linked.
                    </span>
                  )}

                  <button
                    type="button"
                    onPointerMove={handleSpotlightMove}
                    onClick={() => setSelectedProject(null)}
                    className="btn-spotlight group rounded-full border border-white/15 bg-[#0c0f15]/90 px-5 py-2 text-sm text-text-secondary transition-all hover:-translate-y-[1px] hover:border-accent/55 hover:text-[#ffead1] active:scale-95"
                  >
                    <span className="relative z-10">Close</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
