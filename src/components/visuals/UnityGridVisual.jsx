import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function FloatingObject() {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.3
    ref.current.rotation.y += delta * 0.4
  })
  return (
    <mesh ref={ref} position={[0, 0.4, 0]}>
      <octahedronGeometry args={[0.7, 0]} />
      <meshBasicMaterial color="#8b5cf6" wireframe />
    </mesh>
  )
}

export default function UnityGridVisual() {
  return (
    <Canvas camera={{ position: [2.5, 1.6, 3], fov: 50 }}>
      <gridHelper args={[8, 16, '#8b5cf6', '#2a2d3a']} position={[0, -0.6, 0]} />
      <FloatingObject />
    </Canvas>
  )
}
