import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/personal'

interface NavbarProps {
  onNavigate?: (href: string) => void
  onOpenResume?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      rafId = 0
      const probeY = Math.min(280, Math.max(120, window.innerHeight * 0.32))
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )
      const nearPageBottom =
        docHeight > window.innerHeight + 60 &&
        window.innerHeight + window.scrollY >= docHeight - 16

      if (nearPageBottom) {
        const lastId = NAV_LINKS[NAV_LINKS.length - 1].id
        setActiveId((prev) => (prev === lastId ? prev : lastId))
        return
      }

      let currentId: string = NAV_LINKS[0].id
      for (const link of NAV_LINKS) {
        const sec = document.getElementById(link.id)
        if (!sec) continue
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probeY) {
          currentId = link.id
        } else {
          break
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId))
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    // Re-sync shortly after initial render / GSAP pin spacer measurement
    const syncTimer = window.setTimeout(updateActive, 350)

    return () => {
      window.clearTimeout(syncTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileOpen])

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    e.preventDefault()
    setActiveId(id)
    setMobileOpen(false)
    if (onNavigate) {
      onNavigate(href)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#06070a]/88 py-3 backdrop-blur-xl'
            : 'bg-linear-to-b from-bg-primary/85 to-transparent py-4.5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 md:pr-10 lg:px-10 lg:pr-12">
          {/* Reference RK Monogram Logo + Rahul Kumar Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
            aria-label="Rahul Kumar Home"
          >
            <svg
              viewBox="0 0 40 32"
              fill="none"
              aria-hidden="true"
              className="h-7 w-auto shrink-0 sm:h-8"
            >
              <defs>
                <linearGradient id="nav-rk-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFC17E" />
                  <stop offset="50%" stopColor="#F58220" />
                  <stop offset="100%" stopColor="#D9690C" />
                </linearGradient>
              </defs>
              {/* Crisp interlocking geometric RK monogram */}
              <path
                d="M4 28V4H13.5C18.2 4 21 6.7 21 11C21 14.3 19.2 16.6 16.1 17.5L23.5 28M8.5 14.8H13.3C15.7 14.8 17 13.4 17 11.1C17 8.8 15.7 7.6 13.3 7.6H8.5"
                stroke="url(#nav-rk-grad)"
                strokeWidth="3.3"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M25 4V28M36 4L25.5 16L36.5 28"
                stroke="url(#nav-rk-grad)"
                strokeWidth="3.3"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              <span className="text-white">Rahul </span>
              <span className="bg-linear-to-r from-[#ffaa52] to-[#f58220] bg-clip-text text-transparent">
                Kumar
              </span>
            </span>
          </a>

          {/* Clean Centered Links with Active Glowing Orange Underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.id)}
                  className={`relative py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-linear-to-r from-[#ff9c42] via-[#f58220] to-[#ff9c42] shadow-[0_0_12px_rgba(245,130,32,0.85)]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right Pill CTA matching reference ("Let's Talk ↗") */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className="group hidden items-center gap-1.5 rounded-full border border-accent/60 bg-accent/8 px-5 py-2 text-[13px] font-medium tracking-wide text-white shadow-[0_0_24px_-8px_rgba(245,130,32,0.45)] backdrop-blur-md transition-all duration-250 hover:border-accent hover:bg-accent hover:text-bg-primary sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-colors group-hover:text-bg-primary" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 h-[100dvh] overflow-y-auto bg-bg-primary/96 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="flex min-h-full flex-col justify-between px-6 pt-24 pb-8"
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.id)}
                    className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold transition-colors ${
                      activeId === link.id
                        ? 'text-accent'
                        : 'text-white hover:text-accent'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-white/40">
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenResume?.()
                  }}
                  className="flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-bg-primary transition-colors hover:bg-accent"
                >
                  View Resume
                </button>
                {PERSONAL_INFO.email && (
                  <p className="text-center font-mono text-xs text-text-secondary">
                    {PERSONAL_INFO.email}
                  </p>
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
