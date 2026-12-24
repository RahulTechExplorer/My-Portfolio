import React from 'react'

/**
 * Minimal obsidian dark studio backdrop with faint architectural grid
 * and subtle overhead studio vignette.
 */
export const BackgroundEffects: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255, 255, 255, 0.045), transparent 65%), radial-gradient(ellipse 60% 45% at 85% 35%, rgba(245, 130, 32, 0.04), transparent 60%), radial-gradient(ellipse 60% 45% at 15% 75%, rgba(245, 130, 32, 0.035), transparent 60%), #050608',
        }}
      />
      <div className="bg-grid-pattern absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_20%,#000_50%,transparent_100%)]" />
    </div>
  )
}
