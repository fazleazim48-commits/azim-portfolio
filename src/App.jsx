import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  useDeviceProfile,
  usePrefersReducedMotion,
} from './hooks/usePrefersReducedMotion'
import { PortfolioProvider } from './context/PortfolioContext'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import HeroScene from './components/HeroScene'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import SkillsExperience from './components/SkillsExperience'
import Work from './components/Work'
import Services from './components/Services'
import Process from './components/Process'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminAuthModal from './components/AdminAuthModal'
import AdminDashboard from './components/AdminDashboard'

gsap.registerPlugin(ScrollTrigger)

function PortfolioShell() {
  const reducedMotion = usePrefersReducedMotion()
  const { isLowEnd, hasFinePointer } = useDeviceProfile()

  const [heroReady, setHeroReady] = useState(reducedMotion)
  const [heroInView, setHeroInView] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')

  const heroRef = useRef(null)
  const lenisRef = useRef(null)
  const scrollProgressRef = useRef(0)
  const invalidateRef = useRef(null)

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const update = (time) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) return

    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
        invalidateRef.current?.()
      },
    })

    return () => trigger.kill()
  }, [reducedMotion])

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    let inViewport = true
    const syncVisibility = () => {
      setHeroInView(inViewport && !document.hidden)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting
        syncVisibility()
      },
      { threshold: 0.05 }
    )

    observer.observe(heroEl)
    document.addEventListener('visibilitychange', syncVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  useEffect(() => {
    const sectionIds = [
      'hero',
      'skills',
      'work',
      'services',
      'process',
      'about',
      'contact',
    ]
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        { rootMargin: '-40% 0px -45% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  const handleNavigate = useCallback(
    (target) => {
      const el = document.querySelector(target)
      if (!el) return
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -40 })
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion]
  )

  return (
    <div className="relative min-h-screen bg-black text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30"
      />

      <Cursor enabled={hasFinePointer && !reducedMotion} />

      <Loader reducedMotion={reducedMotion} onComplete={handleLoaderComplete} />

      <HeroScene
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
        heroInView={heroInView}
        isLowEnd={isLowEnd}
        invalidateRef={invalidateRef}
      />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        reducedMotion={reducedMotion}
      />

      <main id="main-content">
        <Hero
          heroRef={heroRef}
          ready={heroReady}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />
        <Marquee />
        <SkillsExperience reducedMotion={reducedMotion} />
        <Work
          allowTilt={hasFinePointer && !reducedMotion}
          reducedMotion={reducedMotion}
        />
        <Services />
        <Process reducedMotion={reducedMotion} />
        <About />
        <Testimonials />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />

      <AdminAuthModal reducedMotion={reducedMotion} />
      <AdminDashboard reducedMotion={reducedMotion} />
    </div>
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  )
}
