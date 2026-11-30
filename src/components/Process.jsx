import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'
import { PROCESS_DATA } from '../data'
import SplitHeading from './SplitHeading'

gsap.registerPlugin(ScrollTrigger)

export default function Process({ reducedMotion }) {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding relative z-10 border-t border-hairline bg-panel/35"
    >
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mono-label text-accent">03 / PROCESS</p>
            <SplitHeading
              text="How I work with clients"
              className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
            />
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {PROCESS_DATA.englishBadge}
            </span>
            <p className="text-sm font-medium text-primary">
              “{PROCESS_DATA.promise}”
            </p>
          </div>
        </div>

        {/* Animated 5-step timeline */}
        <div className="relative">
          {/* Desktop horizontal progress track */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-[1px] bg-hairline lg:block"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-accent/80"
              style={reducedMotion ? { transform: 'scaleX(1)' } : undefined}
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {PROCESS_DATA.steps.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Step node */}
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline-strong bg-bg font-mono text-xs font-medium text-accent">
                    {item.step}
                  </span>
                  <div className="h-[1px] flex-1 bg-hairline lg:hidden" aria-hidden="true" />
                </div>

                <div className="studio-card flex-1 p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
