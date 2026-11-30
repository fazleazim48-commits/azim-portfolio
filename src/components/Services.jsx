import { usePortfolio } from '../context/PortfolioContext'
import SplitHeading from './SplitHeading'

export default function Services() {
  const { data } = usePortfolio()

  return (
    <section
      id="services"
      className="section-padding relative z-10 border-b border-hairline bg-black"
    >
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mono-label text-accent">03 / SERVICES</p>
            <SplitHeading
              text="What I do"
              className="mt-2.5 font-display text-section font-semibold text-primary"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Web development is the foundation; Shopify engineering is where I go deepest.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.services.map((service) => (
            <article
              key={service.number}
              className="studio-card flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="mono-label text-accent">{service.number}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-hairline-strong"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-body text-muted">{service.description}</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-4">
                {service.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-hairline bg-black px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
