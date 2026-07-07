import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const LAYERS = [3, 5, 4, 2]
const SPACING = 1.4

function buildNodes() {
  const nodes = []
  LAYERS.forEach((count, layerIndex) => {
    const x = (layerIndex - (LAYERS.length - 1) / 2) * SPACING
    for (let i = 0; i < count; i += 1) {
      const y = (i - (count - 1) / 2) * 0.5
      nodes.push(new THREE.Vector3(x, y, 0))
    }
  })
  return nodes
}

function Network() {
  const group = useRef()
  const nodes = useMemo(buildNodes, [])

  const lines = useMemo(() => {
    const segments = []
    let offset = 0
    for (let l = 0; l < LAYERS.length - 1; l += 1) {
      const from = nodes.slice(offset, offset + LAYERS[l])
      const to = nodes.slice(offset + LAYERS[l], offset + LAYERS[l] + LAYERS[l + 1])
      from.forEach((a) => to.forEach((b) => segments.push(a, b)))
      offset += LAYERS[l]
    }
    return segments
  }, [nodes])

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.15
  })

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(lines.flatMap((v) => [v.x, v.y, v.z])), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#4da6ff" transparent opacity={0.3} />
      </lineSegments>
      {nodes.map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00e5ff" />
        </mesh>
      ))}
    </group>
  )
}

export default function NeuralVisual() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
      <Network />
    </Canvas>
  )
}
