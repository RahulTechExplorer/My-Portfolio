import React, { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'

interface PreloaderProps {
  onComplete?: () => void
}

/**
 * Arched cinema baseline (flat top at y=48, smooth concave bottom bow):
 * Outer edges (x=0, x=978) sit at y=210, center (x=489) rises to y=182.
 * Midpoint of Q(0,210 -> 489,154 -> 978,210) is exactly (489, 182).
 */
const VIEWBOX_W = 978
const VIEWBOX_H = 260
const ARCH_CLIP_PATH = 'M 0 48 L 978 48 L 978 210 Q 489 154 0 210 Z'
const STROKE_W = 20

/** Prepares an SVG stroke element for clean dashoffset ribbon drawing (hidden until drawn). */
function prepStroke(el: SVGGeometryElement | null) {
  if (!el) return 0
  const len = el.getTotalLength()
  gsap.set(el, {
    strokeDasharray: len + 4,
    strokeDashoffset: len + 4,
    opacity: 0,
  })
  return len
}

/** Reusable crisp SVG letter strokes for "RAHUL KUMAR" (shared by intact mark + shattering shards) */
const WORDMARK_PATHS = (
  <>
    {/* R1 */}
    <path d="M 30 48 L 30 212" />
    <path d="M 20 58 L 56 58 C 79 58 84 74 84 91 C 84 109 78 122 55 122 L 20 122" />
    <path d="M 52 114 L 83 212" />
    {/* A1 */}
    <path d="M 118 212 L 143 48" />
    <path d="M 153 48 L 178 212" />
    <path d="M 126 146 L 170 146" />
    {/* H */}
    <path d="M 212 48 L 212 212" />
    <path d="M 212 124 L 266 124" />
    <path d="M 266 48 L 266 212" />
    {/* U1 */}
    <path d="M 302 48 L 302 150 C 302 172 313 176 329 176 C 345 176 356 172 356 150 L 356 48" />
    {/* L */}
    <path d="M 392 48 L 392 183" />
    <path d="M 382 173 L 450 172" />
    {/* K */}
    <path d="M 524 48 L 524 212" />
    <path d="M 580 38 L 529 124" />
    <path d="M 540 108 L 580 212" />
    {/* U2 */}
    <path d="M 614 48 L 614 150 C 614 172 625 176 641 176 C 657 176 668 172 668 150 L 668 48" />
    {/* M */}
    <path d="M 704 212 L 704 48" />
    <path d="M 706 48 L 735 144 L 764 48" strokeMiterlimit={4} />
    <path d="M 766 48 L 766 212" />
    {/* A2 */}
    <path d="M 800 212 L 825 48" />
    <path d="M 835 48 L 860 212" />
    <path d="M 808 146 L 852 146" />
    {/* R2 */}
    <path d="M 894 48 L 894 212" />
    <path d="M 884 58 L 920 58 C 943 58 948 74 948 91 C 948 109 942 122 919 122 L 884 122" />
    <path d="M 915 114 L 948 212" />
  </>
)

/**
 * Airtight 24-triangle jagged fracture mesh strictly over the wordmark stage [0,100] x [0,100].
 * Only the "RAHUL KUMAR" letters shatter during the pan-zoom-through exit.
 */
interface WordShard {
  id: number
  clipPath: string
  cx: number
  cy: number
  dx: number
  dy: number
  dz: number
  rx: number
  ry: number
  rz: number
  delay: number
}

const GRID_ROWS: [number, number][][] = [
  [
    [0, 0],
    [17, 0],
    [34, 0],
    [50, 0],
    [67, 0],
    [83, 0],
    [100, 0],
  ],
  [
    [0, 54],
    [19, 41],
    [32, 59],
    [50, 44],
    [68, 58],
    [81, 42],
    [100, 52],
  ],
  [
    [0, 100],
    [15, 100],
    [36, 100],
    [52, 100],
    [65, 100],
    [85, 100],
    [100, 100],
  ],
]

const WORD_SHARDS: WordShard[] = []
const WORD_CRACKS: [[number, number], [number, number]][] = []

for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 6; c++) {
    const tl = GRID_ROWS[r][c]
    const tr = GRID_ROWS[r][c + 1]
    const bl = GRID_ROWS[r + 1][c]
    const br = GRID_ROWS[r + 1][c + 1]

    const tris: [number, number][][] =
      (r + c) % 2 === 0
        ? [
            [tl, tr, br],
            [tl, br, bl],
          ]
        : [
            [tl, tr, bl],
            [tr, br, bl],
          ]

    WORD_CRACKS.push((r + c) % 2 === 0 ? [tl, br] : [tr, bl])
    if (c < 5) WORD_CRACKS.push([tr, br])
    if (r === 0) WORD_CRACKS.push([bl, br])

    tris.forEach((pts) => {
      const id = WORD_SHARDS.length
      const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3
      const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3
      const relX = cx - 50
      const relY = cy - 50
      const dirX = relX / 50
      const dirY = relY / 50
      const sign = id % 2 === 0 ? 1 : -1
      const distFactor = 0.7 + (Math.abs(relX) / 50) * 0.55

      WORD_SHARDS.push({
        id,
        clipPath: `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`,
        cx,
        cy,
        dx: dirX * (230 + (id % 4) * 40) * distFactor + sign * 26,
        dy: dirY * (160 + (id % 3) * 35) + 85 + (id % 5) * 18,
        dz: (id % 3 === 0 ? 240 : -150) + sign * 48,
        rx: sign * (65 + (id % 5) * 24),
        ry: -sign * (70 + (id % 4) * 26),
        rz: sign * (28 + (id % 6) * 14),
        delay: (Math.abs(relX) / 50) * 0.065 + (id % 3) * 0.012,
      })
    })
  }
}

const SCROLL_KEYS = new Set([
  ' ',
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
])

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [mounted, setMounted] = useState(() => !prefersReducedMotion())
  const [shattering, setShattering] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const intactSvgRef = useRef<SVGSVGElement>(null)
  const crackSvgRef = useRef<SVGSVGElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const shardRefs = useRef<(HTMLDivElement | null)[]>([])
  const glowRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<SVGRectElement>(null)
  const wordmarkGroupRef = useRef<SVGGElement>(null)
  const flatFirstRRef = useRef<SVGGElement>(null)
  const ribbonRWrapperRef = useRef<SVGGElement>(null)
  const ribbonStemRef = useRef<SVGRectElement>(null)
  const ribbonBowlRef = useRef<SVGPathElement>(null)
  const ribbonLegRef = useRef<SVGPolygonElement>(null)
  const ribbonCreaseRef = useRef<SVGLineElement>(null)
  const ribbonAmbientShadowRef = useRef<SVGEllipseElement>(null)
  const strokeRefs = useRef<(SVGGeometryElement | null)[]>([])
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const exitTlRef = useRef<gsap.core.Timeline | null>(null)
  const finishedRef = useRef(false)

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    timelineRef.current?.kill()

    if (!containerRef.current || !stageRef.current) {
      setMounted(false)
      onComplete?.()
      return
    }

    // Mount the 24 clipped wordmark shards so they can burst right at peak zoom
    setShattering(true)

    requestAnimationFrame(() => {
      const cracks = crackSvgRef.current?.querySelectorAll('line') ?? []
      const flash = flashRef.current
      const stage = stageRef.current
      const intactSvg = intactSvgRef.current
      const backdrop = backdropRef.current
      const glow = glowRef.current

      const exitTl = gsap.timeline({
        onComplete: () => {
          setMounted(false)
          onComplete?.()
        },
      })
      exitTlRef.current = exitTl

      // 1. Cinematic pan + zoom in right onto the wordmark (0.00s – 0.42s)
      if (stage) {
        exitTl.to(
          stage,
          {
            x: -16,
            scale: 1.48,
            duration: 0.42,
            ease: 'power2.inOut',
            transformOrigin: '49% 52%',
          },
          0
        )
      }
      if (glow) {
        exitTl.to(glow, { scale: 1.9, opacity: 0.95, duration: 0.4, ease: 'power2.out' }, 0)
      }

      // 2. Impact flash + micro-shake right as the camera hits peak zoom (0.38s – 0.54s)
      if (flash) {
        exitTl.fromTo(
          flash,
          { opacity: 0, scaleX: 0.35, scaleY: 0.65 },
          { opacity: 0.9, scaleX: 1.1, scaleY: 1.05, duration: 0.1, ease: 'power3.out' },
          0.38
        )
        exitTl.to(
          flash,
          { opacity: 0, scaleX: 1.35, scaleY: 1.3, duration: 0.32, ease: 'power2.out' },
          0.48
        )
      }
      if (stage) {
        exitTl.to(stage, { x: -20, y: 3, duration: 0.032, ease: 'none' }, 0.39)
        exitTl.to(stage, { x: -11, y: -3, duration: 0.032, ease: 'none' }, 0.422)
        exitTl.to(stage, { x: 0, y: 0, duration: 0.04, ease: 'none' }, 0.454)
      }

      // 3. Crisp fracture lines flash strictly inside the letter silhouettes
      cracks.forEach((line, i) => {
        exitTl.fromTo(
          line,
          { opacity: 0 },
          { opacity: 0.95, duration: 0.07, ease: 'power2.out' },
          0.38 + (i % 5) * 0.012
        )
        exitTl.to(line, { opacity: 0, duration: 0.12, ease: 'power2.in' }, 0.5)
      })

      // 4. Swap intact letters into the 24 shards & continue zooming forward through the flying pieces
      if (intactSvg) {
        exitTl.set(intactSvg, { opacity: 0 }, 0.49)
      }
      if (stage) {
        exitTl.to(
          stage,
          {
            scale: 2.9,
            duration: 0.88,
            ease: 'expo.in',
            transformOrigin: '49% 52%',
          },
          0.48
        )
      }

      WORD_SHARDS.forEach((shard, idx) => {
        const el = shardRefs.current[idx]
        if (!el) return
        exitTl.set(el, { opacity: 1 }, 0.49)
        exitTl.to(
          el,
          {
            x: shard.dx,
            y: shard.dy,
            z: shard.dz,
            rotationX: shard.rx,
            rotationY: shard.ry,
            rotationZ: shard.rz,
            scale: 0.72,
            opacity: 0,
            duration: 0.82,
            ease: 'power3.in',
          },
          0.5 + shard.delay
        )
      })

      // 5. Smoothly dissolve the calm obsidian backdrop to unveil the live hero page
      if (glow) {
        exitTl.to(glow, { opacity: 0, scale: 2.8, duration: 0.7, ease: 'power2.in' }, 0.52)
      }
      if (backdrop) {
        exitTl.to(backdrop, { opacity: 0, duration: 0.62, ease: 'power2.inOut' }, 0.66)
      }
    })
  }, [onComplete])

  useEffect(() => {
    if (!mounted) {
      onComplete?.()
      return
    }

    // Hard-lock scroll across desktop, trackpad, keyboard, scrollbar, and iOS/Android touch
    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevHtmlOverscroll = html.style.overscrollBehavior
    const prevBodyOverflow = body.style.overflow
    const prevBodyOverscroll = body.style.overscrollBehavior
    const prevBodyPosition = body.style.position
    const prevBodyTop = body.style.top
    const prevBodyLeft = body.style.left
    const prevBodyRight = body.style.right
    const prevBodyWidth = body.style.width
    const prevBodyTouchAction = body.style.touchAction

    window.scrollTo(0, 0)
    html.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    body.style.overflow = 'hidden'
    body.style.overscrollBehavior = 'none'
    body.style.position = 'fixed'
    body.style.top = '0px'
    body.style.left = '0px'
    body.style.right = '0px'
    body.style.width = '100%'
    body.style.touchAction = 'none'

    const preventEvent = (e: Event) => {
      e.preventDefault()
    }
    const preventScrollKeys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) {
        e.preventDefault()
      }
    }
    const keepAtTop = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, 0)
      }
    }

    window.addEventListener('wheel', preventEvent, { passive: false })
    window.addEventListener('touchmove', preventEvent, { passive: false })
    window.addEventListener('keydown', preventScrollKeys, { passive: false })
    window.addEventListener('scroll', keepAtTop, { passive: true })

    const ctx = gsap.context(() => {
      const stem = ribbonStemRef.current
      const bowl = ribbonBowlRef.current
      const leg = ribbonLegRef.current
      const crease = ribbonCreaseRef.current
      const ambientShadow = ribbonAmbientShadowRef.current
      const ribbonWrap = ribbonRWrapperRef.current
      const wordmark = wordmarkGroupRef.current
      const flatFirstR = flatFirstRRef.current
      const glow = glowRef.current
      const sheen = sheenRef.current

      strokeRefs.current.forEach((el) => prepStroke(el))
      const bowlLen = prepStroke(bowl)

      const CENTER_DX = 432
      const CENTER_DY = 4
      const START_SCALE = 2.65
      const MID_SCALE = 1.0

      gsap.set(ribbonWrap, {
        x: CENTER_DX,
        y: CENTER_DY,
        scale: START_SCALE,
        transformOrigin: '57px 126px',
      })
      gsap.set(stem, { scaleY: 0, transformOrigin: 'top center' })
      gsap.set(leg, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
        opacity: 0,
      })
      gsap.set(crease, { opacity: 0, scaleY: 0, transformOrigin: 'top center' })
      gsap.set(ambientShadow, { opacity: 0, scale: 0.5, transformOrigin: 'center' })
      gsap.set(flatFirstR, { opacity: 0 })
      gsap.set(wordmark, { x: 24, opacity: 1 })
      gsap.set(glow, { opacity: 0, scale: 0.72 })
      gsap.set(sheen, { attr: { x: -240 }, opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish,
      })
      timelineRef.current = tl

      // Phase 1: 3D Folded Ribbon "R" builds up center-stage
      tl.to(glow, { opacity: 1, scale: 1.04, duration: 1.0, ease: 'power2.out' }, 0)
      tl.to(ambientShadow, { opacity: 0.75, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.1)
      tl.to(stem, { scaleY: 1, duration: 0.45, ease: 'power3.inOut' }, 0.06)
      tl.set(bowl, { opacity: 1 }, 0.34)
      tl.to(bowl, { strokeDashoffset: 0, duration: 0.62, ease: 'power2.inOut' }, 0.34)
      tl.to(crease, { opacity: 0.65, scaleY: 1, duration: 0.36, ease: 'power2.out' }, 0.78)
      tl.set(leg, { opacity: 1 }, 0.76)
      tl.to(
        leg,
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.5,
          ease: 'power3.out',
        },
        0.76
      )

      // Phase 2: Cinematic hold
      tl.to(ribbonWrap, { scale: START_SCALE * 1.03, duration: 0.52, ease: 'sine.out' }, 1.26)

      // Phase 3: Zoom back
      tl.to(ribbonWrap, { scale: MID_SCALE, duration: 0.64, ease: 'power3.inOut' }, 1.78)
      tl.to(glow, { scale: 1.35, opacity: 0.62, duration: 0.66, ease: 'power2.inOut' }, 1.78)

      // Phase 4: Ribbon "R" glides left into wordmark home
      tl.to(ribbonWrap, { x: 0, y: 0, duration: 0.72, ease: 'power3.inOut' }, 2.32)
      tl.to(wordmark, { x: 0, duration: 0.86, ease: 'power3.out' }, 2.32)
      tl.to(flatFirstR, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 2.74)
      tl.to(ribbonWrap, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 2.8)

      // Phase 5: Stroke-by-stroke reveal of "AHUL KUMAR"
      const drawOrder: Array<[number, number, number, string?]> = [
        [0, 2.48, 0.28, 'power2.out'],
        [1, 2.57, 0.28, 'power2.out'],
        [2, 2.68, 0.2, 'power2.out'],
        [3, 2.66, 0.27, 'power2.out'],
        [4, 2.78, 0.21, 'power2.out'],
        [5, 2.84, 0.27, 'power2.out'],
        [6, 2.88, 0.4, 'power2.inOut'],
        [7, 3.04, 0.26, 'power2.out'],
        [8, 3.18, 0.21, 'power2.out'],
        [9, 3.24, 0.26, 'power2.out'],
        [10, 3.35, 0.23, 'power2.out'],
        [11, 3.41, 0.23, 'power2.out'],
        [12, 3.4, 0.38, 'power2.inOut'],
        [13, 3.5, 0.23, 'power2.out'],
        [14, 3.58, 0.34, 'power2.inOut'],
        [15, 3.69, 0.23, 'power2.out'],
        [16, 3.69, 0.26, 'power2.out'],
        [17, 3.77, 0.26, 'power2.out'],
        [18, 3.86, 0.18, 'power2.out'],
        [19, 3.83, 0.26, 'power2.out'],
        [20, 3.91, 0.3, 'power2.inOut'],
        [21, 4.0, 0.26, 'power2.out'],
      ]

      drawOrder.forEach(([idx, start, dur, ease]) => {
        const el = strokeRefs.current[idx]
        if (!el) return
        tl.set(el, { opacity: 1 }, start)
        tl.to(el, { strokeDashoffset: 0, duration: dur, ease: ease ?? 'power2.out' }, start)
      })

      // Phase 6: Warm amber specular sheen across wordmark, then wordmark shatter
      tl.to(
        sheen,
        {
          opacity: 0.9,
          attr: { x: VIEWBOX_W + 120 },
          duration: 0.68,
          ease: 'power2.inOut',
        },
        4.12
      )
      tl.to(glow, { opacity: 0.85, scale: 1.55, duration: 0.56, ease: 'power2.out' }, 4.12)
      tl.to({}, { duration: 0.42 }, 4.6)

      void bowlLen
    }, containerRef)

    return () => {
      exitTlRef.current?.kill()
      ctx.revert()
      window.removeEventListener('wheel', preventEvent)
      window.removeEventListener('touchmove', preventEvent)
      window.removeEventListener('keydown', preventScrollKeys)
      window.removeEventListener('scroll', keepAtTop)
      html.style.overflow = prevHtmlOverflow
      html.style.overscrollBehavior = prevHtmlOverscroll
      body.style.overflow = prevBodyOverflow
      body.style.overscrollBehavior = prevBodyOverscroll
      body.style.position = prevBodyPosition
      body.style.top = prevBodyTop
      body.style.left = prevBodyLeft
      body.style.right = prevBodyRight
      body.style.width = prevBodyWidth
      body.style.touchAction = prevBodyTouchAction
    }
  }, [mounted, finish, onComplete])

  if (!mounted) return null

  const setStrokeRef = (idx: number) => (el: SVGGeometryElement | null) => {
    strokeRefs.current[idx] = el
  }

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Rahul Kumar portfolio"
      className="fixed inset-0 z-[100] flex h-[100dvh] w-full touch-none flex-col items-center justify-center overflow-hidden overscroll-none select-none"
      style={{ perspective: '1000px' }}
    >
      {/* Calm solid obsidian backdrop (never shatters — fades softly out to reveal the hero) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-bg-primary"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-35" />
      </div>

      {/* Warm theme-matched ambient glow breathing behind the ribbon mark */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute z-10 h-[min(52vw,520px)] w-[min(78vw,780px)] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,130,32,0.30) 0%, rgba(217,105,12,0.12) 45%, rgba(5,6,8,0) 76%)',
        }}
      />

      {/* Master Cinematic Wordmark Stage — fixed dead center; ONLY these letters shatter */}
      <div
        ref={stageRef}
        className="relative z-20 flex aspect-[978/260] w-[min(92vw,880px)] items-center justify-center will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Intact Animated Wordmark SVG */}
        <svg
          ref={intactSvgRef}
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          fill="none"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="rk-cinema-arch-clip">
              <path d={ARCH_CLIP_PATH} />
            </clipPath>

            <clipPath id="rk-ribbon-r-clip">
              <path d="M 10 48 L 106 48 L 106 210 Q 57 198 10 210 Z" />
            </clipPath>

            <linearGradient
              id="rk-stem-grad"
              gradientUnits="userSpaceOnUse"
              x1="20"
              y1="48"
              x2="20"
              y2="210"
            >
              <stop offset="0%" stopColor="#8A3402" />
              <stop offset="50%" stopColor="#C85607" />
              <stop offset="100%" stopColor="#762B02" />
            </linearGradient>

            <linearGradient
              id="rk-bowl-grad"
              gradientUnits="userSpaceOnUse"
              x1="20"
              y1="48"
              x2="94"
              y2="132"
            >
              <stop offset="0%" stopColor="#D4600A" />
              <stop offset="40%" stopColor="#F58220" />
              <stop offset="76%" stopColor="#FF9C42" />
              <stop offset="100%" stopColor="#D9690C" />
            </linearGradient>

            <linearGradient
              id="rk-leg-grad"
              gradientUnits="userSpaceOnUse"
              x1="41"
              y1="112"
              x2="94"
              y2="212"
            >
              <stop offset="0%" stopColor="#FFBC7A" />
              <stop offset="32%" stopColor="#FF9436" />
              <stop offset="76%" stopColor="#F58220" />
              <stop offset="100%" stopColor="#C65507" />
            </linearGradient>

            <linearGradient
              id="rk-wordmark-grad"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="48"
              x2="0"
              y2="210"
            >
              <stop offset="0%" stopColor="#FFB062" />
              <stop offset="48%" stopColor="#F58220" />
              <stop offset="100%" stopColor="#D9660A" />
            </linearGradient>

            <linearGradient id="rk-sheen-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,236,214,0.68)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.85)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <filter id="rk-fold-shadow" x="-35%" y="-25%" width="180%" height="160%">
              <feDropShadow dx="-2" dy="3.5" stdDeviation="4.5" floodColor="#000000" floodOpacity="0.62" />
            </filter>

            <filter id="rk-leg-shadow" x="-45%" y="-25%" width="190%" height="160%">
              <feDropShadow dx="-3.5" dy="2" stdDeviation="5" floodColor="#000000" floodOpacity="0.72" />
            </filter>

            <filter id="rk-wordmark-glow" x="-10%" y="-30%" width="120%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#F58220" floodOpacity="0.24" />
            </filter>

            <mask id="rk-wordmark-sheen-mask">
              <rect width={VIEWBOX_W} height={VIEWBOX_H} fill="black" />
              <g
                clipPath="url(#rk-cinema-arch-clip)"
                stroke="white"
                strokeWidth={STROKE_W}
                fill="none"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              >
                {WORDMARK_PATHS}
              </g>
            </mask>
          </defs>

          {/* Full Arched Wordmark: "RAHUL KUMAR" */}
          <g ref={wordmarkGroupRef} filter="url(#rk-wordmark-glow)">
            <g clipPath="url(#rk-cinema-arch-clip)">
              <g
                ref={flatFirstRRef}
                stroke="url(#rk-wordmark-grad)"
                strokeWidth={STROKE_W}
                fill="none"
                strokeLinecap="butt"
              >
                <path d="M 30 48 L 30 212" />
                <path d="M 20 58 L 56 58 C 79 58 84 74 84 91 C 84 109 78 122 55 122 L 20 122" />
                <path d="M 52 114 L 83 212" />
              </g>

              <g
                stroke="url(#rk-wordmark-grad)"
                strokeWidth={STROKE_W}
                fill="none"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              >
                <path ref={setStrokeRef(0)} d="M 118 212 L 143 48" />
                <path ref={setStrokeRef(1)} d="M 153 48 L 178 212" />
                <path ref={setStrokeRef(2)} d="M 126 146 L 170 146" />
                <path ref={setStrokeRef(3)} d="M 212 48 L 212 212" />
                <path ref={setStrokeRef(4)} d="M 212 124 L 266 124" />
                <path ref={setStrokeRef(5)} d="M 266 48 L 266 212" />
                <path
                  ref={setStrokeRef(6)}
                  d="M 302 48 L 302 150 C 302 172 313 176 329 176 C 345 176 356 172 356 150 L 356 48"
                />
                <path ref={setStrokeRef(7)} d="M 392 48 L 392 183" />
                <path ref={setStrokeRef(8)} d="M 382 173 L 450 172" />
                <path ref={setStrokeRef(9)} d="M 524 48 L 524 212" />
                <path ref={setStrokeRef(10)} d="M 580 38 L 529 124" />
                <path ref={setStrokeRef(11)} d="M 540 108 L 580 212" />
                <path
                  ref={setStrokeRef(12)}
                  d="M 614 48 L 614 150 C 614 172 625 176 641 176 C 657 176 668 172 668 150 L 668 48"
                />
                <path ref={setStrokeRef(13)} d="M 704 212 L 704 48" />
                <path
                  ref={setStrokeRef(14)}
                  d="M 706 48 L 735 144 L 764 48"
                  strokeMiterlimit={4}
                />
                <path ref={setStrokeRef(15)} d="M 766 48 L 766 212" />
                <path ref={setStrokeRef(16)} d="M 800 212 L 825 48" />
                <path ref={setStrokeRef(17)} d="M 835 48 L 860 212" />
                <path ref={setStrokeRef(18)} d="M 808 146 L 852 146" />
                <path ref={setStrokeRef(19)} d="M 894 48 L 894 212" />
                <path
                  ref={setStrokeRef(20)}
                  d="M 884 58 L 920 58 C 943 58 948 74 948 91 C 948 109 942 122 919 122 L 884 122"
                />
                <path ref={setStrokeRef(21)} d="M 915 114 L 948 212" />
              </g>
            </g>
          </g>

          {/* Specular light sweep masked strictly inside the completed wordmark */}
          <g mask="url(#rk-wordmark-sheen-mask)" className="pointer-events-none">
            <rect
              ref={sheenRef}
              x={-240}
              y={20}
              width={130}
              height={220}
              fill="url(#rk-sheen-grad)"
              transform="skewX(-18)"
            />
          </g>

          {/* Hero 3D Folded Ribbon "R" */}
          <g ref={ribbonRWrapperRef}>
            <ellipse
              ref={ribbonAmbientShadowRef}
              cx={58}
              cy={132}
              rx={46}
              ry={78}
              fill="#000000"
              opacity={0.7}
              style={{ filter: 'blur(16px)' }}
            />

            <g clipPath="url(#rk-ribbon-r-clip)">
              <rect
                ref={ribbonStemRef}
                x={20}
                y={48}
                width={20}
                height={166}
                fill="url(#rk-stem-grad)"
              />
              <path
                ref={ribbonBowlRef}
                d="M 20 58 L 56 58 C 79 58 84 74 84 91 C 84 109 78 122 55 122 L 20 122"
                fill="none"
                stroke="url(#rk-bowl-grad)"
                strokeWidth={20}
                strokeLinecap="butt"
                filter="url(#rk-fold-shadow)"
              />
              <polygon
                ref={ribbonLegRef}
                points="41,112 63,112 94,212 72,212"
                fill="url(#rk-leg-grad)"
                filter="url(#rk-leg-shadow)"
              />
              <line
                ref={ribbonCreaseRef}
                x1={62}
                y1={113}
                x2={92.5}
                y2={209}
                stroke="#FFE3C6"
                strokeWidth={1.3}
                strokeOpacity={0.52}
              />
            </g>
          </g>
        </svg>

        {/* 24 Shattering Letter Shards — ONLY the "RAHUL KUMAR" letters shatter as the camera zooms through */}
        {shattering && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {WORD_SHARDS.map((shard, idx) => (
              <div
                key={shard.id}
                ref={(el) => {
                  shardRefs.current[idx] = el
                }}
                className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
                style={{
                  clipPath: shard.clipPath,
                  WebkitClipPath: shard.clipPath,
                  transformOrigin: `${shard.cx}% ${shard.cy}%`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <svg
                  viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
                  fill="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <g
                    clipPath="url(#rk-cinema-arch-clip)"
                    stroke={idx % 3 === 0 ? '#FFD0A0' : idx % 3 === 1 ? '#F58220' : '#FF9C42'}
                    strokeWidth={STROKE_W}
                    fill="none"
                    strokeLinecap="butt"
                    strokeLinejoin="miter"
                  >
                    {WORDMARK_PATHS}
                  </g>
                </svg>
              </div>
            ))}
          </div>
        )}

        {/* Brief impact glint strictly over the wordmark */}
        {shattering && (
          <div
            ref={flashRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 inset-y-8 rounded-full opacity-0 blur-xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, rgba(255,176,98,0.45) 40%, transparent 78%)',
            }}
          />
        )}

        {/* Crisp glass crack lines masked strictly to the letter silhouettes */}
        {shattering && (
          <svg
            ref={crackSvgRef}
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <g mask="url(#rk-wordmark-sheen-mask)">
              {WORD_CRACKS.map(([a, b], i) => (
                <line
                  key={i}
                  x1={(a[0] / 100) * VIEWBOX_W}
                  y1={(a[1] / 100) * VIEWBOX_H}
                  x2={(b[0] / 100) * VIEWBOX_W}
                  y2={(b[1] / 100) * VIEWBOX_H}
                  stroke="#FFF5EB"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  opacity={0}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(245,130,32,0.95))' }}
                />
              ))}
            </g>
          </svg>
        )}
      </div>
    </div>
  )
}
