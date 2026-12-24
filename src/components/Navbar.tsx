import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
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
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean) as HTMLElement[]
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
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
            ? 'border-b border-white/10 bg-bg-primary/80 py-3 backdrop-blur-xl'
            : 'bg-linear-to-b from-bg-primary/75 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Minimal Editorial Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="font-display text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-85"
            aria-label="Rahul Kumar Home"
          >
            rahul<span className="text-accent">.</span>
          </a>

          {/* Clean Centered Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.id)}
                  className={`relative text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right Pill CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className="hidden items-center rounded-full border border-white/20 bg-white/6 px-5 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-250 hover:border-accent hover:bg-accent hover:text-bg-primary sm:inline-flex"
            >
              Hire Me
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
