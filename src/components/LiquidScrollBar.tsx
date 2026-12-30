import React, { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../animations/gsapConfig'

interface LiquidScrollBarProps {
  onSeekProgress?: (progress: number) => void
}

/**
 * Custom molten-amber liquid hourglass scrollbar inspired by the reference design:
 * - Recessed dark obsidian pill track along the right edge (tablet/desktop)
 * - Sculpted glowing hourglass thumb with white-hot core + pinched waist
 * - Subtle trailing ember sparks and bottom crescent indicator
 * - Supports click-on-track and smooth pointer dragging
 */
export const LiquidScrollBar: React.FC<LiquidScrollBarProps> = ({
  onSeekProgress,
}) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbWrapRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const lastScrollYRef = useRef(0)
  const velocityRef = useRef(0)
  const [visible, setVisible] = useState(true)

  const getMaxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  const seekToClientY = useCallback(
    (clientY: number) => {
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const usable = Math.max(1, rect.height)
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / usable))
      if (onSeekProgress) {
        onSeekProgress(ratio)
      } else {
        window.scrollTo({ top: ratio * getMaxScroll(), behavior: 'auto' })
      }
    },
    [onSeekProgress]
  )

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let rafId = 0

    const update = () => {
      const maxScroll = getMaxScroll()
      const scrollY = window.scrollY
      const hasOverflow = maxScroll > 40
      setVisible((prev) => (prev === hasOverflow ? prev : hasOverflow))

      const track = trackRef.current
      const thumb = thumbWrapRef.current
      if (track && thumb && hasOverflow) {
        const trackH = track.clientHeight
        const thumbH = Math.max(88, Math.min(132, trackH * 0.17))
        const travel = Math.max(0, trackH - thumbH)
        const progress = Math.max(0, Math.min(1, scrollY / maxScroll))
        const y = progress * travel

        const delta = scrollY - lastScrollYRef.current
        lastScrollYRef.current = scrollY
        velocityRef.current += (Math.min(Math.abs(delta), 80) - velocityRef.current) * 0.2
        const stretch = reduced ? 1 : 1 + (velocityRef.current / 80) * 0.14
        const pinch = reduced ? 1 : 1 - (velocityRef.current / 80) * 0.08

        thumb.style.height = `${thumbH}px`
        thumb.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${pinch.toFixed(3)}, ${stretch.toFixed(3)})`
      }

      rafId = requestAnimationFrame(update)
    }

    lastScrollYRef.current = window.scrollY
    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [])

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return
      e.preventDefault()
      seekToClientY(e.clientY)
    }
    const onPointerUp = () => {
      draggingRef.current = false
      document.body.style.userSelect = ''
    }

    window.addEventListener('pointermove', onPointerMove, { passive: false })
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [seekToClientY])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="fixed top-[5.25rem] right-2.5 bottom-5 z-[60] hidden w-[18px] flex-col items-center md:flex lg:right-3"
    >
      {/* Recessed obsidian channel */}
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          draggingRef.current = true
          document.body.style.userSelect = 'none'
          seekToClientY(e.clientY)
        }}
        className="relative h-full w-[12px] cursor-pointer rounded-full border border-white/14 bg-[#07090e]/85 shadow-[inset_0_0_10px_rgba(0,0,0,0.9),0_0_16px_rgba(0,0,0,0.5)] backdrop-blur-xs"
      >
        {/* Subtle inner vertical core line */}
        <div className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-transparent via-accent/20 to-transparent" />

        {/* Molten glowing hourglass thumb */}
        <div
          ref={thumbWrapRef}
          className="pointer-events-none absolute top-0 left-1/2 w-[16px] -translate-x-1/2 will-change-transform"
          style={{ height: 112 }}
        >
          {/* Ambient radiant orange aura behind the liquid capsule */}
          <div
            className="absolute -inset-x-2 -inset-y-1 rounded-full opacity-80 blur-md"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,156,66,0.75) 0%, rgba(245,130,32,0.35) 55%, transparent 80%)',
            }}
          />

          {/* Sculpted SVG hourglass glass thumb */}
          <svg
            viewBox="0 0 24 120"
            preserveAspectRatio="none"
            className="relative h-full w-full overflow-visible"
            style={{
              filter:
                'drop-shadow(0 0 6px rgba(255,168,76,0.95)) drop-shadow(0 0 14px rgba(245,130,32,0.65))',
            }}
          >
            <defs>
              <linearGradient id="sb-liquid-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF6E5" />
                <stop offset="16%" stopColor="#FF9C42" />
                <stop offset="50%" stopColor="#D9690C" />
                <stop offset="84%" stopColor="#FF9C42" />
                <stop offset="100%" stopColor="#FFF6E5" />
              </linearGradient>
              <linearGradient id="sb-liquid-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFE0B5" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F58220" />
              </linearGradient>
            </defs>

            {/* Outer liquid hourglass body (bulbous top & bottom, graceful pinched waist) */}
            <path
              d="M 12 3 C 19 3, 21 10, 21 19 C 21 34, 15.6 46, 15.6 60 C 15.6 74, 21 86, 21 101 C 21 110, 19 117, 12 117 C 5 117, 3 110, 3 101 C 3 86, 8.4 74, 8.4 60 C 8.4 46, 3 34, 3 19 C 3 10, 5 3, 12 3 Z"
              fill="url(#sb-liquid-fill)"
              fillOpacity="0.42"
              stroke="url(#sb-liquid-rim)"
              strokeWidth="1.9"
            />

            {/* Bright molten inner core */}
            <path
              d="M 12 10 C 15.5 10, 16.5 14, 16.5 20 C 16.5 32, 13.4 46, 13.4 60 C 13.4 74, 16.5 88, 16.5 100 C 16.5 106, 15.5 110, 12 110 C 8.5 110, 7.5 106, 7.5 100 C 7.5 88, 10.6 74, 10.6 60 C 10.6 46, 7.5 32, 7.5 20 C 7.5 14, 8.5 10, 12 10 Z"
              fill="url(#sb-liquid-fill)"
              fillOpacity="0.28"
            />

            {/* Glowing specular beads at top and bottom bulbs */}
            <ellipse cx="12" cy="12" rx="4.2" ry="3.2" fill="#FFF7E8" opacity="0.95" />
            <ellipse cx="12" cy="108" rx="4.2" ry="3.2" fill="#FFF7E8" opacity="0.92" />
          </svg>

          {/* Tiny trailing golden ember sparks */}
          <span className="absolute -bottom-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#ffae66] opacity-85 shadow-[0_0_6px_#f58220]" />
          <span className="absolute -bottom-5.5 left-[38%] h-0.5 w-0.5 rounded-full bg-accent opacity-70" />
          <span className="absolute -bottom-8 left-[62%] h-0.5 w-0.5 rounded-full bg-[#ffd6ad] opacity-55" />
        </div>
      </div>

      {/* Bottom glowing orange crescent anchor (matches reference bottom cap) */}
      <span className="pointer-events-none mt-1.5 h-2 w-3 rounded-b-full border-b-2 border-accent/90 shadow-[0_2px_8px_rgba(245,130,32,0.8)]" />
    </div>
  )
}
