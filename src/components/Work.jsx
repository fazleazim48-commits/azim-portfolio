import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import SplitHeading from './SplitHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Work({ allowTilt, reducedMotion }) {
  const { data } = usePortfolio()
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="work" className="section-padding relative z-10 border-b border-hairline">
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mono-label text-accent">02 / SELECTED WORK</p>
            <SplitHeading
              text="Featured Project"
              className="mt-2.5 font-display text-section font-semibold text-primary"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Live production work shipped end-to-end. Additional client builds and admin additions can be managed anytime via the Admin portal.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {data.projects.map((project, index) => (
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
