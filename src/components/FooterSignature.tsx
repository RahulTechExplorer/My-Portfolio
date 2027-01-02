import React, { useEffect, useMemo, useRef } from 'react'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../animations/gsapConfig'
import {
  SIGNATURE_DOT_CENTER,
  SIGNATURE_DOT_PATH,
  SIGNATURE_MAIN_PATH,
  SIGNATURE_REVEAL_STROKES,
  SIGNATURE_VIEWBOX,
} from '../assets/rahulSignatureData'

/**
 * Stroke order matched frame-for-frame to the reference video:
 * 1. Sweeping R arch & bowl  (00:02.0 -> 00:02.6)
 * 2. R stem                  (00:02.6 -> 00:03.0)
 * 3. R inner curl            (00:03.0 -> 00:03.3)
 * 4. ahul ligature           (00:03.3 -> 00:03.8)
 * 5. Intertwined tall K      (00:03.9 -> 00:04.8)
 * 6. umar sweeping finish    (00:04.9 -> 00:05.7)
 * 7. Final amber dot         (00:05.8 -> 00:06.1)
 */
const VIDEO_STROKE_ORDER: readonly { id: string; weight: number }[] = [
  { id: 'r-arch-bowl', weight: 0.225 },
  { id: 'r-stem', weight: 0.06 },
  { id: 'r-inner-curl', weight: 0.085 },
  { id: 'ahul', weight: 0.2 },
  { id: 'k-intertwined', weight: 0.23 },
  { id: 'umar-sweep', weight: 0.2 },
]

const MAIN_END = 0.93
const DOT_START = 0.94

interface FooterSignatureProps {
  /** Optional static progress (0..1) for verification previews */
  initialProgress?: number
}

/**
 * Scroll-driven satin-metallic handwritten Option 4 signature wordmark:
 * - Pure vector silhouette preserving exact strokes, pen-pressure & tapered tips
 * - Exact stroke choreography matched to reference video with silky, unhurried
 *   Lenis + GSAP ScrollTrigger scrub (scrub: 1.35) — smooth forward & reverse
 * - Warm-ivory -> champagne -> soft amber -> burnished copper -> accent (#F58220)
 * - Soft luminous amber nib highlight gliding along the active stroke tip
 * - Delicate one-shot completion light sweep + soft amber pulse on final dot
 * - Fully completed at bottom of page and under prefers-reduced-motion
 */
export const FooterSignature: React.FC<FooterSignatureProps> = ({
  initialProgress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([])
  const dotMaskRef = useRef<SVGCircleElement>(null)
  const dotPulseRef = useRef<SVGCircleElement>(null)
  const dotScaleRef = useRef<SVGGElement>(null)
  const tipGroupRef = useRef<SVGGElement>(null)
  const sweepRectRef = useRef<SVGRectElement>(null)

  const orderedStrokes = useMemo(() => {
    const byId = new Map(SIGNATURE_REVEAL_STROKES.map((s) => [s.id, s]))
    return VIDEO_STROKE_ORDER.map(({ id, weight }) => {
      const found = byId.get(id)
      return found ? { ...found, weight } : null
    }).filter((s): s is NonNullable<typeof s> => s !== null)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const paths = maskPathRefs.current.filter(Boolean) as SVGPathElement[]
    const lengths = paths.map((p) => {
      try {
        return Math.max(1, p.getTotalLength())
      } catch {
        return 1
      }
    })

    // Initialize every stroke as completely hidden (removed from mask render tree)
    // so SVG stroke-linecap="round" or hairpin Q bends can NEVER bleed before drawing
    paths.forEach((p, i) => {
      const len = lengths[i]
      p.setAttribute('stroke-dasharray', `${len.toFixed(2)} ${(len + 120).toFixed(2)}`)
      p.setAttribute('stroke-dashoffset', `${(len + 2).toFixed(2)}`)
      p.style.display = 'none'
      p.style.visibility = 'hidden'
      p.style.opacity = '0'
    })

    // Build sequential timeline windows matching video cadence
    let cursor = 0
    const windows = orderedStrokes.map((s) => {
      const start = cursor
      const end = cursor + s.weight * MAIN_END
      cursor = end
      return { start, end }
    })

    let sweepPlayed = false
    let sweepTween: gsap.core.Tween | null = null
    let pulseTween: gsap.core.Tween | null = null

    const triggerCompletionFlourish = () => {
      if (sweepPlayed) return
      sweepPlayed = true

      if (sweepRectRef.current) {
        sweepTween?.kill()
        sweepTween = gsap.fromTo(
          sweepRectRef.current,
          { attr: { x: -240 }, opacity: 0 },
          {
            attr: { x: 820 },
            duration: 1.85,
            ease: 'power2.inOut',
            onUpdate: function () {
              const p = this.progress()
              if (sweepRectRef.current) {
                const alpha = p < 0.18 ? p / 0.18 : p > 0.78 ? (1 - p) / 0.22 : 1
                sweepRectRef.current.style.opacity = `${(alpha * 0.78).toFixed(3)}`
              }
            },
            onComplete: () => {
              if (sweepRectRef.current) sweepRectRef.current.style.opacity = '0'
            },
          }
        )
      }

      if (dotPulseRef.current) {
        pulseTween?.kill()
        pulseTween = gsap.fromTo(
          dotPulseRef.current,
          { attr: { r: 6 }, opacity: 0.8 },
          {
            attr: { r: 24 },
            opacity: 0,
            duration: 1.25,
            ease: 'power2.out',
          }
        )
      }
    }

    const resetFlourish = () => {
      sweepPlayed = false
      sweepTween?.kill()
      pulseTween?.kill()
      if (sweepRectRef.current) {
        sweepRectRef.current.setAttribute('x', '-240')
        sweepRectRef.current.style.opacity = '0'
      }
      if (dotPulseRef.current) {
        dotPulseRef.current.setAttribute('r', '6')
        dotPulseRef.current.style.opacity = '0'
      }
    }

    const applyProgress = (rawProgress: number) => {
      const progress = Math.max(0, Math.min(1, rawProgress))
      let tipX: number | null = null
      let tipY: number | null = null

      for (let i = 0; i < paths.length; i++) {
        const p = paths[i]
        const { start, end } = windows[i]
        let len = lengths[i]
        const local = Math.max(0, Math.min(1, (progress - start) / (end - start)))

        if (local <= 0.002) {
          // Completely hide unstarted strokes so zero caps/artifacts can ever leak
          p.style.display = 'none'
          p.style.visibility = 'hidden'
          p.style.opacity = '0'
          p.setAttribute('stroke-dashoffset', `${(len + 2).toFixed(2)}`)
        } else {
          p.style.display = ''
          p.style.visibility = 'visible'
          p.style.opacity = '1'
          if (len <= 1) {
            try {
              len = Math.max(1, p.getTotalLength())
              lengths[i] = len
              p.setAttribute('stroke-dasharray', `${len.toFixed(2)} ${(len + 120).toFixed(2)}`)
            } catch {
              len = 1
            }
          }
          p.setAttribute('stroke-dashoffset', `${(len * (1 - local)).toFixed(2)}`)
        }

        if (progress > start && progress <= end && local > 0.002 && local < 1) {
          try {
            const pt = p.getPointAtLength(len * local)
            tipX = pt.x
            tipY = pt.y
          } catch {
            // Ignore getPointAtLength edge errors on hidden SVGs
          }
        }
      }

      // Final dot smooth scale-in (0.94 -> 1.0)
      const dotLocal = Math.max(
        0,
        Math.min(1, (progress - DOT_START) / (1 - DOT_START))
      )
      const easedDot = 1 - Math.pow(1 - dotLocal, 3)

      if (dotMaskRef.current) {
        if (dotLocal <= 0.002) {
          dotMaskRef.current.setAttribute('r', '0')
          dotMaskRef.current.style.display = 'none'
        } else {
          dotMaskRef.current.style.display = ''
          dotMaskRef.current.setAttribute('r', (easedDot * 12).toFixed(2))
        }
      }
      if (dotScaleRef.current) {
        const s = 0.2 + easedDot * 0.8
        dotScaleRef.current.style.transform = `scale(${s.toFixed(3)})`
        dotScaleRef.current.style.opacity =
          dotLocal <= 0.002 ? '0' : `${Math.min(1, dotLocal * 1.45).toFixed(3)}`
      }

      // Luminous warm-ivory & amber nib highlight riding the active ink tip
      if (tipGroupRef.current) {
        if (tipX !== null && tipY !== null) {
          tipGroupRef.current.setAttribute(
            'transform',
            `translate(${tipX.toFixed(2)} ${tipY.toFixed(2)})`
          )
          tipGroupRef.current.style.opacity = '1'
        } else if (progress >= DOT_START && progress < 0.992) {
          tipGroupRef.current.setAttribute(
            'transform',
            `translate(${SIGNATURE_DOT_CENTER.x} ${SIGNATURE_DOT_CENTER.y})`
          )
          tipGroupRef.current.style.opacity = `${(1 - dotLocal * 0.5).toFixed(2)}`
        } else {
          tipGroupRef.current.style.opacity = '0'
        }
      }

      // Trigger one-shot light sweep & dot pulse once finished; reset cleanly on reverse
      if (progress >= 0.985) {
        triggerCompletionFlourish()
      } else if (progress < 0.86) {
        resetFlourish()
      }
    }

    if (typeof initialProgress === 'number') {
      applyProgress(initialProgress)
      return () => {
        sweepTween?.kill()
        pulseTween?.kill()
      }
    }

    if (prefersReducedMotion()) {
      applyProgress(1)
      sweepPlayed = true
      if (tipGroupRef.current) tipGroupRef.current.style.opacity = '0'
      return () => {
        sweepTween?.kill()
        pulseTween?.kill()
      }
    }

    applyProgress(0)

    const mapWithStartDelay = (scrollProgress: number) => {
      // Brief intentional calm hold before the pen touches down at R
      const ENTRY_DELAY = 0.08
      if (scrollProgress <= ENTRY_DELAY) return 0
      return Math.min(1, (scrollProgress - ENTRY_DELAY) / (1 - ENTRY_DELAY))
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        // Wait until the visitor genuinely reaches the footer signature view
        start: () => (window.innerWidth < 640 ? 'top 76%' : 'top 64%'),
        end: () => {
          const footer = container.closest('footer')
          const footerBelow = footer
            ? Math.max(
                0,
                footer.getBoundingClientRect().bottom -
                  container.getBoundingClientRect().bottom
              )
            : 180
          const finishLine = Math.max(
            48,
            Math.min(window.innerHeight * 0.24, footerBelow + 18)
          )
          return `bottom ${Math.round(window.innerHeight - finishLine)}px`
        },
        // Silky, unhurried damped scrub matching the reference video cadence
        scrub: 1.15,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyProgress(mapWithStartDelay(self.progress))
        },
        onRefresh: (self) => {
          applyProgress(mapWithStartDelay(self.progress))
        },
      })
    }, containerRef)

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 350)

    return () => {
      window.clearTimeout(refreshId)
      sweepTween?.kill()
      pulseTween?.kill()
      ctx.revert()
    }
  }, [initialProgress, orderedStrokes])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex w-full max-w-[980px] items-center justify-center px-2 py-2 sm:px-4 sm:py-4"
      aria-label="Rahul Kumar handwritten signature"
      role="img"
    >
      <svg
        viewBox={SIGNATURE_VIEWBOX}
        className="block h-auto w-full max-h-[300px] overflow-visible select-none sm:max-h-[360px] lg:max-h-[400px]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {/* Exact video satin-metallic transition: Platinum/Warm Ivory (left)
              -> Champagne & Soft Amber (K) -> Burnished Copper & Accent #F58220 (umar + dot) */}
          <linearGradient
            id="rk-sig-metal"
            x1="0%"
            y1="25%"
            x2="100%"
            y2="75%"
          >
            <stop offset="0%" stopColor="#E6E7E9" />
            <stop offset="28%" stopColor="#FAF8ED" />
            <stop offset="50%" stopColor="#E8DFD2" />
            <stop offset="66%" stopColor="#FFCC97" />
            <stop offset="82%" stopColor="#EF7F34" />
            <stop offset="100%" stopColor="#F58220" />
          </linearGradient>

          {/* Delicate vertical highlight for liquid-metal depth */}
          <linearGradient
            id="rk-sig-sheen-vert"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FAF8ED" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#FFCC97" stopOpacity="0" />
            <stop offset="100%" stopColor="#4A240B" stopOpacity="0.16" />
          </linearGradient>

          {/* One-shot soft specular sweep across completed strokes */}
          <linearGradient
            id="rk-sig-light-sweep"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#FAF8ED" stopOpacity="0" />
            <stop offset="46%" stopColor="#FAF8ED" stopOpacity="0.72" />
            <stop offset="58%" stopColor="#FFCC97" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0" />
          </linearGradient>

          {/* Luminous warm-ivory & amber nib glow matching the reference video */}
          <radialGradient id="rk-sig-tip-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FAF8ED" stopOpacity="1" />
            <stop offset="28%" stopColor="#FFCC97" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#EF7F34" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0" />
          </radialGradient>

          {/* Restrained satin ambient halo (no harsh neon, full brightness preserved) */}
          <filter
            id="rk-sig-satin-glow"
            x="-6%"
            y="-6%"
            width="112%"
            height="112%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow
              dx="0"
              dy="1.5"
              stdDeviation="2.4"
              floodColor="#FFCC97"
              floodOpacity="0.22"
            />
          </filter>

          {/* Exact Option 4 silhouette clip for the completion sheen */}
          <clipPath id="rk-sig-exact-clip">
            <path d={SIGNATURE_MAIN_PATH} fillRule="evenodd" clipRule="evenodd" />
            <path d={SIGNATURE_DOT_PATH} fillRule="evenodd" clipRule="evenodd" />
          </clipPath>

          {/* Progressive stroke-order ink reveal mask */}
          <mask
            id="rk-sig-reveal-mask"
            maskUnits="userSpaceOnUse"
            x="-20"
            y="-20"
            width="730"
            height="370"
          >
            <rect x="-20" y="-20" width="730" height="370" fill="black" />
            {orderedStrokes.map((s, idx) => (
              <path
                key={s.id}
                ref={(el) => {
                  maskPathRefs.current[idx] = el
                }}
                d={s.d}
                fill="none"
                stroke="white"
                strokeWidth={s.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ display: 'none', visibility: 'hidden', opacity: 0 }}
              />
            ))}
            <circle
              ref={dotMaskRef}
              cx={SIGNATURE_DOT_CENTER.x}
              cy={SIGNATURE_DOT_CENTER.y}
              r="0"
              fill="white"
              style={{ display: 'none' }}
            />
          </mask>
        </defs>

        {/* Progressively written pure-vector Option 4 signature (pure obsidian before scroll) */}
        <g mask="url(#rk-sig-reveal-mask)" filter="url(#rk-sig-satin-glow)">
          <path
            d={SIGNATURE_MAIN_PATH}
            fill="url(#rk-sig-metal)"
            fillRule="evenodd"
            clipRule="evenodd"
          />
          <path
            d={SIGNATURE_MAIN_PATH}
            fill="url(#rk-sig-sheen-vert)"
            fillRule="evenodd"
            clipRule="evenodd"
          />

          {/* Final accent-amber dot */}
          <g
            ref={dotScaleRef}
            style={{
              transformOrigin: `${SIGNATURE_DOT_CENTER.x}px ${SIGNATURE_DOT_CENTER.y}px`,
              transform: 'scale(0.2)',
              opacity: 0,
            }}
          >
            <path
              d={SIGNATURE_DOT_PATH}
              fill="url(#rk-sig-metal)"
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </g>
        </g>

        {/* One-shot delicate completion light sweep masked strictly inside the strokes */}
        <g clipPath="url(#rk-sig-exact-clip)">
          <rect
            ref={sweepRectRef}
            x="-240"
            y="-40"
            width="190"
            height="420"
            fill="url(#rk-sig-light-sweep)"
            transform="skewX(-22)"
            style={{ opacity: 0, mixBlendMode: 'screen' }}
          />
        </g>

        {/* Delicate finishing pulse ring around the final dot */}
        <circle
          ref={dotPulseRef}
          cx={SIGNATURE_DOT_CENTER.x}
          cy={SIGNATURE_DOT_CENTER.y}
          r="6"
          fill="none"
          stroke="#F58220"
          strokeWidth="1.4"
          style={{ opacity: 0 }}
        />

        {/* Travelling warm-ivory & amber highlight following the active ink tip */}
        <g
          ref={tipGroupRef}
          style={{ opacity: 0, transition: 'opacity 160ms ease' }}
          pointerEvents="none"
        >
          <circle r="18" fill="url(#rk-sig-tip-glow)" />
          <circle r="3.2" fill="#FAF8ED" />
        </g>
      </svg>
    </div>
  )
}
