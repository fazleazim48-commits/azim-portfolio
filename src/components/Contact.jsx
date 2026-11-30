import { useState } from 'react'
import { Download, ExternalLink, Mail, Phone, Send } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import SplitHeading from './SplitHeading'

export default function Contact() {
  const { data } = usePortfolio()
  const { contact, site } = data

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const isPlaceholderEndpoint = site.formspreeEndpoint.includes('REPLACE_FORM_ID')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        state: 'error',
        message: 'Please fill in your name, email, and message.',
      })
      return
    }

    if (isPlaceholderEndpoint) {
      setStatus({
        state: 'placeholder',
        message:
          'Form endpoint is currently a placeholder. Update Formspree Endpoint inside the Admin Panel (About & Contact tab) or use direct contact links.',
      })
      return
    }

    setStatus({ state: 'submitting', message: '' })
    try {
      const response = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Submission failed')

      setForm({ name: '', email: '', message: '' })
      setStatus({
        state: 'success',
        message: 'Message sent. Thank you — I will respond shortly.',
      })
    } catch {
      setStatus({
        state: 'error',
        message:
          'Could not send right now. Please try again or reach out directly via LinkedIn or phone.',
      })
    }
  }

  return (
    <section
      id="contact"
      className="section-padding relative z-10 bg-panel/40"
    >
      <div className="section-container">
        <div className="mb-10 md:mb-12">
          <p className="mono-label text-accent">06 / CONTACT</p>
          <SplitHeading
            text="Let's build something sharp"
            className="mt-2.5 font-display text-section font-semibold text-primary"
          />
          <p className="mt-3 max-w-xl text-body text-muted">
            Available for Shopify Specialist roles, Frontend Developer positions, and custom client builds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="studio-card space-y-5 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mono-label mb-2 block text-primary/80"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-hairline bg-black px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mono-label mb-2 block text-primary/80"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-hairline bg-black px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mono-label mb-2 block text-primary/80"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, store, or project scope..."
                className="w-full resize-y rounded-xl border border-hairline bg-black px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            {status.message && (
              <p
                role="status"
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                  status.state === 'success'
                    ? 'border-accent/40 bg-accent/10 text-accent'
                    : status.state === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-300'
                      : 'border-hairline-strong bg-black text-muted'
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="studio-btn-primary disabled:opacity-60"
              >
                <span>
                  {status.state === 'submitting' ? 'Sending...' : 'Send message'}
                </span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                Direct reply within 24h
              </span>
            </div>
          </form>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="studio-card space-y-5 p-6 sm:p-8">
              <h3 className="mono-label text-primary">Direct contact</h3>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <span className="mono-label block text-[10px]">Phone</span>
                    <a href={contact.phoneHref} className="studio-link mt-1 text-primary">
                      {contact.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <span className="mono-label block text-[10px]">Email</span>
                    {contact.emailHref ? (
                      <a href={contact.emailHref} className="studio-link mt-1 text-primary">
                        {contact.email}
                      </a>
                    ) : (
                      <span className="mt-1 inline-block font-mono text-xs text-muted">
                        {contact.email}
                      </span>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="mono-label block text-[10px]">LinkedIn</span>
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-link mt-1 text-primary"
                    >
                      linkedin.com/in/fazle-azim
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="mono-label block text-[10px]">GitHub</span>
                    {contact.githubHref ? (
                      <a
                        href={contact.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link mt-1 text-primary"
                      >
                        {contact.githubLabel}
                      </a>
                    ) : (
                      <span className="mt-1 inline-block font-mono text-xs text-muted">
                        {contact.githubLabel}
                      </span>
                    )}
                  </div>
                </li>
              </ul>

              <div className="border-t border-hairline pt-5">
                <a
                  href={site.cvUrl}
                  download
                  className="studio-btn-secondary w-full justify-center"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-panel px-6 py-4">
              <p className="mono-label text-muted">Location</p>
              <p className="mt-1.5 text-sm text-primary">{site.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
