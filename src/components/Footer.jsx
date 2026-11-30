import { ArrowUp, Lock, Settings } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

export default function Footer({ onNavigate }) {
  const { data, isAuthenticated, openAdmin } = usePortfolio()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-hairline bg-black py-8">
      <div className="section-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span>
            © {year} {data.site.name}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em]">
            {data.site.role}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={openAdmin}
            className="studio-link font-mono text-[11px] uppercase tracking-[0.08em]"
          >
            {isAuthenticated ? (
              <Settings className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            )}
            <span>{isAuthenticated ? 'Admin Panel' : 'Admin Login'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.('#hero')}
            className="studio-link font-mono text-[11px] uppercase tracking-[0.08em]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
