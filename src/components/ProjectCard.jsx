import { useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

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
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    })
  }

  const handlePointerLeave = () => {
    if (!allowTilt) return
    setTilt({ rx: 0, ry: 0 })
  }

  const liveLink = project.links?.find((l) => l.href)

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
        {/* Screenshot frame */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="block w-full overflow-hidden rounded-xl border border-hairline bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </button>
        </div>

        {/* Summary */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="mono-label text-accent">
              {project.index} / {project.category}
            </span>

            <h3 className="mt-3.5 font-display text-2xl font-semibold tracking-tight text-primary">
              {project.title}
            </h3>

            <p className="mt-3.5 text-body text-muted">{project.summary}</p>

            <div className="mt-4 text-xs text-muted">
              <span className="font-mono uppercase tracking-[0.08em] text-primary/70">
                Role:{' '}
              </span>
              <span>{project.role}</span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-hairline bg-black px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
            {liveLink && (
              <a
                href={liveLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-primary px-4 py-2 text-xs"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="studio-btn-secondary px-4 py-2 text-xs"
            >
              <span>Case study</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
