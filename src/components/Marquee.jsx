import { MARQUEE_ITEMS } from '../data'

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-label="Core technologies"
      className="relative z-10 overflow-hidden border-y border-hairline bg-panel/70 py-5 backdrop-blur-sm"
    >
      <div className="flex w-max animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="px-6 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-primary md:px-10 md:text-sm">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-accent/70"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
