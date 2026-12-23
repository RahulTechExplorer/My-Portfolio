import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Globe, Sparkles, Trophy, Users } from 'lucide-react'
import { fadeUpVariant, staggerContainerVariant } from '../animations/motionVariants'
import { ACHIEVEMENTS } from '../data/credentials'

const ICON_MAP = {
  trophy: Trophy,
  users: Users,
  sparkles: Sparkles,
  briefcase: Briefcase,
  globe: Globe,
} as const

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="relative bg-[#050608] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#F58220] uppercase">
            06 / Recognition &amp; Impact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements &amp; Leadership
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainerVariant}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon]
            const isHero = idx === 0
            return (
              <motion.article
                key={item.id}
                variants={fadeUpVariant}
                whileHover={{ y: -5 }}
                className={`group glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  isHero ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full blur-3xl ${
                    isHero ? 'bg-[#F58220]/20' : 'bg-[#F58220]/8'
                  }`}
                />
                <div className="relative flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F58220]/35 bg-[#F58220]/15 text-[#F58220] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-[#F58220]/35 bg-[#F58220]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#ffae66]">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="relative mt-1 font-mono text-xs tracking-wide text-[#F58220]/90 uppercase">
                  {item.subtitle}
                </p>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-[#AAB6C8] sm:text-base">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
