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

/**
 * Geometric letter geometry for "RAHUL KUMAR" (stroke-width 20, bold condensed).
 * Top edge is flat at y=48; bottom legs extend past y=212 and are sliced seamlessly
 * by the cinema arch clipPath.
 */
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

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [mounted, setMounted] = useState(() => !prefersReducedMotion())
  const containerRef = useRef<HTMLDivElement>(null)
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
  const finishedRef = useRef(false)

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    timelineRef.current?.kill()

    const el = containerRef.current
    if (!el) {
      setMounted(false)
      onComplete?.()
      return
    }

    gsap.to(el, {
      opacity: 0,
      scale: 1.035,
      duration: 0.55,
      ease: 'power2.inOut',
      onComplete: () => {
        setMounted(false)
        onComplete?.()
      },
    })
  }, [onComplete])

  useEffect(() => {
    if (!mounted) {
      onComplete?.()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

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

      // Prepare every wordmark letter stroke (A H U L  K U M A R)
      strokeRefs.current.forEach((el) => prepStroke(el))

      // Prepare curved bowl ribbon stroke of the hero 3D "R"
      const bowlLen = prepStroke(bowl)

      // Center of the "R" glyph inside the 978x260 coordinate space:
      // R sits at x: 20..94 (cx=57), y: 48..204 (cy=126)
      // SVG center is (489, 130) => initial delta to center R = (+432, +4)
      const CENTER_DX = 432
      const CENTER_DY = 4
      const START_SCALE = 2.65
      const MID_SCALE = 1.0

      // Initial states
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
      // Shift wordmark subtly while revealing so composition stays balanced
      gsap.set(wordmark, { x: 24, opacity: 1 })
      gsap.set(glow, { opacity: 0, scale: 0.72 })
      gsap.set(sheen, { attr: { x: -240 }, opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish,
      })
      timelineRef.current = tl

      // ── Phase 1 (0.00s – 1.25s): 3D Folded Ribbon "R" builds up center-stage ──
      tl.to(
        glow,
        { opacity: 1, scale: 1.04, duration: 1.0, ease: 'power2.out' },
        0
      )
      tl.to(
        ambientShadow,
        { opacity: 0.75, scale: 1, duration: 0.9, ease: 'power2.out' },
        0.1
      )
      // Vertical stem drops down (darkest back ribbon plane)
      tl.to(
        stem,
        { scaleY: 1, duration: 0.45, ease: 'power3.inOut' },
        0.06
      )
      // Curved bowl ribbon folds around the top and curls back into mid-stem
      tl.set(bowl, { opacity: 1 }, 0.34)
      tl.to(
        bowl,
        { strokeDashoffset: 0, duration: 0.62, ease: 'power2.inOut' },
        0.34
      )
      // Subtle fold sheen line inside the bowl crease
      tl.to(
        crease,
        { opacity: 0.65, scaleY: 1, duration: 0.36, ease: 'power2.out' },
        0.78
      )
      // Bright diagonal leg unfolds down-right over the stem with 3D cast shadow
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

      // ── Phase 2 (1.26s – 1.78s): Cinematic hold with subtle breathing scale ──
      tl.to(
        ribbonWrap,
        { scale: START_SCALE * 1.03, duration: 0.52, ease: 'sine.out' },
        1.26
      )

      // ── Phase 3 (1.78s – 2.42s): Dramatic zoom-back to wordmark letter height ──
      tl.to(
        ribbonWrap,
        {
          scale: MID_SCALE,
          duration: 0.64,
          ease: 'power3.inOut',
        },
        1.78
      )
      tl.to(
        glow,
        { scale: 1.35, opacity: 0.62, duration: 0.66, ease: 'power2.inOut' },
        1.78
      )

      // ── Phase 4 (2.32s – 3.04s): Ribbon "R" glides left into wordmark home ──
      tl.to(
        ribbonWrap,
        {
          x: 0,
          y: 0,
          duration: 0.72,
          ease: 'power3.inOut',
        },
        2.32
      )
      tl.to(
        wordmark,
        {
          x: 0,
          duration: 0.86,
          ease: 'power3.out',
        },
        2.32
      )
      // Softly fade ribbon fold shadows into the crisp flat-luminous wordmark "R"
      tl.to(
        flatFirstR,
        { opacity: 1, duration: 0.4, ease: 'power2.out' },
        2.74
      )
      tl.to(
        ribbonWrap,
        { opacity: 0, duration: 0.4, ease: 'power2.out' },
        2.8
      )

      // ── Phase 5 (2.48s – 3.98s): Deliberate stroke-by-stroke reveal of "AHUL KUMAR" ──
      // Stroke indices match render order below:
      //  0: A1-left   1: A1-right  2: A1-bar
      //  3: H-left    4: H-bar     5: H-right
      //  6: U1-loop
      //  7: L-stem    8: L-base
      //  9: K-stem   10: K-top    11: K-bot
      // 12: U2-loop
      // 13: M-left   14: M-midV   15: M-right
      // 16: A2-left  17: A2-right 18: A2-bar
      // 19: R2-stem  20: R2-bowl  21: R2-leg
      const drawOrder: Array<[number, number, number, string?]> = [
        // [index, startTime, duration, ease]
        [0, 2.48, 0.28, 'power2.out'],   // A1 left
        [1, 2.57, 0.28, 'power2.out'],   // A1 right
        [2, 2.68, 0.2, 'power2.out'],    // A1 crossbar

        [3, 2.66, 0.27, 'power2.out'],   // H left
        [4, 2.78, 0.21, 'power2.out'],   // H crossbar
        [5, 2.84, 0.27, 'power2.out'],   // H right

        [6, 2.88, 0.4, 'power2.inOut'],  // U1

        [7, 3.04, 0.26, 'power2.out'],   // L stem
        [8, 3.18, 0.21, 'power2.out'],   // L bottom arch

        // Brief word-space rhythm beat before "KUMAR"
        [9, 3.24, 0.26, 'power2.out'],   // K stem
        [10, 3.35, 0.23, 'power2.out'],  // K upper diagonal
        [11, 3.41, 0.23, 'power2.out'],  // K lower diagonal

        [12, 3.4, 0.38, 'power2.inOut'], // U2

        [13, 3.5, 0.23, 'power2.out'],   // M left stem
        [14, 3.58, 0.34, 'power2.inOut'], // M center V ribbon
        [15, 3.69, 0.23, 'power2.out'],  // M right stem

        [16, 3.69, 0.26, 'power2.out'],  // A2 left
        [17, 3.77, 0.26, 'power2.out'],  // A2 right
        [18, 3.86, 0.18, 'power2.out'],  // A2 crossbar

        [19, 3.83, 0.26, 'power2.out'],  // R2 stem
        [20, 3.91, 0.3, 'power2.inOut'], // R2 bowl
        [21, 4.0, 0.26, 'power2.out'],   // R2 leg
      ]

      drawOrder.forEach(([idx, start, dur, ease]) => {
        const el = strokeRefs.current[idx]
        if (!el) return
        tl.set(el, { opacity: 1 }, start)
        tl.to(el, { strokeDashoffset: 0, duration: dur, ease: ease ?? 'power2.out' }, start)
      })

      // ── Phase 6 (4.12s – 4.82s): Warm amber specular sheen across wordmark ──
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
      tl.to(
        glow,
        { opacity: 0.85, scale: 1.55, duration: 0.56, ease: 'power2.out' },
        4.12
      )
      // Hold completed wordmark clearly before smooth fade-out
      tl.to({}, { duration: 0.48 }, 4.6)

      // Keep unused variable quiet in strict checks
      void bowlLen
    }, containerRef)

    return () => {
      document.body.style.overflow = prevOverflow
      ctx.revert()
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-bg-primary select-none"
    >
      {/* Subtle obsidian architectural grid echo for seamless hero handoff */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />

      {/* Warm theme-matched ambient glow breathing behind the ribbon mark */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute h-[min(52vw,520px)] w-[min(78vw,780px)] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,130,32,0.30) 0%, rgba(217,105,12,0.12) 45%, rgba(5,6,8,0) 76%)',
        }}
      />

      {/* Master Cinematic Vector Stage */}
      <div className="relative z-10 flex w-[min(92vw,880px)] flex-col items-center px-2">
        <svg
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          fill="none"
          className="h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Arched cinema baseline mask (flat top y=48, curved bottom bow) */}
            <clipPath id="rk-cinema-arch-clip">
              <path d={ARCH_CLIP_PATH} />
            </clipPath>

            {/* Tighter top/bottom clip specifically for the hero 3D "R" ribbon */}
            <clipPath id="rk-ribbon-r-clip">
              <path d="M 10 48 L 106 48 L 106 210 Q 57 198 10 210 Z" />
            </clipPath>

            {/* 3D Ribbon gradients harmonized with portfolio accent #F58220 (userSpaceOnUse so straight strokes always paint) */}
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

            {/* Unified wordmark gradient for crisp high-contrast editorial punch */}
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

            {/* Specular sheen sweep gradient */}
            <linearGradient id="rk-sheen-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,236,214,0.68)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.85)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            {/* Realistic folded-ribbon cast shadow filters */}
            <filter id="rk-fold-shadow" x="-35%" y="-25%" width="180%" height="160%">
              <feDropShadow dx="-2" dy="3.5" stdDeviation="4.5" floodColor="#000000" floodOpacity="0.62" />
            </filter>

            <filter id="rk-leg-shadow" x="-45%" y="-25%" width="190%" height="160%">
              <feDropShadow dx="-3.5" dy="2" stdDeviation="5" floodColor="#000000" floodOpacity="0.72" />
            </filter>

            <filter id="rk-wordmark-glow" x="-10%" y="-30%" width="120%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#F58220" floodOpacity="0.24" />
            </filter>

            {/* Mask that limits the sheen sweep strictly to the letter shapes */}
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
              </g>
            </mask>
          </defs>

          {/* ── Full Arched Wordmark: "RAHUL KUMAR" ── */}
          <g ref={wordmarkGroupRef} filter="url(#rk-wordmark-glow)">
            <g clipPath="url(#rk-cinema-arch-clip)">
              {/* Leading "R" (flat unified version revealed as the 3D ribbon R docks left) */}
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

              {/* Kinetic Ribbon-Drawn Letters: A H U L   K U M A R */}
              <g
                stroke="url(#rk-wordmark-grad)"
                strokeWidth={STROKE_W}
                fill="none"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              >
                {/* A (1) */}
                <path ref={setStrokeRef(0)} d="M 118 212 L 143 48" />
                <path ref={setStrokeRef(1)} d="M 153 48 L 178 212" />
                <path ref={setStrokeRef(2)} d="M 126 146 L 170 146" />

                {/* H */}
                <path ref={setStrokeRef(3)} d="M 212 48 L 212 212" />
                <path ref={setStrokeRef(4)} d="M 212 124 L 266 124" />
                <path ref={setStrokeRef(5)} d="M 266 48 L 266 212" />

                {/* U (1) */}
                <path
                  ref={setStrokeRef(6)}
                  d="M 302 48 L 302 150 C 302 172 313 176 329 176 C 345 176 356 172 356 150 L 356 48"
                />

                {/* L */}
                <path ref={setStrokeRef(7)} d="M 392 48 L 392 183" />
                <path ref={setStrokeRef(8)} d="M 382 173 L 450 172" />

                {/* K */}
                <path ref={setStrokeRef(9)} d="M 524 48 L 524 212" />
                <path ref={setStrokeRef(10)} d="M 580 38 L 529 124" />
                <path ref={setStrokeRef(11)} d="M 540 108 L 580 212" />

                {/* U (2) */}
                <path
                  ref={setStrokeRef(12)}
                  d="M 614 48 L 614 150 C 614 172 625 176 641 176 C 657 176 668 172 668 150 L 668 48"
                />

                {/* M (sharp vertical pillars + crisp centered V) */}
                <path ref={setStrokeRef(13)} d="M 704 212 L 704 48" />
                <path
                  ref={setStrokeRef(14)}
                  d="M 706 48 L 735 144 L 764 48"
                  strokeMiterlimit={4}
                />
                <path ref={setStrokeRef(15)} d="M 766 48 L 766 212" />

                {/* A (2) */}
                <path ref={setStrokeRef(16)} d="M 800 212 L 825 48" />
                <path ref={setStrokeRef(17)} d="M 835 48 L 860 212" />
                <path ref={setStrokeRef(18)} d="M 808 146 L 852 146" />

                {/* R (2) */}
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

          {/* ── Hero 3D Folded Ribbon "R" (exact coordinates as leading R1) ── */}
          <g ref={ribbonRWrapperRef}>
            {/* Grounded dark contact aura directly behind the ribbon "R" */}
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
              {/* Plane 1: Dark vertical stem (deepest back ribbon) */}
              <rect
                ref={ribbonStemRef}
                x={20}
                y={48}
                width={20}
                height={166}
                fill="url(#rk-stem-grad)"
              />

              {/* Plane 2: Curved bowl loop (mid-bright ribbon folding over stem) */}
              <path
                ref={ribbonBowlRef}
                d="M 20 58 L 56 58 C 79 58 84 74 84 91 C 84 109 78 122 55 122 L 20 122"
                fill="none"
                stroke="url(#rk-bowl-grad)"
                strokeWidth={20}
                strokeLinecap="butt"
                filter="url(#rk-fold-shadow)"
              />

              {/* Plane 3: Bright overlapping diagonal leg (front folded ribbon) */}
              <polygon
                ref={ribbonLegRef}
                points="41,112 63,112 94,212 72,212"
                fill="url(#rk-leg-grad)"
                filter="url(#rk-leg-shadow)"
              />

              {/* Subtle crisp highlight riding the upper diagonal fold edge */}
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
      </div>
    </div>
  )
}
