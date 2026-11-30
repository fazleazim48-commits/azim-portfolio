import { useEffect, useRef } from 'react'

export default function Cursor({ enabled }) {
  const wrapperRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let isHovering = false
    let isVisible = false
    let rafId = 0

    const interactiveSelector =
      'a, button, input, textarea, select, label, [role="button"], [data-cursor="interactive"]'

    const syncAppearance = () => {
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = isVisible ? '1' : '0'
      }
      if (dotRef.current) {
        dotRef.current.style.backgroundColor = isHovering ? '#C8FF3D' : '#F5F5F7'
      }
      if (ringRef.current) {
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(200, 255, 61, 0.8)'
          : 'rgba(245, 245, 247, 0.35)'
        ringRef.current.style.backgroundColor = isHovering
          ? 'rgba(200, 255, 61, 0.1)'
          : 'transparent'
      }
    }

    const handleMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!isVisible) {
        isVisible = true
        ringX = mouseX
        ringY = mouseY
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const nextHover = Boolean(e.target?.closest?.(interactiveSelector))
      if (nextHover !== isHovering) {
        isHovering = nextHover
        syncAppearance()
      } else if (wrapperRef.current && wrapperRef.current.style.opacity !== '1') {
        syncAppearance()
      }
    }

    const handleLeave = () => {
      isVisible = false
      syncAppearance()
    }

    const handleEnter = () => {
      isVisible = true
      syncAppearance()
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22
      ringY += (mouseY - ringY) * 0.22
      if (ringRef.current) {
        const scale = isHovering ? 1.55 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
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
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[60] transition-opacity duration-150"
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-primary transition-colors duration-150"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-primary/35 transition-colors duration-150"
      />
    </div>
  )
}
