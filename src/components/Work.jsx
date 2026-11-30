import { useState } from 'react'
import { PROJECTS } from '../data'
import SplitHeading from './SplitHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Work({ allowTilt, reducedMotion }) {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="work" className="section-padding relative z-10">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mono-label text-accent">01 / WORK</p>
            <SplitHeading
              text="Selected Work"
              className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Production Shopify builds alongside full-stack React and MERN web applications. Select any project to inspect role, stack, and deliverables.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:gap-10">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              onSelect={setSelectedProject}
              allowTilt={allowTilt}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        reducedMotion={reducedMotion}
      />
    </section>
  )
}
