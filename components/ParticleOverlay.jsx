'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function SugarDust() {
  const points = useRef()
  const geometry = useMemo(() => {
    const positions = new Float32Array(90 * 3)
    for (let i = 0; i < 90; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7
      positions[i * 3 + 2] = Math.random() * 2
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (!points.current) return
    points.current.rotation.z = Math.sin(clock.elapsedTime * 0.08) * 0.035
    points.current.position.y = Math.sin(clock.elapsedTime * 0.14) * 0.12
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#fff4dc" size={0.022} transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Petals() {
  const group = useRef()
  const petals = useMemo(() => Array.from({ length: 7 }, (_, i) => ({
    x: (Math.random() - 0.5) * 8,
    y: (Math.random() - 0.5) * 6,
    z: Math.random(),
    scale: 0.04 + Math.random() * 0.06,
    speed: 0.08 + Math.random() * 0.08,
    offset: i,
  })), [])

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.children.forEach((petal, i) => {
      const data = petals[i]
      petal.position.y -= data.speed * 0.008
      petal.position.x += Math.sin(clock.elapsedTime * 0.25 + data.offset) * 0.0008
      petal.rotation.z += 0.0015
      if (petal.position.y < -3.2) petal.position.y = 3.2
    })
  })

  return (
    <group ref={group}>
      {petals.map((petal, i) => (
        <mesh key={i} position={[petal.x, petal.y, petal.z]} rotation={[0, 0, i]} scale={petal.scale}>
          <circleGeometry args={[1, 10]} />
          <meshBasicMaterial color="#eec7bd" transparent opacity={0.22} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

export default function ParticleOverlay() {
  return (
    <div className="particle-layer" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 5], fov: 48 }} gl={{ alpha: true, antialias: false }}>
        <SugarDust />
        <Petals />
      </Canvas>
    </div>
  )
}
