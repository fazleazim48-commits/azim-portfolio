import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { getDefaultHint } from '../utils/auth'

export default function AdminAuthModal({ reducedMotion }) {
  const { authModalOpen, setAuthModalOpen, login } = usePortfolio()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const defaultHint = getDefaultHint()

  useEffect(() => {
    if (!authModalOpen) return
    setError('')
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setAuthModalOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [authModalOpen, setAuthModalOpen])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await login(email, password)
    setLoading(false)
    if (!res.ok) {
      setError(res.error || 'Authentication failed.')
    } else {
      setPassword('')
    }
  }

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          key="admin-auth-backdrop"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-auth-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-hairline-strong bg-panel p-6 shadow-panel-lift sm:p-8"
          >
            <div className="flex items-start justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="mono-label text-accent">PORTFOLIO CMS</p>
                  <h2
                    id="admin-auth-title"
                    className="font-display text-xl font-semibold text-primary"
                  >
                    Admin Sign In
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close login modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-bg text-muted transition-colors hover:border-hairline-strong hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mono-label mb-1.5 block text-primary/80"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fazleazim.dev"
                  className="w-full rounded-xl border border-hairline bg-bg px-4 py-2.5 text-sm text-primary placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mono-label mb-1.5 block text-primary/80"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-hairline bg-bg px-4 py-2.5 text-sm text-primary placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                >
                  {error}
                </p>
              )}

              {defaultHint && (
                <div className="rounded-xl border border-hairline bg-bg px-3.5 py-3 text-xs text-muted">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                    First-time login
                  </span>
                  <p className="mt-1">
                    Email: <code className="text-primary">{defaultHint.email}</code>
                    <br />
                    Password: <code className="text-primary">{defaultHint.password}</code>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(defaultHint.email)
                      setPassword(defaultHint.password)
                    }}
                    className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-accent underline underline-offset-4 hover:text-primary"
                  >
                    Autofill default credentials
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="studio-btn-primary w-full justify-center py-3 disabled:opacity-60"
              >
                {loading ? 'Verifying...' : 'Unlock Admin Panel'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
