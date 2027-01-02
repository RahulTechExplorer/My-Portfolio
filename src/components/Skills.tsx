import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, Code2, Database, Sparkles, Wrench } from 'lucide-react'
import { EASE_PREMIUM, fadeUpVariant } from '../animations/motionVariants'
import {
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  type SkillCategoryId,
} from '../data/skills'
import { TechIcon } from './TechIcon'
import { handleSpotlightMove } from '../utils/spotlight'

const CATEGORY_ICONS: Record<SkillCategoryId, React.ElementType> = {
  programming: Code2,
  data: Database,
  web: Sparkles,
  tools: Wrench,
  aiml: BrainCircuit,
}

const MARQUEE_ROW_ONE = [
  { name: 'JavaScript', slug: 'javascript', color: '#F7DF1E' },
  { name: 'HTML5', slug: 'html5', color: '#E34F26' },
  { name: 'CSS3', slug: 'css', color: '#818CF8' },
  { name: 'Python', slug: 'python', color: '#3776AB' },
  { name: 'MySQL', slug: 'mysql', color: '#4479A1' },
  { name: 'Pandas', slug: 'pandas', color: '#8EA2FF' },
  { name: 'NumPy', slug: 'numpy', color: '#4DABCF' },
  { name: 'Power BI', slug: 'powerbi', color: '#F2C811' },
  { name: 'GSAP', slug: 'greensock', color: '#88CE02' },
]

const MARQUEE_ROW_TWO = [
  { name: 'Git', slug: 'git', color: '#F05032' },
  { name: 'GitHub', slug: 'github', color: '#FFFFFF' },
  { name: 'VS Code', slug: 'vscode', color: '#38BDF8' },
  { name: 'Jupyter', slug: 'jupyter', color: '#F37626' },
  { name: 'Anaconda', slug: 'anaconda', color: '#44A833' },
  { name: 'SQLAlchemy', slug: 'sqlalchemy', color: '#D71F00' },
  { name: 'Excel', slug: 'excel', color: '#21A366' },
  { name: 'React', slug: 'react', color: '#61DAFB' },
  { name: 'C', slug: 'c', color: '#A8B9CC' },
  { name: 'Java', slug: 'openjdk', color: '#F58220' },
]

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] =
    useState<SkillCategoryId>('programming')

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    SKILL_CATEGORIES[0]

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  )

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-bg-primary py-14 sm:py-16 lg:py-20"
    >
      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={fadeUpVariant}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
            02 / Technical Stack
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            My technical arsenal across responsive web development, Python &amp; SQL
            analytics, BI reporting and AI/ML exploration.
          </p>
        </motion.div>
      </div>

      {/* Opposing Dual Horizontal Marquee Streams */}
      <div className="relative space-y-3.5 overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-linear-to-r from-bg-primary to-transparent sm:w-24 lg:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-linear-to-l from-bg-primary to-transparent sm:w-24 lg:w-32"
        />

        {/* Row 1 — Scrolling Left */}
        <div className="animate-marquee-left gap-3.5 px-3">
          {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((tech, idx) => (
            <div
              key={`r1-${tech.slug}-${idx}`}
              className="group flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#0d1017] px-5 py-3 transition-all duration-300 hover:border-accent/55 hover:bg-[#131822]"
            >
              <TechIcon
                slug={tech.slug}
                color={tech.color}
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-display text-sm font-semibold whitespace-nowrap text-white/95">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 — Scrolling Right */}
        <div className="animate-marquee-right gap-3.5 px-3">
          {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((tech, idx) => (
            <div
              key={`r2-${tech.slug}-${idx}`}
              className="group flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#0d1017] px-5 py-3 transition-all duration-300 hover:border-accent/55 hover:bg-[#131822]"
            >
              <TechIcon
                slug={tech.slug}
                color={tech.color}
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-display text-sm font-semibold whitespace-nowrap text-white/95">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Explorer & Count Badge */}
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onPointerMove={handleSpotlightMove}
                onClick={() => setActiveCategoryId(category.id)}
                className={
                  isActive
                    ? 'btn-orbit-border group inline-flex shrink-0 shadow-[0_0_24px_-8px_rgba(245,130,32,0.55)]'
                    : 'btn-spotlight group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0d1017] px-4 py-2 text-xs font-semibold text-text-secondary transition-all hover:-translate-y-[1px] hover:border-accent/50 hover:text-[#ffead1] active:scale-95 sm:text-sm'
                }
              >
                {isActive ? (
                  <span className="btn-spotlight inline-flex items-center gap-2 rounded-full bg-[#0c0f15]/95 px-4 py-2 text-xs font-semibold text-white sm:text-sm">
                    <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#f58220]" />
                    <Icon className="relative z-10 h-3.5 w-3.5 text-accent" />
                    <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                      {category.shortLabel}
                    </span>
                  </span>
                ) : (
                  <>
                    <Icon className="relative z-10 h-3.5 w-3.5 transition-colors group-hover:text-accent" />
                    <span className="relative z-10">{category.shortLabel}</span>
                  </>
                )}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="studio-card studio-card-hover flex items-start gap-3.5 rounded-2xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-bg-primary">
                  {skill.iconSlug ? (
                    <TechIcon
                      slug={skill.iconSlug}
                      color={activeCategory.accent}
                      className="h-5 w-5"
                    />
                  ) : (
                    <Sparkles className="h-4 w-4 text-accent" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{skill.name}</h3>
                    {skill.levelLabel && (
                      <span className="font-mono text-[10px] text-accent">
                        {skill.levelLabel}
                      </span>
                    )}
                  </div>
                  {skill.note && (
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {skill.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Summary Pill + Soft Skills */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <span className="rounded-full border border-white/10 bg-[#0d1017] px-4 py-1.5 font-mono text-[11px] tracking-widest text-text-secondary uppercase">
            {totalSkills} Listed Skills &amp; Workflows
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {SOFT_SKILLS.slice(0, 6).map((soft) => (
              <span
                key={soft}
                className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-text-secondary"
              >
                {soft}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
