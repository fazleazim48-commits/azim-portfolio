import { Award, CheckCircle2, Globe, GraduationCap } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import SplitHeading from './SplitHeading'

export default function About() {
  const { data } = usePortfolio()
  const { about, images, site } = data

  return (
    <section
      id="about"
      className="section-padding relative z-10 border-b border-hairline bg-black"
    >
      <div className="section-container">
        <div className="mb-10 md:mb-12">
          <p className="mono-label text-accent">05 / ABOUT</p>
          <SplitHeading
            text="Analytical rigor meets client-ready craft"
            className="mt-2.5 font-display text-section font-semibold text-primary"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-hairline bg-panel p-2 transition-colors duration-250 hover:border-accent/60">
              <img
                src={images.aboutPortrait.src}
                alt={images.aboutPortrait.alt}
                width={images.aboutPortrait.width}
                height={images.aboutPortrait.height}
                loading="lazy"
                decoding="async"
                className="aspect-[9/11] w-full rounded-xl object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  {site.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {site.englishBadge}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-4">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-body text-primary/90">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="studio-card p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="mono-label text-primary">Education</h3>
              </div>
              <ul className="space-y-3.5">
                {about.education.map((edu) => (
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

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="studio-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="mono-label text-primary">Courses</h3>
                </div>
                <ul className="space-y-2 text-sm text-primary/90">
                  {about.courses.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>

              <div className="studio-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="mono-label text-primary">Languages</h3>
                </div>
                <ul className="space-y-2 text-sm text-primary/90">
                  {about.languages.map((lang) => (
                    <li key={lang}>{lang}</li>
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
