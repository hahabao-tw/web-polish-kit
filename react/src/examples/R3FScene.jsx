import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'

function Box({ position }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState(false)
  useFrame((_, dt) => { ref.current.rotation.x += dt; ref.current.rotation.y += dt * 0.6 })
  return (
    <mesh ref={ref} position={position} scale={active ? 1.5 : 1}
      onClick={() => setActive(!active)} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <boxGeometry />
      <meshStandardMaterial color={hovered ? '#ffcc66' : '#7cc4ff'} />
    </mesh>
  )
}

// R3F 9.8.2 需要 React >=19 <19.4（見審查報告 peerDependencies）
export default function R3FScene() {
  return (
    <div style={{ height: 360, borderRadius: 14, overflow: 'hidden', background: '#0f1115' }}>
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        {[-2.4, 0, 2.4].map((x) => <Box key={x} position={[x, 0, 0]} />)}
      </Canvas>
    </div>
  )
}
