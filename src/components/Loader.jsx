import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePortfolio } from '../context/PortfolioContext'

export default function Loader({ reducedMotion, onComplete }) {
  const { data } = usePortfolio()
  const [visible, setVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.()
      return
    }
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 580)

    return () => window.clearTimeout(timer)
  }, [reducedMotion, onComplete])

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3.5">
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-xl font-semibold tracking-tight text-primary"
            >
              {data.site.initials}
              <span className="text-accent">.</span>
            </motion.span>
            <div className="h-[1px] w-24 overflow-hidden bg-hairline">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
