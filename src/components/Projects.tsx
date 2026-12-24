import React, { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Grid,
  SlidersHorizontal,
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

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all')
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = scrollerRef.current
    if (!el) return
    const delta = Math.max(320, el.clientWidth * 0.72)
    el.scrollBy({
      left: direction === 'right' ? delta : -delta,
      behavior: 'smooth',
    })
  }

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
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#F58220] uppercase">
            03 / Selected Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Engineering Projects
          </h2>
          <p className="mt-3 text-sm text-[#a1a9b8] sm:text-base">
            Curated across Data Analytics, Web Development and AI/ML — linked directly
            to verified GitHub repositories.
          </p>
        </motion.div>

        {/* Controls Bar: Filters + View Toggle + Carousel Arrows */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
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
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'border-[#F58220] bg-[#F58220] text-[#050608]'
                      : 'border-white/10 bg-[#0d1017] text-[#a1a9b8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === 'carousel' ? 'grid' : 'carousel'))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d1017] px-3.5 py-2 font-mono text-[11px] text-[#a1a9b8] transition-colors hover:border-[#F58220]/50 hover:text-white"
            >
              {viewMode === 'carousel' ? (
                <>
                  <Grid className="h-3.5 w-3.5" />
                  <span>Show Grid</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Show Track</span>
                </>
              )}
            </button>

            {viewMode === 'carousel' && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTrack('left')}
                  aria-label="Scroll projects left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0d1017] text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scroll projects right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0d1017] text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Project Cards: Horizontal Scroll Track or Full Grid */}
        <div
          ref={scrollerRef}
          className={
            viewMode === 'carousel'
              ? 'no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10'
              : 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredProjects.map((project, index) => {
            const num = String(index + 1).padStart(2, '0')
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: EASE_PREMIUM,
                }}
                className={`group studio-card studio-card-hover flex flex-col overflow-hidden rounded-2xl ${
                  viewMode === 'carousel'
                    ? 'w-[88vw] max-w-[385px] shrink-0 snap-start sm:w-[360px] lg:w-[385px]'
                    : 'w-full'
                }`}
              >
                {/* Compact visual header */}
                <div className="relative h-44 overflow-hidden border-b border-white/10">
                  <ProjectVisual type={project.visual} title={project.title} />
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#F58220] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F58220]" />
                      Project {num}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#a1a9b8] uppercase">
                      {project.category === 'data'
                        ? 'Analytics'
                        : project.category === 'web'
                          ? 'Web Dev'
                          : 'AI / ML'}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-[#ffae66]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#a1a9b8]">
                    {project.description}
                  </p>

                  {/* Metrics strip if available */}
                  {project.metrics && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="rounded-lg border border-[#F58220]/25 bg-[#F58220]/10 px-2.5 py-1 font-mono text-[10px] text-[#ffd4ad]"
                        >
                          {m.value} {m.label}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tech pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#050608] px-2 py-0.5 font-mono text-[10px] text-[#a1a9b8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:text-[#F58220]"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#F58220] uppercase transition-colors hover:text-white"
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
              </motion.article>
            )
          })}
        </div>
      </div>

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
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050608]/85 text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-56 overflow-hidden border-b border-white/10">
                <ProjectVisual
                  type={selectedProject.visual}
                  title={selectedProject.title}
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="font-mono text-xs tracking-[0.2em] text-[#F58220] uppercase">
                  {selectedProject.subtitle}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a9b8]">
                  {selectedProject.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#050608] px-3 py-1 font-mono text-xs text-white/90"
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
                      className="inline-flex items-center gap-2 rounded-full bg-[#F58220] px-6 py-2.5 text-sm font-bold text-[#050608] transition-all hover:bg-[#ff963c]"
                    >
                      <Github className="h-4 w-4" />
                      <span>Open GitHub Repo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#a1a9b8]">
                      Featured on resume — no public repository linked.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-white/15 px-5 py-2 text-sm text-[#a1a9b8] transition-colors hover:border-white/30 hover:text-white"
                  >
                    Close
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
