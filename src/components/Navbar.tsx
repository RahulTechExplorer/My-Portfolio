import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FolderKanban,
  Home,
  Mail,
  User,
} from 'lucide-react'
import { handleSpotlightMove } from '../utils/spotlight'
import { NAV_LINKS, PERSONAL_INFO } from '../data/personal'
import Dock, { type DockItemData } from './Dock'

interface NavbarProps {
  onNavigate?: (href: string) => void
  onOpenResume?: (sourceEl?: HTMLElement | null) => void
}

const NAV_ICONS: Record<string, React.ReactNode> = {
  home: <Home size="1em" strokeWidth={1.85} />,
  about: <User size="1em" strokeWidth={1.85} />,
  skills: <Code2 size="1em" strokeWidth={1.85} />,
  experience: <Briefcase size="1em" strokeWidth={1.85} />,
  projects: <FolderKanban size="1em" strokeWidth={1.85} />,
  certifications: <Award size="1em" strokeWidth={1.85} />,
  contact: <Mail size="1em" strokeWidth={1.85} />,
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState<string>('home')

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
    const syncTimer = window.setTimeout(updateActive, 350)

    return () => {
      window.clearTimeout(syncTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const navigateTo = useCallback(
    (href: string, id: string) => {
      setActiveId(id)
      if (onNavigate) {
        onNavigate(href)
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [onNavigate]
  )

  const items = useMemo<DockItemData[]>(() => {
    const navItems: DockItemData[] = NAV_LINKS.map((link) => {
      const icon = NAV_ICONS[link.id] ?? <Home size="1em" strokeWidth={1.85} />
      const active = activeId === link.id
      const onClick = () => navigateTo(link.href, link.id)

      if (link.id === 'contact') {
        return {
          icon,
          label: link.label,
          active,
          onClick,
          menu: [
            {
              label: 'Go to Contact',
              onClick,
            },
            { separator: true },
            {
              label: 'Send Email',
              icon: <Mail size={14} strokeWidth={1.8} />,
              onClick: () => {
                window.location.href = `mailto:${PERSONAL_INFO.email}`
              },
            },
            {
              label: 'LinkedIn',
              icon: <ExternalLink size={14} strokeWidth={1.8} />,
              onClick: () => {
                window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer')
              },
            },
            {
              label: 'GitHub',
              icon: <ExternalLink size={14} strokeWidth={1.8} />,
              onClick: () => {
                window.open(PERSONAL_INFO.github, '_blank', 'noopener,noreferrer')
              },
            },
          ],
        }
      }

      return {
        icon,
        label: link.label,
        active,
        onClick,
      }
    })

    return navItems
  }, [activeId, navigateTo])

  return (
    <>
      {/* Full-width Smoked Frosted Glass Top Navbar (prevents content overlap) */}
      <header className="fixed top-0 right-0 left-0 z-50 bg-[#06070a]/72 pt-[env(safe-area-inset-top)] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.95)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[68px] sm:px-8 md:pr-11 lg:px-10 lg:pr-12">
          {/* RK Monogram Logo + Rahul Kumar Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('#home', 'home')
            }}
            className="inline-flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90"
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

          {/* Let's Connect CTA — orbiting amber rim light + cursor spotlight hover */}
          <a
            href="#contact"
            onPointerMove={handleSpotlightMove}
            onClick={(e) => {
              e.preventDefault()
              navigateTo('#contact', 'contact')
            }}
            className="btn-orbit-border group inline-flex shrink-0 shadow-[0_0_24px_-8px_rgba(245,130,32,0.5)]"
          >
            <span className="btn-spotlight inline-flex items-center gap-1.5 rounded-full bg-[#0c0f15]/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white sm:px-5 sm:py-2 sm:text-[13px]">
              <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#f58220] transition-transform duration-250 group-hover:scale-125 group-hover:shadow-[0_0_12px_2px_rgba(255,156,66,0.9)]" />
              <span className="relative z-10 transition-colors duration-250 group-hover:text-[#ffead1]">
                Let&apos;s Connect
              </span>
              <ArrowUpRight className="relative z-10 h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-250 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#ffc98e]" />
            </span>
          </a>
        </div>
      </header>

      <Dock
        items={items}
        position="bottom"
        theme="dark"
        baseItemSize={48}
        magnification={68}
        distance={180}
        panelHeight={64}
        gap={8}
        roundness={0.55}
        spring={{ mass: 0.1, stiffness: 160, damping: 13 }}
        bounce={true}
        tiles={true}
        showLabels={true}
        showIndicators={true}
        showBadges={true}
        badgeColor="#f58220"
        accentColor="#f58220"
        className="z-50"
        style={{
          position: 'fixed',
          bottom: 16,
          zIndex: 50,
        }}
      />
    </>
  )
}
