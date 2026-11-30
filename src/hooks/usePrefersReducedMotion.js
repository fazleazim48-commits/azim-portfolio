import { useEffect, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function useDeviceProfile() {
  const [profile, setProfile] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isLowEnd: false, hasFinePointer: true }
    }
    const isMobile = window.innerWidth < 768
    const cores = navigator.hardwareConcurrency || 8
    const saveData = navigator.connection?.saveData || false
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    return {
      isMobile,
      isLowEnd: isMobile || cores <= 4 || saveData,
      hasFinePointer,
    }
  })

  useEffect(() => {
    const update = () => {
      const isMobile = window.innerWidth < 768
      const cores = navigator.hardwareConcurrency || 8
      const saveData = navigator.connection?.saveData || false
      const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      setProfile({
        isMobile,
        isLowEnd: isMobile || cores <= 4 || saveData,
        hasFinePointer,
      })
    }
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  return profile
}
