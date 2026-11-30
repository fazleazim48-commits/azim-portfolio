import { Component, Suspense, lazy } from 'react'

const LazyHero3D = lazy(() => import('./Hero3D'))

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function StaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -right-[15%] top-[8%] h-[520px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200,255,61,0.22) 0%, rgba(13,13,15,0) 70%)',
        }}
      />
      <div
        className="absolute -left-[10%] bottom-[10%] h-[420px] w-[420px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(244,244,241,0.12) 0%, rgba(5,5,5,0) 70%)',
        }}
      />
    </div>
  )
}

export default function HeroScene({
  reducedMotion,
  scrollProgressRef,
  heroInView,
  isLowEnd,
  invalidateRef,
}) {
  if (reducedMotion) {
    return <StaticBackdrop />
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        opacity: heroInView ? 1 : 0.28,
        transition: 'opacity 500ms ease',
      }}
    >
      <StaticBackdrop />
      <WebGLErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <LazyHero3D
            scrollProgressRef={scrollProgressRef}
            heroInView={heroInView}
            isLowEnd={isLowEnd}
            invalidateRef={invalidateRef}
          />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}
