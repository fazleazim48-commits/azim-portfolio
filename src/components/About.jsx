import { CheckCircle2, GraduationCap, Award, Globe } from 'lucide-react'
import { ABOUT_DATA, IMAGES, SITE_CONFIG } from '../data'
import SplitHeading from './SplitHeading'

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative z-10 border-t border-hairline bg-panel/35"
    >
      <div className="section-container">
        <div className="mb-12 md:mb-16">
          <p className="mono-label text-accent">05 / ABOUT</p>
          <SplitHeading
            text="Analytical rigor meets client-ready craft"
            className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait column */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-hairline bg-panel p-2 transition-colors duration-250 hover:border-accent/60">
              {/* REPLACE: portrait, about section (separate image and crop from navbar photo) */}
              <img
                src={IMAGES.aboutPortrait.src}
                alt={IMAGES.aboutPortrait.alt}
                width={IMAGES.aboutPortrait.width}
                height={IMAGES.aboutPortrait.height}
                loading="lazy"
                decoding="async"
                className="aspect-[9/11] w-full rounded-xl object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  {SITE_CONFIG.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {SITE_CONFIG.englishBadge}
                </span>
              </div>
            </div>
          </div>

          {/* Bio + Education + Courses + Languages */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body text-primary/90">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Education */}
            <div className="studio-card p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="mono-label text-primary">Education</h3>
              </div>
              <ul className="space-y-4">
                {ABOUT_DATA.education.map((edu) => (
                  <li
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 border-b border-hairline pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-medium text-primary">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-muted">{edu.institution}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-accent">
                      {edu.result}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses & Languages */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="studio-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="mono-label text-primary">Courses</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted">
                  {ABOUT_DATA.courses.map((course) => (
                    <li key={course} className="text-primary/90">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="studio-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="mono-label text-primary">Languages</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted">
                  {ABOUT_DATA.languages.map((lang) => (
                    <li key={lang} className="text-primary/90">
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
