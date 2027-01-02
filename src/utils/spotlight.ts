import type React from 'react'

/**
 * Updates --spot-x / --spot-y CSS variables so the radial amber spotlight
 * smoothly tracks the pointer inside a `.btn-spotlight` button surface.
 */
export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const target = e.currentTarget
  const spotEl =
    (target.querySelector('.btn-spotlight') as HTMLElement | null) ?? target
  const rect = spotEl.getBoundingClientRect()
  spotEl.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
  spotEl.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
}
