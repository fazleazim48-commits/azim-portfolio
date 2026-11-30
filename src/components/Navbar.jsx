import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { IMAGES, NAV_LINKS, SITE_CONFIG } from '../data'

export default function Navbar({ activeSection, onNavigate, reducedMotion }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
          ? 'border-b border-hairline bg-bg/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-20 items-center justify-between"
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex items-center gap-3 rounded-full py-1 pr-2 text-primary transition-colors duration-200"
        >
          {/* REPLACE: navbar circular profile photo (1:1 ratio, ~40px) */}
          <img
            src={IMAGES.navAvatar.src}
            alt={IMAGES.navAvatar.alt}
            width={IMAGES.navAvatar.width}
            height={IMAGES.navAvatar.height}
            className="h-10 w-10 rounded-full border border-hairline object-cover transition-colors duration-200 group-hover:border-accent/70"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-primary">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              Shopify Specialist
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  data-active={isActive ? 'true' : 'false'}
                  className={`studio-link text-sm font-medium ${
                    isActive ? 'text-accent hover:text-accent' : ''
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-panel text-primary transition-colors duration-200 hover:border-hairline-strong md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 top-20 z-30 flex flex-col justify-between bg-bg/95 px-6 py-10 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id
                return (
                  <motion.li
                    key={link.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: reducedMotion ? 0 : idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`flex items-baseline gap-4 font-display text-3xl font-semibold tracking-tight ${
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
              <p className="mono-label text-muted">{SITE_CONFIG.role}</p>
              <p className="mt-1 text-sm text-muted">{SITE_CONFIG.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
