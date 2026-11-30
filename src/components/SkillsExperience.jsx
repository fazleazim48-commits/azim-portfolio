import { EXPERIENCE, SKILL_GROUPS } from '../data'
import SplitHeading from './SplitHeading'

export default function SkillsExperience() {
  return (
    <section id="skills" className="section-padding relative z-10 border-t border-hairline">
      <div className="section-container">
        <div className="mb-12 md:mb-16">
          <p className="mono-label text-accent">04 / SKILLS &amp; EXPERIENCE</p>
          <SplitHeading
            text="Technical depth & agency delivery"
            className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: grouped skill tags */}
          <div className="space-y-7 lg:col-span-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.group}
                className="border-b border-hairline pb-6 last:border-b-0 last:pb-0"
              >
                <h3 className="mono-label mb-3.5 text-primary/80">{group.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-hairline bg-panel px-3.5 py-1.5 text-xs font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right column: Softvence agency experience timeline */}
          <div className="lg:col-span-6">
            <div className="studio-card relative h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-6">
                <div>
                  <span className="mono-label text-accent">Agency Experience</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-primary">
                    {EXPERIENCE.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{EXPERIENCE.company}</p>
                </div>
                <span className="rounded-full border border-hairline bg-bg px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-primary">
                  {EXPERIENCE.duration}
                </span>
              </div>

              <ol className="relative mt-6 space-y-4 border-l border-hairline pl-6">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="relative text-sm leading-relaxed text-muted">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-2 h-2 w-2 rounded-full border border-accent bg-bg"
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
