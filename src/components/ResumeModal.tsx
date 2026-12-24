import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { EASE_PREMIUM } from '../animations/motionVariants'
import { PERSONAL_INFO } from '../data/personal'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Animated obsidian glass modal displaying Rahul Kumar's actual original resume PDF
 * with keyboard Escape dismissal, backdrop click close, Open in Tab, and optional Download.
 */
export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  // Lock page scroll and listen for Escape key while open
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-95 flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          data-lenis-prevent
        >
          <motion.div
            key="resume-modal-panel"
            initial={{ opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.34, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[90svh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-bg-secondary shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Subtle top accent highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-0.5 w-full bg-linear-to-r from-transparent via-accent to-transparent"
            />

            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-bg-primary/90 px-4 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="resume-modal-title"
                    className="truncate font-display text-sm font-bold text-white sm:text-base"
                  >
                    {PERSONAL_INFO.fullName} — Resume
                  </h2>
                  <p className="truncate font-mono text-[10px] tracking-wider text-text-secondary uppercase sm:text-[11px]">
                    Original PDF Document · Press Esc to close
                  </p>
                </div>
              </div>

              {/* Actions: Open in tab, optional Download, Close */}
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume in new tab"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/4 px-3 py-2 text-xs font-medium text-white/90 transition-colors hover:border-accent/50 hover:text-white sm:px-3.5"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-accent" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  aria-label="Download resume PDF"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/12 px-3 py-2 text-xs font-semibold text-accent-light transition-all hover:bg-accent hover:text-bg-primary sm:px-3.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Save PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/6 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:border-accent hover:bg-accent hover:text-bg-primary"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Embedded Actual PDF Viewer */}
            <div className="relative flex-1 bg-bg-primary">
              <iframe
                src={`${PERSONAL_INFO.resumePath}#view=FitH&toolbar=1&navpanes=0`}
                title={`${PERSONAL_INFO.fullName} Resume PDF`}
                className="h-full w-full border-0 bg-white"
              />

              {/* Subtle mobile helper strip at bottom for browsers restricting inline PDF frames */}
              <div className="pointer-events-auto flex items-center justify-between gap-3 border-t border-white/10 bg-bg-primary/95 px-4 py-2.5 text-[11px] text-text-secondary sm:hidden">
                <span>If preview looks blank on mobile:</span>
                <a
                  href={PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  Open PDF →
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
