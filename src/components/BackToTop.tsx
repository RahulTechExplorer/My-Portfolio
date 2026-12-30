import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

interface BackToTopProps {
  onClick?: () => void
}

export const BackToTop: React.FC<BackToTopProps> = ({ onClick }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    if (onClick) {
      onClick()
      return
    }
    // Smooth eased scroll-to-top fallback when Lenis is inactive
    const startY = window.scrollY
    if (startY <= 0) return
    const duration = Math.min(2600, Math.max(1600, startY / 2.2))
    const startTime = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 4)
      window.scrollTo(0, startY * (1 - eased))
      if (t < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={scrollTop}
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.28 }}
          aria-label="Back to top"
          className="fixed right-5 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-accent/50 bg-[#0d1017]/90 text-accent shadow-xl shadow-black/60 backdrop-blur-md transition-colors hover:bg-accent hover:text-bg-primary md:right-11"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
