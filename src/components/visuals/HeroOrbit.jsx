import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { useRef } from 'react'

function OrbitRings() {
  const group = useRef()

  useFrame((_, delta) => {
    group.current.rotation.z += delta * 0.05
    group.current.rotation.x += delta * 0.02
  })

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.2, 0.01, 8, 128]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.8, 0.008, 8, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 1.6, 0.9, 0]}>
        <torusGeometry args={[3.4, 0.006, 8, 128]} />
        <meshBasicMaterial color="#4da6ff" transparent opacity={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#00e5ff" wireframe />
      </mesh>
    </group>
  )
}

export default function HeroOrbit() {
  return (
    <Canvas
      className="!absolute inset-0 -z-10 pointer-events-none"
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ alpha: true }}
    >
      <Stars radius={40} depth={20} count={1200} factor={2} fade speed={0.5} />
      <OrbitRings />
    </Canvas>
  )
}
