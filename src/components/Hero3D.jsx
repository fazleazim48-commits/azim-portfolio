import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function AmbientRing({ scrollProgressRef, pointerRef, isLowEnd }) {
  const groupRef = useRef(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollProgressRef.current ?? 0
    const mx = pointerRef.current?.x ?? 0
    const my = pointerRef.current?.y ?? 0

    if (groupRef.current) {
      const heroLeave = Math.min(p * 3, 1)
      const targetScale = 1 - heroLeave * 0.35
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05)
      groupRef.current.scale.setScalar(s)
      groupRef.current.rotation.y += dt * 0.08
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        p * 0.5 - my * 0.14,
        0.04
      )
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        (isLowEnd ? 0 : 1.55) + mx * 0.18,
        0.04
      )
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.15, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      my * 0.12 - p * 0.3,
      0.04
    )
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef} position={[isLowEnd ? 0 : 1.55, 0, -0.8]}>
      {/* Minimal wireframe icosahedron behind portrait */}
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#F5F5F7" wireframe transparent opacity={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.005, 8, isLowEnd ? 48 : 84]} />
        <meshBasicMaterial color="#C8FF3D" transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function ParticleField({ count, pointerRef, scrollProgressRef }) {
  const pointsRef = useRef(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 12.9898
      const r1 = Math.abs(Math.sin(seed) * 43758.5453) % 1
      const r2 = Math.abs(Math.sin(seed * 1.7) * 28461.1234) % 1
      const r3 = Math.abs(Math.sin(seed * 2.3) * 19384.5678) % 1
      arr[i * 3] = (r1 - 0.5) * 12
      arr[i * 3 + 1] = (r2 - 0.5) * 8
      arr[i * 3 + 2] = -1.8 - r3 * 4.5
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    const mx = pointerRef.current?.x ?? 0
    const my = pointerRef.current?.y ?? 0
    const p = scrollProgressRef.current ?? 0
    pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.012
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, -mx * 0.25, 0.04)
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      -my * 0.18 + p * 0.45,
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
        color="#F5F5F7"
        size={0.02}
        sizeAttenuation
        transparent
        opacity={0.22}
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
      <ParticleField
        count={isLowEnd ? 70 : 180}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />
      <AmbientRing
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        isLowEnd={isLowEnd}
      />
    </Canvas>
  )
}
