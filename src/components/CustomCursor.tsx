import React, { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../animations/gsapConfig'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], select, [data-cursor="pointer"]'
const TEXT_SELECTOR = 'input, textarea, [contenteditable="true"]'

/**
 * Minimal Figma/macOS-style geometric white arrow cursor:
 * - Zero-lag matte-white pointer with dark contrast rim + subtle amber accent edge
 * - Smooth, understated brighten & micro-scale on links/buttons
 * - Crisp tactile click compression (zero idle rAF overhead)
 * - Restores native I-beam over text inputs; disabled on touch & reduced motion
 */
export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    document.documentElement.classList.add('custom-cursor-enabled')

    let x = -100
    let y = -100
    let visible = false
    let hovering = false
    let pressed = false
    let overText = false

    const render = () => {
      const show = visible && !overText
      cursor.style.opacity = show ? '1' : '0'
      cursor.dataset.hover = hovering ? 'true' : 'false'
      cursor.dataset.pressed = pressed ? 'true' : 'false'
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      visible = true
      const target = e.target as HTMLElement | null
      overText = Boolean(target?.closest(TEXT_SELECTOR))
      hovering = !overText && Boolean(target?.closest(INTERACTIVE_SELECTOR))
      render()
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pressed = true
      render()
    }

    const onPointerUp = () => {
      pressed = false
      render()
    }

    const onMouseLeave = () => {
      visible = false
      hovering = false
      pressed = false
      render()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('blur', onMouseLeave)

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('blur', onMouseLeave)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-hover="false"
      data-pressed="false"
      className="group pointer-events-none fixed top-0 left-0 z-[150] opacity-0 transition-opacity duration-150 will-change-transform"
    >
      <div
        className="-translate-x-[3px] -translate-y-[2px] origin-[3px_2px] transition-transform duration-150 ease-out group-data-[hover=true]:scale-[1.09] group-data-[pressed=true]:scale-[0.84]"
      >
        <svg
          width="22"
          height="24"
          viewBox="0 0 22 24"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] transition-[filter] duration-150 group-data-[hover=true]:drop-shadow-[0_2px_10px_rgba(245,130,32,0.42)]"
        >
          {/* Crisp matte-white geometric body with subtle dark contrast stroke */}
          <path
            d="M3 2L19 10.6L11.2 12.6L7.6 20.6L3 2Z"
            className="fill-[#fafafa] transition-[fill] duration-150 group-data-[hover=true]:fill-[#fff5eb]"
            stroke="#0b0d12"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Razor-thin molten-orange accent edge along the leading bevel */}
          <path
            d="M3.4 2.4L18.2 10.4"
            className="stroke-[#f58220] transition-[stroke] duration-150 group-data-[hover=true]:stroke-[#ff9c42]"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}
