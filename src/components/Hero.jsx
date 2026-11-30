import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { HERO_DATA, SITE_CONFIG } from '../data'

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
    const duration = 1100
    const start = performance.now()

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      // Ease out cubic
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
      <div className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
        {stat.isNumeric ? `${displayValue}${stat.suffix}` : stat.display}
      </div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
        {stat.label}
      </div>
    </div>
  )
}

export default function Hero({
  heroRef,
  ready,
  reducedMotion,
  onNavigate,
}) {
  const scrollHintRef = useRef(null)

  const renderLine = (line) => {
    if (line === 'conversion-focused') {
      return (
        <>
          conversion-<wbr />focused
        </>
      )
    }
    return line
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-28 pb-12 md:pt-36 md:pb-16"
    >
      <div className="section-container my-auto">
        {/* Role + location eyebrow */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {SITE_CONFIG.role}
          </span>
          <span className="hidden text-muted sm:inline" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {SITE_CONFIG.location}
          </span>
        </motion.div>

        {/* Hero Headline — masked line-by-line reveal */}
        <h1 className="max-w-4xl font-display text-hero font-semibold tracking-[-0.02em] text-primary">
          {HERO_DATA.headlineLines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              {reducedMotion ? (
                <span className="block">{renderLine(line)}</span>
              ) : (
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{
                    duration: 0.68,
                    delay: 0.08 + index * 0.085,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {renderLine(line)}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-base leading-[1.65] text-muted sm:text-lg"
        >
          {HERO_DATA.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href={HERO_DATA.primaryCta.target}
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.(HERO_DATA.primaryCta.target)
            }}
            className="studio-btn-primary"
          >
            <span>{HERO_DATA.primaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={HERO_DATA.secondaryCta.target}
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.(HERO_DATA.secondaryCta.target)
            }}
            className="studio-btn-secondary"
          >
            <span>{HERO_DATA.secondaryCta.label}</span>
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8"
        >
          {HERO_DATA.stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              stat={stat}
              ready={ready}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>
      </div>

      {/* Minimal scroll indicator */}
      <div className="section-container mt-10 flex items-center justify-between">
        <a
          ref={scrollHintRef}
          href="#work"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('#work')
          }}
          className="studio-link font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:inline">
          {SITE_CONFIG.englishBadge}
        </span>
      </div>
    </section>
  )
}
