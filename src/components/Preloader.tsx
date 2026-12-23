import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { prefersReducedMotion } from '../animations/gsapConfig'

interface PreloaderProps {
  onComplete?: () => void
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(() => !prefersReducedMotion())
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return
    }
    const start = performance.now()
    const duration = 750
    let rafId = 0

    const update = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (elapsed < duration) {
        rafId = requestAnimationFrame(update)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 120)
      }
    }

    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050608]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-5"
          >
            <p className="font-display text-4xl font-bold tracking-tight text-white">
              rahul<span className="text-[#F58220]">.</span>
            </p>
            <div className="h-[1.5px] w-44 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-[#F58220] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#a1a9b8] uppercase">
              Loading · {progress}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
