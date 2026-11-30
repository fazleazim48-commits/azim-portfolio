import { useState } from 'react'
import { Download, ExternalLink, Mail, Phone, Send } from 'lucide-react'
import { CONTACT_INFO, SITE_CONFIG } from '../data'
import SplitHeading from './SplitHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const isPlaceholderEndpoint = SITE_CONFIG.formspreeEndpoint.includes(
    'REPLACE_FORM_ID'
  )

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
          'Form endpoint is currently a placeholder. Set formspreeEndpoint in src/data.js (or wire EmailJS) to enable live submissions, or use the direct links alongside.',
      })
      return
    }

    setStatus({ state: 'submitting', message: '' })
    try {
      const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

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
    <section id="contact" className="section-padding relative z-10 border-t border-hairline">
      <div className="section-container">
        <div className="mb-12 md:mb-16">
          <p className="mono-label text-accent">06 / CONTACT</p>
          <SplitHeading
            text="Let's build something sharp"
            className="mt-3 font-display text-section font-semibold tracking-tight text-primary"
          />
          <p className="mt-4 max-w-xl text-body text-muted">
            Available for Shopify store builds, custom Liquid engineering, React/MERN applications, and agency collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Form */}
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
                  className="w-full rounded-xl border border-hairline bg-bg px-4 py-3 text-sm text-primary placeholder:text-muted/60 transition-colors duration-200 focus:border-accent focus:outline-none"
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
                  className="w-full rounded-xl border border-hairline bg-bg px-4 py-3 text-sm text-primary placeholder:text-muted/60 transition-colors duration-200 focus:border-accent focus:outline-none"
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
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your store, product, timeline, or role..."
                className="w-full resize-y rounded-xl border border-hairline bg-bg px-4 py-3 text-sm text-primary placeholder:text-muted/60 transition-colors duration-200 focus:border-accent focus:outline-none"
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
                      : 'border-hairline-strong bg-bg text-muted'
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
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

              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                Direct reply within 24h
              </span>
            </div>
          </form>

          {/* Direct Contact Details & CV */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="studio-card space-y-6 p-6 sm:p-8">
              <h3 className="mono-label text-primary">Direct contact</h3>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <span className="mono-label block text-[10px]">Phone</span>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="studio-link mt-1 text-primary"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <span className="mono-label block text-[10px]">Email</span>
                    {CONTACT_INFO.emailHref ? (
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="studio-link mt-1 text-primary"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    ) : (
                      /* REPLACE: real email address in src/data.js */
                      <span className="mt-1 inline-block font-mono text-xs text-muted">
                        {CONTACT_INFO.email}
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
                      href={CONTACT_INFO.linkedin}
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
                    {CONTACT_INFO.githubHref ? (
                      <a
                        href={CONTACT_INFO.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link mt-1 text-primary"
                      >
                        {CONTACT_INFO.githubLabel}
                      </a>
                    ) : (
                      /* REPLACE: real GitHub URL in src/data.js */
                      <span className="mt-1 inline-block font-mono text-xs text-muted">
                        {CONTACT_INFO.githubLabel}
                      </span>
                    )}
                  </div>
                </li>
              </ul>

              <div className="border-t border-hairline pt-6">
                {/* REPLACE: place real cv.pdf in public/cv.pdf */}
                <a
                  href={SITE_CONFIG.cvUrl}
                  download
                  className="studio-btn-secondary w-full justify-center"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-panel/60 px-6 py-5">
              <p className="mono-label text-muted">Base &amp; Availability</p>
              <p className="mt-2 text-sm text-primary">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
