import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({
  project,
  reversed,
  onSelect,
  allowTilt,
}) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handlePointerMove = (e) => {
    if (!allowTilt || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5 // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    // Max 6 degrees tilt toward cursor
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 12).toFixed(2)),
    })
  }

  const handlePointerLeave = () => {
    if (!allowTilt) return
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        allowTilt
          ? {
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease'
                  : 'transform 120ms ease-out, border-color 250ms ease',
            }
          : undefined
      }
      className="group studio-card overflow-hidden p-5 sm:p-7 lg:p-8"
    >
      <div
        className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 ${
          reversed ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        {/* Mockup frame */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="block w-full overflow-hidden rounded-xl border border-hairline bg-bg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {/* REPLACE: project screenshot/mockup (unique WebP per project) */}
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </button>
        </div>

        {/* Project summary */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="mono-label text-accent/90">
                {project.index} / {project.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-4 text-body text-muted">{project.summary}</p>

            <div className="mt-5 text-xs text-muted">
              <span className="font-mono uppercase tracking-[0.08em] text-primary/70">
                Role:{' '}
              </span>
              <span>{project.role}</span>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-hairline bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-hairline pt-6">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="studio-btn-secondary px-5 py-2.5 text-xs"
            >
              <span>Inspect case study</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </button>

            {project.note && (
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                {project.note}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
