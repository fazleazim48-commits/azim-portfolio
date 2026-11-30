import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function SculpturalCore({ scrollProgressRef, pointerRef, isLowEnd }) {
  const groupRef = useRef(null)
  const innerRef = useRef(null)
  const wireRef = useRef(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollProgressRef.current ?? 0
    const mx = pointerRef.current?.x ?? 0
    const my = pointerRef.current?.y ?? 0

    if (groupRef.current) {
      // Scale down and drift subtly as user leaves hero and moves across sections
      const heroLeave = Math.min(p * 3.2, 1)
      const targetX = (isLowEnd ? 0.25 : 1.35) - heroLeave * (isLowEnd ? 0.2 : 0.45) + mx * 0.28
      const targetY = 0.08 - heroLeave * 0.35 + my * 0.2
      const targetZ = -heroLeave * 1.4
      const targetScale = 1 - heroLeave * 0.42

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.06)
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.06)
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.06)
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.06)
      groupRef.current.scale.setScalar(s)

      // Continuous subtle rotation + scroll-driven story tilt
      groupRef.current.rotation.y += dt * 0.16
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        p * 0.85 - my * 0.25,
        0.05
      )
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.1
      wireRef.current.rotation.z += dt * 0.07
    }

    // Subtle camera drift per section
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.22, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      my * 0.16 - p * 0.45,
      0.04
    )
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef} position={[isLowEnd ? 0.25 : 1.35, 0.08, 0]}>
      {/* Dark metallic distorted core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.18, isLowEnd ? 2 : 5]} />
        <MeshDistortMaterial
          color="#101114"
          metalness={0.88}
          roughness={0.22}
          distort={isLowEnd ? 0.2 : 0.3}
          speed={1.35}
        />
      </mesh>

      {/* Architectural outer wireframe shell */}
      <mesh ref={wireRef} scale={1.34}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#F4F4F1"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Faint accent rim ring */}
      <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.68, 0.006, 8, isLowEnd ? 48 : 84]} />
        <meshBasicMaterial color="#C8FF3D" transparent opacity={0.32} />
      </mesh>
    </group>
  )
}

function ParticleField({ count, pointerRef, scrollProgressRef }) {
  const pointsRef = useRef(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean depth
      const seed = (i + 1) * 12.9898
      const r1 = Math.abs(Math.sin(seed) * 43758.5453) % 1
      const r2 = Math.abs(Math.sin(seed * 1.7) * 28461.1234) % 1
      const r3 = Math.abs(Math.sin(seed * 2.3) * 19384.5678) % 1
      arr[i * 3] = (r1 - 0.5) * 11
      arr[i * 3 + 1] = (r2 - 0.5) * 7.5
      arr[i * 3 + 2] = -1.5 - r3 * 4.5
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    const mx = pointerRef.current?.x ?? 0
    const my = pointerRef.current?.y ?? 0
    const p = scrollProgressRef.current ?? 0
    pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.018
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, -mx * 0.35, 0.04)
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      -my * 0.25 + p * 0.6,
      0.04
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F4F4F1"
        size={0.024}
        sizeAttenuation
        transparent
        opacity={0.32}
        depthWrite={false}
      />
    </points>
  )
}

function SceneController({ invalidateRef }) {
  const { invalidate } = useThree()
  useEffect(() => {
    invalidateRef.current = invalidate
    return () => {
      invalidateRef.current = null
    }
  }, [invalidate, invalidateRef])
  return null
}

export default function Hero3D({
  scrollProgressRef,
  heroInView,
  isLowEnd,
  invalidateRef,
}) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (isLowEnd) return
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [isLowEnd])

  return (
    <Canvas
      dpr={isLowEnd ? [1, 1.25] : [1, 1.5]}
      frameloop={heroInView ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{
        alpha: true,
        antialias: !isLowEnd,
        powerPreference: 'high-performance',
      }}
      style={{ pointerEvents: 'none', background: 'transparent' }}
    >
      <SceneController invalidateRef={invalidateRef} />

      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 4, 4]} intensity={0.9} color="#F4F4F1" />
      {/* Accent rim light */}
      <pointLight position={[-3.2, 2.2, 2.2]} intensity={14} distance={9} color="#C8FF3D" />
      <pointLight position={[3.5, -2.5, -1.5]} intensity={6} distance={8} color="#788090" />

      <ParticleField
        count={isLowEnd ? 90 : 260}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />
      <SculpturalCore
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        isLowEnd={isLowEnd}
      />
    </Canvas>
  )
}
