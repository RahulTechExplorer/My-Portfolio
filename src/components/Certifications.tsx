import React from 'react'
import { motion } from 'framer-motion'
import { Award, BarChart3, BrainCircuit, Code2, Database } from 'lucide-react'
import { fadeUpVariant, staggerContainerVariant } from '../animations/motionVariants'
import { CERTIFICATIONS, type CertificationItem } from '../data/credentials'

const DOMAIN_META: Record<
  CertificationItem['domain'],
  { Icon: React.ElementType; color: string; bg: string }
> = {
  'Data & SQL': {
    Icon: Database,
    color: 'text-sky-300',
    bg: 'border-sky-400/30 bg-sky-400/10',
  },
  'BI & Analytics': {
    Icon: BarChart3,
    color: 'text-amber-300',
    bg: 'border-amber-400/30 bg-amber-400/10',
  },
  Python: {
    Icon: Code2,
    color: 'text-[#ffae66]',
    bg: 'border-[#F58220]/30 bg-[#F58220]/10',
  },
  'AI & GenAI': {
    Icon: BrainCircuit,
    color: 'text-emerald-300',
    bg: 'border-emerald-400/30 bg-emerald-400/10',
  },
}

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative bg-[#07080b] py-14 sm:py-16 lg:py-20">
      <div className="section-divider mx-auto mb-12 max-w-6xl opacity-65" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#F58220] uppercase">
            05 / Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Certifications &amp; Learning
          </h2>
          <p className="mt-3 text-sm text-[#a1a9b8] sm:text-base">
            Structured learning across SQL, Python, Power BI, Data Analytics and
            Generative AI.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainerVariant}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {CERTIFICATIONS.map((cert) => {
            const meta = DOMAIN_META[cert.domain]
            const Icon = meta.Icon
            return (
              <motion.article
                key={cert.id}
                variants={fadeUpVariant}
                whileHover={{ y: -5 }}
                className="group glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.bg} ${meta.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <Award className="h-4 w-4 text-white/20 transition-colors group-hover:text-[#F58220]" />
                  </div>

                  <span className="mt-4 block font-mono text-[10px] tracking-[0.18em] text-[#AAB6C8] uppercase">
                    {cert.domain}
                  </span>
                  <h3 className="mt-1.5 font-display text-base leading-snug font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#ffae66]">
                    {cert.issuer}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#AAB6C8]">
                  {cert.focus}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
