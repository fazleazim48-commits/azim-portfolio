import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, Menu, Settings, X } from 'lucide-react'
import { NAV_LINKS } from '../data'
import { usePortfolio } from '../context/PortfolioContext'

export default function Navbar({ activeSection, onNavigate, reducedMotion }) {
  const { data, isAuthenticated, openAdmin } = usePortfolio()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate?.(`#${id}`)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-hairline bg-black/85 backdrop-blur-md'
          : 'border-b border-transparent bg-black/40 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-18 items-center justify-between"
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex items-center gap-3 rounded-full py-1 pr-2 text-primary transition-colors duration-200"
        >
          <img
            src={data.images.navAvatar.src}
            alt={data.images.navAvatar.alt}
            width={data.images.navAvatar.width}
            height={data.images.navAvatar.height}
            className="h-9 w-9 rounded-full border border-hairline object-cover transition-colors duration-200 group-hover:border-accent/70"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-primary">
              {data.site.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              Shopify Specialist
            </span>
          </div>
        </a>

        {/* Desktop links + Admin button */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    data-active={isActive ? 'true' : 'false'}
                    className={`studio-link text-xs font-medium tracking-wide ${
                      isActive ? 'text-accent hover:text-accent' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={openAdmin}
            aria-label={isAuthenticated ? 'Open Admin Editor' : 'Admin Sign In'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-150 ${
              isAuthenticated
                ? 'border-accent/50 bg-accent/10 text-accent hover:bg-accent/20'
                : 'border-hairline bg-panel text-muted hover:border-hairline-strong hover:text-primary'
            }`}
          >
            {isAuthenticated ? (
              <Settings className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Lock className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{isAuthenticated ? 'Admin' : 'Login'}</span>
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openAdmin}
            aria-label={isAuthenticated ? 'Open Admin Editor' : 'Admin Sign In'}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[10px] uppercase tracking-[0.08em] ${
              isAuthenticated
                ? 'border-accent/50 bg-accent/10 text-accent'
                : 'border-hairline bg-panel text-muted'
            }`}
          >
            {isAuthenticated ? (
              <Settings className="h-3 w-3" />
            ) : (
              <Lock className="h-3 w-3" />
            )}
            <span>{isAuthenticated ? 'Admin' : 'Login'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-panel text-primary"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-18 z-30 flex flex-col justify-between bg-black/95 px-6 py-10 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id
                return (
                  <motion.li
                    key={link.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: reducedMotion ? 0 : idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`flex items-baseline gap-4 font-display text-2xl font-semibold tracking-tight ${
                        isActive ? 'text-accent' : 'text-primary'
                      }`}
                    >
                      <span className="font-mono text-xs text-muted">
                        0{idx + 1}
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>

            <div className="border-t border-hairline pt-6">
              <p className="mono-label text-muted">{data.site.role}</p>
              <p className="mt-1 text-sm text-muted">{data.site.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
