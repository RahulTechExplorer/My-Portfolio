import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { handleSpotlightMove } from '../utils/spotlight'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { fadeUpVariant } from '../animations/motionVariants'
import { PERSONAL_INFO } from '../data/personal'

export const Contact: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [draftOpened, setDraftOpened] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API may be unavailable in some contexts
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!PERSONAL_INFO.email) {
      window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer')
      setDraftOpened(true)
      return
    }
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    const bodyLines = [
      `Hi Rahul,`,
      ``,
      message.trim(),
      ``,
      `—`,
      `Name: ${name.trim()}`,
      `Reply Email: ${email.trim()}`,
    ]
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`

    // Open the user's native email client transparently (no fake backend submission)
    window.location.href = mailtoUrl
    setDraftOpened(true)
  }

  return (
    <section id="contact" className="relative bg-[#07080b] py-14 sm:py-16 lg:py-20">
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
            07 / Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Have an Idea? Let&apos;s Build Something.
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            I&apos;m always interested in connecting with people, exploring innovative
            ideas and building meaningful technology solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={fadeUpVariant}
            className="min-w-0 space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm text-[#AAB6C8]">
                Reach out for internships, entry-level roles, collaborations or a quick
                conversation about web development, data and AI.
              </p>

              <div className="mt-6 space-y-4">
                {PERSONAL_INFO.email && (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101827]/70 p-4">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="flex min-w-0 items-center gap-3.5 text-sm text-white transition-colors hover:text-[#ffae66]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="truncate font-mono text-xs sm:text-sm">
                        {PERSONAL_INFO.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onPointerMove={handleSpotlightMove}
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="btn-spotlight group flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#AAB6C8] transition-all hover:-translate-y-[1px] hover:border-accent/55 hover:text-[#ffead1] active:scale-95"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#101827]/70 p-4 text-sm text-white transition-colors hover:border-accent/40 hover:text-[#ffae66]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs sm:text-sm">
                    {PERSONAL_INFO.phone}
                  </span>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#101827]/70 p-4 text-sm text-[#AAB6C8]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[120px] flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#101827]/70 px-4 py-3 text-sm font-semibold text-white transition-all hover:border-accent/50 hover:text-[#ffae66]"
                >
                  <Linkedin className="h-4 w-4 text-accent" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[120px] flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#101827]/70 px-4 py-3 text-sm font-semibold text-white transition-all hover:border-accent/50 hover:text-[#ffae66]"
                >
                  <Github className="h-4 w-4 text-accent" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Mailto-powered Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={fadeUpVariant}
            custom={1}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#AAB6C8] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-white/10 bg-[#101827]/80 px-4 py-3.5 text-base text-white placeholder-[#AAB6C8]/45 transition-colors focus:border-accent focus:outline-hidden sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#AAB6C8] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-[#101827]/80 px-4 py-3.5 text-base text-white placeholder-[#AAB6C8]/45 transition-colors focus:border-accent focus:outline-hidden sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#AAB6C8] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Opportunity, collaboration, or project inquiry"
                  className="w-full rounded-2xl border border-white/10 bg-[#101827]/80 px-4 py-3.5 text-base text-white placeholder-[#AAB6C8]/45 transition-colors focus:border-accent focus:outline-hidden sm:text-sm"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#AAB6C8] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your idea, role or project..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#101827]/80 px-4 py-3.5 text-base text-white placeholder-[#AAB6C8]/45 transition-colors focus:border-accent focus:outline-hidden sm:text-sm"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  onPointerMove={handleSpotlightMove}
                  className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_24px_-8px_rgba(245,130,32,0.55)]"
                >
                  <span className="btn-spotlight inline-flex items-center justify-center gap-2 rounded-full bg-[#0c0f15]/95 px-7 py-3 text-sm font-bold text-white">
                    <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#f58220] transition-transform duration-250 group-hover:scale-125 group-hover:shadow-[0_0_12px_2px_rgba(255,156,66,0.9)]" />
                    <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                      {PERSONAL_INFO.email ? 'Compose Email' : 'Connect on LinkedIn'}
                    </span>
                    <Send className="relative z-10 h-4 w-4 text-accent transition-transform duration-250 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#ffc98e]" />
                  </span>
                </button>

                <p className="text-xs leading-relaxed text-[#AAB6C8]">
                  {PERSONAL_INFO.email
                    ? 'Opens a pre-filled draft in your email app (no server storage).'
                    : 'Direct email hidden — opens LinkedIn so you can message Rahul directly.'}
                </p>
              </div>

              {draftOpened && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-accent/35 bg-accent/10 px-4 py-3 text-xs leading-relaxed text-[#ffd7b3]"
                >
                  {PERSONAL_INFO.email ? (
                    <>
                      Your email client should open with a pre-filled draft to{' '}
                      <strong className="text-white">{PERSONAL_INFO.email}</strong>.
                      If it didn&apos;t launch automatically, use the copy button on
                      the left to send directly.
                    </>
                  ) : (
                    <>
                      Opened LinkedIn in a new tab so you can reach Rahul directly
                      without exposing a personal email publicly.
                    </>
                  )}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
