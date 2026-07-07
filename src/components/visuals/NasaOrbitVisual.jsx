import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Moon() {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.1
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.1, 2]} />
      <meshStandardMaterial color="#9aa3b2" roughness={1} flatShading />
    </mesh>
  )
}

function Rover() {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.6
    ref.current.position.set(Math.cos(t) * 2, Math.sin(t * 0.6) * 0.6, Math.sin(t) * 2)
  })
  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.15, 0.15, 0.15]} />
      <meshBasicMaterial color="#00e5ff" />
    </mesh>
  )
}

export default function NasaOrbitVisual() {
  return (
    <Canvas camera={{ position: [0, 1.2, 4.5], fov: 45 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={40} color="#4da6ff" />
      <Moon />
      <Rover />
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.005, 8, 128]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.4} />
      </mesh>
    </Canvas>
  )
}
