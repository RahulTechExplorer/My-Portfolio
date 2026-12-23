import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Briefcase, Calendar, MapPin } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'
import { fadeUpVariant } from '../animations/motionVariants'
import { EXPERIENCE_ITEMS } from '../data/experience'

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineProgressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const timelineEl = timelineRef.current
    const progressEl = lineProgressRef.current
    if (!timelineEl || !progressEl) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineEl,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.7,
          },
        }
      )
    }, timelineRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="relative bg-[#050608] py-14 sm:py-16 lg:py-20">
      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#F58220] uppercase">
            04 / Journey
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Experience &amp; Practice
          </h2>
          <p className="mt-3 text-sm text-[#a1a9b8] sm:text-base">
            Internships and structured hands-on academic experience across applied AI,
            data analytics and modern web development.
          </p>
        </motion.div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-white/10 sm:left-5 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-animated orange rail */}
          <div
            ref={lineProgressRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] origin-top bg-gradient-to-b from-[#F58220] via-[#ffae66] to-[#F58220] shadow-[0_0_12px_rgba(245,130,32,0.5)] sm:left-5 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {EXPERIENCE_ITEMS.map((item, index) => {
              const isLeft = index % 2 === 0
              const Icon = item.type === 'Internship' ? Briefcase : BookOpen

              return (
                <motion.div
                  key={item.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUpVariant}
                  custom={index * 0.6}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#F58220] bg-[#050608] text-[#F58220] shadow-[0_0_22px_rgba(245,130,32,0.38)] sm:left-5 sm:h-10 sm:w-10 md:left-1/2"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Card wrapper positioned alternating on desktop */}
                  <div
                    className={`pl-11 sm:pl-14 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-8'
                        : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#F58220]/35 bg-[#F58220]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#ffae66]">
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#AAB6C8]">
                          <Calendar className="h-3.5 w-3.5 text-[#F58220]" />
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#ffae66]/90">
                        {item.organization}
                      </p>

                      {item.location && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#AAB6C8]">
                          <MapPin className="h-3.5 w-3.5 text-[#F58220]" />
                          {item.location}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#AAB6C8]">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-[#101827]/75 px-2.5 py-1 font-mono text-[11px] text-[#AAB6C8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
