import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

function AnimatedStat({ stat, ready, reducedMotion }) {
  const [displayValue, setDisplayValue] = useState(
    stat.isNumeric ? (reducedMotion ? stat.value : 0) : stat.display
  )

  useEffect(() => {
    if (!stat.isNumeric) return
    if (reducedMotion) {
      setDisplayValue(stat.value)
      return
    }
    if (!ready) return

    let frameId = 0
    const duration = 950
    const start = performance.now()

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = stat.value * eased
      setDisplayValue(
        stat.decimals > 0 ? current.toFixed(stat.decimals) : Math.round(current)
      )
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      }
    }

    frameId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frameId)
  }, [ready, reducedMotion, stat])

  return (
    <div className="border-l border-hairline pl-4">
      <div className="font-display text-xl font-semibold tracking-tight text-primary sm:text-2xl">
        {stat.isNumeric ? `${displayValue}${stat.suffix}` : stat.display}
      </div>
      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
        {stat.label}
      </div>
    </div>
  )
}

export default function Hero({ heroRef, ready, reducedMotion, onNavigate }) {
  const { data } = usePortfolio()
  const { site, hero, images } = data

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-24 pb-10 md:pt-28 md:pb-14"
    >
      <div className="section-container my-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Restrained editorial typography + job-ready stats */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-panel px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
                {site.role}
              </span>
            </motion.div>

            <h1 className="font-display text-hero font-semibold text-primary">
              {hero.headlineLines.map((line, index) => (
                <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.04em]">
                  {reducedMotion ? (
                    <span className="block">{line}</span>
                  ) : (
                    <motion.span
                      className="block"
                      initial={{ y: '108%' }}
                      animate={ready ? { y: '0%' } : { y: '108%' }}
                      transition={{
                        duration: 0.62,
                        delay: 0.06 + index * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  )}
                </span>
              ))}
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-body text-muted"
            >
              {hero.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.('#work')
                }}
                className="studio-btn-primary"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.('#contact')
                }}
                className="studio-btn-secondary"
              >
                <span>{hero.secondaryCtaLabel}</span>
              </a>

              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.('#skills')
                }}
                className="studio-link ml-1 font-mono text-[11px] uppercase tracking-[0.08em]"
              >
                Core Job Skills
              </a>
            </motion.div>

            {/* Compact stats row */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-hairline pt-6 sm:gap-6"
            >
              {hero.stats.map((stat) => (
                <AnimatedStat
                  key={stat.label}
                  stat={stat}
                  ready={ready}
                  reducedMotion={reducedMotion}
                />
              ))}
            </motion.div>
          </div>

          {/* Right column: Clean framed image beside the banner text */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-[400px] overflow-hidden rounded-2xl border border-hairline bg-panel p-2 transition-colors duration-250 hover:border-hairline-strong lg:ml-auto lg:mr-0">
              <div className="relative overflow-hidden rounded-xl bg-black">
                <img
                  src={images.heroPortrait.src}
                  alt={images.heroPortrait.alt}
                  width={images.heroPortrait.width}
                  height={images.heroPortrait.height}
                  className="aspect-[5/5.8] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Dhaka · Remote Ready
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {site.englishBadge}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal scroll indicator */}
      <div className="section-container mt-8 flex items-center justify-between">
        <a
          href="#skills"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('#skills')
          }}
          className="studio-link font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.08em] text-muted sm:inline">
          {site.availabilityBadge}
        </span>
      </div>
    </section>
  )
}
