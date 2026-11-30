import { SHOW_TESTIMONIALS, TESTIMONIALS_PLACEHOLDER } from '../data'
import SplitHeading from './SplitHeading'

// Built ready to activate, hidden by default via SHOW_TESTIMONIALS = false in src/data.js.
// Never ship fabricated reviews; replace placeholder items in TESTIMONIALS_PLACEHOLDER first.
export default function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null

  return (
    <section
      id="testimonials"
      className="section-padding relative z-10 border-t border-hairline"
    >
      <div className="section-container">
        <div className="mb-12">
          <p className="mono-label text-accent">TESTIMONIALS</p>
          <SplitHeading
            text="Client & team feedback"
            className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS_PLACEHOLDER.map((item) => (
            <blockquote key={item.id} className="studio-card p-6 sm:p-8">
              <p className="text-body text-primary/90">“{item.quote}”</p>
              <footer className="mt-6 border-t border-hairline pt-4">
                <p className="text-sm font-medium text-primary">{item.author}</p>
                <p className="mono-label mt-0.5">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
