import { useEffect, useRef, useState } from 'react'

export default function Cursor({ enabled }) {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const interactiveSelector =
      'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'

    const handleMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target?.closest?.(interactiveSelector)
      setHovering(Boolean(target))
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.65 : 1})`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled, hovering, visible])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-colors duration-150 ${
          hovering ? 'bg-accent' : 'bg-primary'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 h-7 w-7 rounded-full border transition-colors duration-200 ${
          hovering ? 'border-accent/80 bg-accent/10' : 'border-primary/35'
        }`}
      />
    </div>
  )
}
