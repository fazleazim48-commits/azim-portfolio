import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'

export default function ProjectModal({ project, onClose, reducedMotion }) {
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    setSlideIndex(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return

    const slidesCount = project.carouselSlides?.length || 0
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (slidesCount > 1 && e.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev + 1) % slidesCount)
      }
      if (slidesCount > 1 && e.key === 'ArrowLeft') {
        setSlideIndex((prev) => (prev - 1 + slidesCount) % slidesCount)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-hairline-strong bg-panel p-6 shadow-panel-lift sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <p className="mono-label text-accent">
                  {project.index} / {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-bg text-primary transition-colors duration-200 hover:border-accent/60 hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Media: Carousel for Shopify Client Work, or single project image */}
            <div className="mt-6">
              {project.carouselSlides && project.carouselSlides.length > 0 ? (
                <div>
                  <div className="relative overflow-hidden rounded-xl border border-hairline bg-bg">
                    {/* REPLACE: individual Shopify store mockup screenshots */}
                    <img
                      src={project.carouselSlides[slideIndex].src}
                      alt={project.carouselSlides[slideIndex].alt}
                      width={project.carouselSlides[slideIndex].width}
                      height={project.carouselSlides[slideIndex].height}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      {project.carouselSlides[slideIndex].caption} ({slideIndex + 1}/
                      {project.carouselSlides.length})
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) =>
                              (prev - 1 + project.carouselSlides.length) %
                              project.carouselSlides.length
                          )
                        }
                        aria-label="Previous store screenshot"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-bg text-primary transition-colors duration-150 hover:border-hairline-strong"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) => (prev + 1) % project.carouselSlides.length
                          )
                        }
                        aria-label="Next store screenshot"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-bg text-primary transition-colors duration-150 hover:border-hairline-strong"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-hairline bg-bg">
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Structured details: Role, Stack, What I built */}
            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <div>
                <h4 className="mono-label">Role</h4>
                <p className="mt-2 text-sm text-primary">{project.role}</p>
              </div>
              <div>
                <h4 className="mono-label">Stack</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-hairline bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-primary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-hairline pt-6">
              <h4 className="mono-label">What I built</h4>
              <ul className="mt-3 space-y-2.5">
                {project.whatIBuilt.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-primary/90"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Note or Links */}
            {(project.note || (project.links && project.links.length > 0)) && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
                {project.note && (
                  <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">
                    {project.note}
                  </p>
                )}

                {project.links && project.links.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    {project.links.map((link) =>
                      link.href ? (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="studio-btn-secondary px-4 py-2 text-xs"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          key={link.label}
                          title="Replace placeholder URL in src/data.js"
                          className="inline-flex items-center gap-2 rounded-full border border-dashed border-hairline bg-bg px-4 py-2 font-mono text-xs text-muted"
                        >
                          <span>{link.label}:</span>
                          <span className="text-primary/70">{link.placeholder}</span>
                        </span>
                      )
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
