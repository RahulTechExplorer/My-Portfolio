import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import {
  BarChart3,
  BrainCircuit,
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { EASE_PREMIUM, fadeUpVariant } from '../animations/motionVariants'
import { PERSONAL_INFO } from '../data/personal'

type ConsoleTab = 'identity' | 'focus' | 'education'

interface AnimatedCounterProps {
  value: number
  suffix: string
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const start = performance.now()
    let rafId = 0

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

const CONSOLE_TABS: { id: ConsoleTab; label: string }[] = [
  { id: 'identity', label: 'identity.ts' },
  { id: 'focus', label: 'focus.json' },
  { id: 'education', label: 'academic.md' },
]

const PILLAR_ICONS = {
  'web-dev': Code2,
  'data-analytics': BarChart3,
  'ai-ml': BrainCircuit,
} as const

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('identity')

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#07080b] py-14 sm:py-16 lg:py-20"
    >
      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Creative Interactive Developer Identity Console (replaces duplicate photo) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={fadeUpVariant}
            className="relative min-w-0 lg:col-span-5"
          >
            {/* Subtle ambient orange/slate glow behind console */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-4xl bg-linear-to-tr from-accent/14 via-transparent to-sky-400/8 blur-2xl"
            />

            <div className="studio-card group relative overflow-hidden rounded-3xl shadow-2xl shadow-black/75 transition-colors duration-300 hover:border-accent/40">
              {/* Top window chrome + interactive tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0b0e15] px-3 py-2.5 sm:px-4 sm:py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>

                <div
                  role="tablist"
                  aria-label="Developer profile console tabs"
                  className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto"
                >
                  {CONSOLE_TABS.map((tab) => {
                    const isActive = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative rounded-lg px-2.5 py-1 font-mono text-[10px] font-medium transition-colors sm:text-[11px] ${
                          isActive
                            ? 'text-bg-primary'
                            : 'text-text-secondary hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="about-console-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-accent"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Console Body */}
              <div className="relative min-h-65 overflow-x-auto bg-[#06080c] p-4 sm:min-h-75 sm:p-6">
                {/* Subtle faint grid inside terminal */}
                <div
                  aria-hidden="true"
                  className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25"
                />

                <AnimatePresence mode="wait">
                  {activeTab === 'identity' && (
                    <motion.div
                      key="identity"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                      className="relative font-mono text-[11px] leading-[1.85] wrap-break-word sm:text-[13px] sm:leading-[1.9]"
                    >
                      <p className="text-white/40">{'// Authentic early-career profile'}</p>
                      <p>
                        <span className="text-[#c084fc]">const</span>{' '}
                        <span className="text-sky-300">rahul</span>{' '}
                        <span className="text-white/60">=</span>{' '}
                        <span className="text-white/75">{'{'}</span>
                      </p>
                      <div className="pl-4">
                        <p>
                          <span className="text-text-secondary">name:</span>{' '}
                          <span className="text-[#ffae66]">&quot;Rahul Kumar&quot;</span>
                          <span className="text-white/50">,</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">base:</span>{' '}
                          <span className="text-[#ffae66]">&quot;Hyderabad, India&quot;</span>
                          <span className="text-white/50">,</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">focus:</span>{' '}
                          <span className="text-white/70">[</span>
                          <span className="text-emerald-300">&quot;Web&quot;</span>
                          <span className="text-white/50">, </span>
                          <span className="text-emerald-300">&quot;Python&quot;</span>
                          <span className="text-white/50">, </span>
                          <span className="text-emerald-300">&quot;Data&quot;</span>
                          <span className="text-white/50">, </span>
                          <span className="text-emerald-300">&quot;AI/ML&quot;</span>
                          <span className="text-white/70">],</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">degree:</span>{' '}
                          <span className="text-[#ffae66]">&quot;B.Tech AI &amp; ML&quot;</span>
                          <span className="text-white/50">,</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">batch:</span>{' '}
                          <span className="text-sky-300">&quot;2022–2026&quot;</span>
                          <span className="text-white/50">,</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">cgpa:</span>{' '}
                          <span className="text-accent font-semibold">7.58</span>
                          <span className="text-white/50">,</span>
                        </p>
                        <p>
                          <span className="text-text-secondary">openToWork:</span>{' '}
                          <span className="text-emerald-400">true</span>
                        </p>
                      </div>
                      <p className="text-white/75">{'};'}</p>
                      <p className="mt-2 flex items-center gap-2 text-[11px] text-white/45">
                        <Terminal className="h-3.5 w-3.5 text-accent" />
                        <span>rahul.build() → learning &amp; shipping</span>
                        <span className="inline-block h-3.5 w-1.5 animate-pulse bg-accent" />
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'focus' && (
                    <motion.div
                      key="focus"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                      className="relative space-y-3"
                    >
                      {PERSONAL_INFO.aboutPillars.map((pillar) => {
                        const Icon = PILLAR_ICONS[pillar.id]
                        return (
                          <div
                            key={pillar.id}
                            className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/3 p-3.5 transition-colors hover:border-accent/40"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-display text-sm font-bold text-white">
                                {pillar.title}
                              </h3>
                              <p className="mt-0.5 text-xs leading-snug text-text-secondary">
                                {pillar.description}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {pillar.highlights.map((h) => (
                                  <span
                                    key={h}
                                    className="rounded-md border border-white/10 bg-bg-primary px-2 py-0.5 font-mono text-[10px] text-[#ffae66]"
                                  >
                                    {h}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </motion.div>
                  )}

                  {activeTab === 'education' && (
                    <motion.div
                      key="education"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                      className="relative space-y-4"
                    >
                      <div className="rounded-2xl border border-accent/30 bg-accent/7 p-4">
                        <div className="flex items-center gap-2.5">
                          <GraduationCap className="h-5 w-5 text-accent" />
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#ffae66] uppercase">
                            Undergraduate Degree
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-base font-bold text-white">
                          {PERSONAL_INFO.education.institution}
                        </h3>
                        <p className="mt-1 text-xs text-text-secondary">
                          {PERSONAL_INFO.education.degree} —{' '}
                          {PERSONAL_INFO.education.branch}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px]">
                          <span className="rounded-full border border-white/10 bg-bg-primary px-2.5 py-1 text-white/90">
                            {PERSONAL_INFO.education.period}
                          </span>
                          <span className="rounded-full border border-accent/40 bg-bg-primary px-2.5 py-1 font-semibold text-[#ffae66]">
                            CGPA {PERSONAL_INFO.education.cgpa}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {[
                          { label: 'National Expo', value: 'IGNITE-2K25' },
                          { label: 'Club Leadership', value: 'MATHnify President' },
                          { label: 'Community', value: 'MLSA Ambassador' },
                          { label: 'English', value: 'EF SET C2' },
                        ].map((badge) => (
                          <div
                            key={badge.label}
                            className="rounded-xl border border-white/10 bg-white/3 px-3.5 py-2.5"
                          >
                            <p className="font-mono text-[9px] tracking-widest text-text-secondary uppercase">
                              {badge.label}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold text-white">
                              {badge.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Console Footer Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0b0e15] px-4 py-2.5 font-mono text-[10px]">
                <span className="inline-flex items-center gap-2 font-semibold tracking-wider text-white uppercase">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Open to Opportunities
                </span>
                <span className="inline-flex items-center gap-1 text-text-secondary">
                  <MapPin className="h-3 w-3 text-accent" />
                  Hyderabad · 2026
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Identity Copy + Pillar Strip + Stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={fadeUpVariant}
            custom={1}
            className="min-w-0 lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              01 / Beyond the Code
            </span>

            <h2 className="mt-3 font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              Hello, I&apos;m <br />
              <span className="orange-text-gradient">Rahul Kumar</span>
            </h2>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-text-secondary sm:text-base">
              {PERSONAL_INFO.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* 3-Column Clean Expertise Strip */}
            <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
              {PERSONAL_INFO.aboutPillars.map((pillar) => (
                <div key={pillar.id}>
                  <h3 className="font-display text-base font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                    {pillar.highlights[0]}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact Verified Stats */}
            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-white sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight font-semibold text-accent sm:text-xs">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 hidden font-mono text-[10px] text-text-secondary sm:block">
                    {stat.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Subtle inline degree summary */}
            <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-text-secondary">
              <GraduationCap className="h-3.5 w-3.5 text-accent" />
              <span className="text-white/90">{PERSONAL_INFO.education.institution}</span>
              <span className="text-white/30">·</span>
              <span>B.Tech AI &amp; ML ({PERSONAL_INFO.education.period})</span>
              <span className="text-white/30">·</span>
              <span className="font-semibold text-[#ffae66]">
                CGPA {PERSONAL_INFO.education.cgpa}
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
