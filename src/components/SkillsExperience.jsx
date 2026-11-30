import { useState } from 'react'
import { motion } from 'framer-motion'
import { usePortfolio } from '../context/PortfolioContext'
import SplitHeading from './SplitHeading'

export default function SkillsExperience({ reducedMotion }) {
  const { data } = usePortfolio()
  const [activeGroup, setActiveGroup] = useState('All')

  const filterNames = ['All', ...data.skillGroups.map((g) => g.group)]
  const visibleGroups =
    activeGroup === 'All'
      ? data.skillGroups
      : data.skillGroups.filter((g) => g.group === activeGroup)

  return (
    <section
      id="skills"
      className="section-padding relative z-10 border-b border-hairline bg-black"
    >
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mono-label text-accent">01 / JOB SKILLS &amp; EXPERIENCE</p>
            <SplitHeading
              text="Built for production teams & e-commerce"
              className="mt-2.5 font-display text-section font-semibold text-primary"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Core capabilities aligned for Shopify Specialist, Frontend Developer, and Full-Stack MERN roles.
          </p>
        </div>

        {/* 4 Job Capability Pillars — Swiss 1px bordered grid */}
        <div className="mb-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-hairline bg-hairline gap-[1px] sm:grid-cols-2 lg:grid-cols-4">
          {data.jobPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: reducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between bg-panel p-6 transition-colors duration-200 hover:bg-surface"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="mono-label text-accent">{pillar.code}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {pillar.focus}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-primary">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {pillar.summary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Skill Matrix (Left) + Softvence Agency Experience (Right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {filterNames.map((name) => {
                const active = activeGroup === name
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setActiveGroup(name)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.07em] transition-all duration-150 ${
                      active
                        ? 'border-accent bg-accent text-black font-medium'
                        : 'border-hairline bg-panel text-muted hover:border-hairline-strong hover:text-primary'
                    }`}
                  >
                    {name}
                  </button>
                )
              })}
            </div>

            <div className="space-y-5">
              {visibleGroups.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-hairline bg-panel p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="mono-label text-primary">{group.group}</h3>
                    <span className="font-mono text-[10px] text-muted">
                      {group.items.length} skills
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-hairline bg-black px-3 py-1 text-xs font-medium text-muted transition-colors duration-150 hover:border-accent/50 hover:text-primary"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="studio-card h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="mono-label text-accent">Agency Track Record</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-primary">
                    {data.experience.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {data.experience.company}
                  </p>
                </div>
                <span className="rounded-full border border-hairline bg-black px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-primary">
                  {data.experience.duration}
                </span>
              </div>

              <ol className="relative mt-6 space-y-4 border-l border-hairline pl-6">
                {data.experience.highlights.map((item) => (
                  <li key={item} className="relative text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-2 h-2 w-2 rounded-full border border-accent bg-black"
                    />
                    <span className="text-primary/90">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
