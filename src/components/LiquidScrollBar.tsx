import React, { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../animations/gsapConfig'

interface LiquidScrollBarProps {
  onSeekProgress?: (progress: number) => void
}

const BUBBLES = [
  { id: 1, size: 6.5, bottom: '18%', left: '50%', duration: '5.6s', delay: '0s', opacity: 0.9 },
  { id: 2, size: 5.5, bottom: '46%', left: '48%', duration: '6.8s', delay: '-2.1s', opacity: 0.85 },
  { id: 3, size: 2.5, bottom: '10%', left: '42%', duration: '4.4s', delay: '-0.8s', opacity: 0.65 },
  { id: 4, size: 2, bottom: '28%', left: '56%', duration: '4.9s', delay: '-3.2s', opacity: 0.6 },
  { id: 5, size: 2.2, bottom: '36%', left: '44%', duration: '5.2s', delay: '-1.5s', opacity: 0.65 },
  { id: 6, size: 2, bottom: '60%', left: '52%', duration: '4.6s', delay: '-2.7s', opacity: 0.6 },
]

/**
 * Glass tube liquid-fill scrollbar:
 * - Empty translucent obsidian glass capsule with top dome specular highlight
 * - Warm amber/golden liquid fills from the bottom up as you scroll down
 * - Animated glowing meniscus wave crest that reacts to scroll velocity
 * - Subtle rising bubbles inside the liquid + warm glowing bottom curve
 * - Supports click-on-track and smooth pointer dragging
 */
export const LiquidScrollBar: React.FC<LiquidScrollBarProps> = ({
  onSeekProgress,
}) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<SVGPathElement>(null)
  const draggingRef = useRef(false)
  const lastScrollYRef = useRef(0)
  const velocityRef = useRef(0)
  const phaseRef = useRef(0)
  const smoothProgressRef = useRef(0)
  const [visible, setVisible] = useState(true)

  const getMaxScroll = () =>
    Math.max(
      0,
      Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) -
        window.innerHeight
    )

  const seekToClientY = useCallback(
    (clientY: number) => {
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const usable = Math.max(1, rect.height)
      // Bottom = 100% filled (max scroll), Top = 0% empty (top of page)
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

      const fill = fillRef.current
      const wave = waveRef.current
      if (fill && hasOverflow) {
        const rawProgress = scrollY / maxScroll
        const targetProgress =
          scrollY <= 4 ? 0 : scrollY >= maxScroll - 8 ? 1 : Math.max(0, Math.min(1, rawProgress))

        if (reduced || Math.abs(targetProgress - smoothProgressRef.current) < 0.002) {
          smoothProgressRef.current = targetProgress
        } else {
          smoothProgressRef.current +=
            (targetProgress - smoothProgressRef.current) * 0.22
        }

        const delta = scrollY - lastScrollYRef.current
        lastScrollYRef.current = scrollY
        velocityRef.current +=
          (Math.min(Math.abs(delta), 70) - velocityRef.current) * 0.15

        const pct = smoothProgressRef.current * 100
        fill.style.height = `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`
        fill.style.opacity = pct <= 0.2 ? '0' : '1'

        if (wave) {
          phaseRef.current += reduced ? 0 : 0.055 + (velocityRef.current / 70) * 0.14
          const amp = reduced ? 1.8 : 2.8 + (velocityRef.current / 70) * 4.5
          const leftY = 8 + Math.sin(phaseRef.current) * amp
          const midY = 8 + Math.sin(phaseRef.current + 1.8) * (amp * 0.85)
          const rightY = 8 - Math.sin(phaseRef.current + 0.6) * amp
          wave.setAttribute(
            'd',
            `M 0 ${leftY.toFixed(1)} Q 10 ${midY.toFixed(1)} 20 ${rightY.toFixed(1)} L 20 18 L 0 18 Z`
          )
        }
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
      className="fixed top-[5.25rem] right-2.5 bottom-6 z-[60] hidden w-[20px] flex-col items-center md:flex lg:right-3"
    >
      {/* Inline keyframes for subtle rising bubbles */}
      <style>{`
        @keyframes liquid-bubble-rise {
          0% { transform: translate(-50%, 8px) scale(0.85); opacity: 0.25; }
          35% { opacity: 0.9; }
          100% { transform: translate(-50%, -26px) scale(1.08); opacity: 0.1; }
        }
      `}</style>

      {/* Glass tube container */}
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          draggingRef.current = true
          document.body.style.userSelect = 'none'
          seekToClientY(e.clientY)
        }}
        className="relative h-full w-[16px] cursor-pointer overflow-hidden rounded-full border border-white/20 bg-[#0b0d12]/70 shadow-[inset_0_0_12px_rgba(0,0,0,0.92),inset_1px_0_2px_rgba(255,255,255,0.14),inset_-1px_0_2px_rgba(255,255,255,0.08),0_0_18px_rgba(0,0,0,0.55)] backdrop-blur-sm"
      >
        {/* Top dome curved glass specular highlight */}
        <div
          className="pointer-events-none absolute top-[2px] left-1/2 z-30 h-[18px] w-[11px] -translate-x-1/2 rounded-t-full opacity-90"
          style={{
            background:
              'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.18) 55%, transparent 80%)',
          }}
        />

        {/* Rising amber/golden liquid fill */}
        <div
          ref={fillRef}
          className="pointer-events-none absolute right-0 bottom-0 left-0 will-change-[height]"
          style={{
            height: '0%',
            background:
              'linear-gradient(180deg, rgba(255,190,92,0.92) 0%, rgba(217,118,28,0.88) 45%, rgba(168,82,16,0.92) 85%, rgba(255,176,72,0.95) 100%)',
            boxShadow:
              '0 0 18px rgba(245,130,32,0.45), inset 0 0 6px rgba(255,224,158,0.35)',
          }}
        >
          {/* Animated glowing meniscus wave at the liquid surface */}
          <svg
            viewBox="0 0 20 18"
            preserveAspectRatio="none"
            className="absolute -top-[10px] left-0 h-[16px] w-full overflow-visible"
            style={{
              filter: 'drop-shadow(0 -2px 5px rgba(255,224,140,0.9))',
            }}
          >
            <defs>
              <linearGradient id="liquid-meniscus-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFE9A3" />
                <stop offset="50%" stopColor="#FFF7D6" />
                <stop offset="100%" stopColor="#FFBC5C" />
              </linearGradient>
            </defs>
            <path
              ref={waveRef}
              d="M 0 8 Q 10 10 20 6 L 20 18 L 0 18 Z"
              fill="url(#liquid-meniscus-grad)"
              opacity="0.96"
            />
          </svg>

          {/* Subtle rising bubbles inside the liquid column */}
          {BUBBLES.map((b) => (
            <span
              key={b.id}
              className="pointer-events-none absolute rounded-full"
              style={{
                width: `${b.size}px`,
                height: `${b.size}px`,
                bottom: b.bottom,
                left: b.left,
                opacity: b.opacity,
                background:
                  'radial-gradient(circle at 35% 30%, #FFF4CF 0%, #F59E2D 45%, #8F4208 100%)',
                boxShadow: '0 0 4px rgba(255,204,102,0.75)',
                animation: `liquid-bubble-rise ${b.duration} ease-in-out ${b.delay} infinite`,
              }}
            />
          ))}

          {/* Warm golden bottom curve glow */}
          <div
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[14px] rounded-b-full"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(255,235,168,0.95) 0%, rgba(245,152,48,0.45) 55%, transparent 80%)',
            }}
          />
        </div>

        {/* Vertical glass edge reflection streaks */}
        <div className="pointer-events-none absolute inset-y-3 left-[2px] z-20 w-[2px] rounded-full bg-linear-to-b from-white/35 via-white/10 to-white/20" />
        <div className="pointer-events-none absolute inset-y-4 right-[1.5px] z-20 w-[1px] rounded-full bg-white/12" />
      </div>
    </div>
  )
}
