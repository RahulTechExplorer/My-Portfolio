import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/personal'

interface FooterProps {
  onNavigate?: (href: string) => void
}

/**
 * Dramatic editorial obsidian footer finale featuring:
 * - 3-column metadata status header (Role / Open to Opportunities / Location)
 * - Colossal full-width RAHUL KUMAR display wordmark
 * - Clean direct email link, quick nav, socials & copyright bar
 */
export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(href)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-bg-primary pt-12 pb-28 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Metadata Bar */}
        <div className="grid grid-cols-1 gap-6 pb-8 text-xs sm:grid-cols-3 sm:items-start">
          <div className="space-y-1 font-mono text-text-secondary">
            <p className="text-white/90">// Web Development &amp; UI Motion</p>
            <p>Python, SQL &amp; Power BI Analytics</p>
            <p>AI / ML Exploration</p>
          </div>

          <div className="sm:text-center">
            <p className="font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
              Status
            </p>
            <p className="mt-1 inline-flex items-center gap-2 font-display text-sm font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              Open to Opportunities
            </p>
          </div>

          <div className="space-y-1 font-mono text-text-secondary sm:text-right">
            <p className="text-white/90">// Location</p>
            <p>{PERSONAL_INFO.location}</p>
            <p>B.Tech AI &amp; ML · 2022–2026</p>
          </div>
        </div>

        {/* Colossal Edge-to-Edge Editorial Wordmark */}
        <div className="my-4 overflow-hidden border-y border-white/10 py-5 text-center select-none sm:py-8">
          <p className="bg-linear-to-b from-white via-white/90 to-white/45 bg-clip-text font-display text-[clamp(2.25rem,11.2vw,10.5rem)] leading-[0.9] font-bold tracking-[-0.04em] text-transparent uppercase transition-all duration-500 hover:to-accent/70">
            Rahul Kumar
          </p>
        </div>

        {/* Direct Email + Quick Nav + Socials */}
        <div className="flex flex-col items-center justify-between gap-6 pt-6 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="font-mono text-[10px] tracking-[0.22em] text-text-secondary uppercase">
              Direct Contact
            </span>
            {PERSONAL_INFO.email ? (
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono text-sm font-semibold text-white underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
              >
                {PERSONAL_INFO.email}
              </a>
            ) : (
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-semibold text-white underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
              >
                Message on LinkedIn
              </a>
            )}
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="text-xs text-text-secondary transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/4 text-text-secondary transition-all hover:border-accent hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/4 text-text-secondary transition-all hover:border-accent hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            {PERSONAL_INFO.email && (
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/4 text-text-secondary transition-all hover:border-accent hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 font-mono text-[11px] text-white/40 sm:flex-row">
          <p>© 2026 Rahul Kumar. All Rights Reserved.</p>
          <p>{PERSONAL_INFO.tagline} · React · TypeScript · Tailwind · GSAP</p>
        </div>
      </div>
    </footer>
  )
}
