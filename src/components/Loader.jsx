import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SITE_CONFIG } from '../data'

export default function Loader({ reducedMotion, onComplete }) {
  const [visible, setVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.()
      return
    }
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 850)

    return () => window.clearTimeout(timer)
  }, [reducedMotion, onComplete])

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl font-semibold tracking-tight text-primary"
            >
              {SITE_CONFIG.initials}
              <span className="text-accent">.</span>
            </motion.span>
            <div className="h-[1px] w-28 overflow-hidden bg-hairline">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
