import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FolderKanban,
  Home,
  Mail,
  User,
} from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/personal'
import Dock, { type DockItemData } from './Dock'

interface NavbarProps {
  onNavigate?: (href: string) => void
  onOpenResume?: () => void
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
  )
}
