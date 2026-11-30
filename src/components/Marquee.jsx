import { usePortfolio } from '../context/PortfolioContext'

export default function Marquee() {
  const { data } = usePortfolio()
  const repeated = [...data.marqueeItems, ...data.marqueeItems]

  return (
    <div
      aria-label="Core technologies"
      className="relative z-10 overflow-hidden border-y border-hairline bg-panel py-4"
    >
      <div className="flex w-max animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-primary md:px-9">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-accent/60"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
