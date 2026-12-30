import { OrbitControls, PerspectiveCamera, Stars, Text } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

function PlaceholderBuilding({ position, size, label, color }: { position: [number, number, number], size: [number, number, number], label: string, color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.72} metalness={0.12} />
      </mesh>
      <Text position={[0, size[1] + 0.55, 0]} fontSize={0.42} color="#d8e9ff" anchorX="center" anchorY="middle" outlineWidth={0.025} outlineColor="#07111e">
        {label}
      </Text>
    </group>
  )
}

function SceneContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[18, 17, 22]} fov={43} />
      <OrbitControls makeDefault minDistance={8} maxDistance={55} maxPolarAngle={Math.PI / 2.05} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[12, 20, 8]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} />
      <Stars radius={90} depth={40} count={1600} factor={2} saturation={0} fade speed={0.35} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color="#132b35" roughness={0.95} />
      </mesh>
      <gridHelper args={[70, 35, '#31515b', '#203943']} position={[0, 0, 0]} />
      <PlaceholderBuilding position={[-7, 0, -4]} size={[7, 5, 5]} label="BLOCK A · PLACEHOLDER" color="#557c91" />
      <PlaceholderBuilding position={[3, 0, -5]} size={[8, 7, 6]} label="BLOCK B · PLACEHOLDER" color="#3d7180" />
      <PlaceholderBuilding position={[8, 0, 6]} size={[5, 4, 5]} label="FACILITY · PLACEHOLDER" color="#6b7c70" />
      <PlaceholderBuilding position={[-6, 0, 8]} size={[6, 3.5, 5]} label="FACILITY · PLACEHOLDER" color="#7a6d58" />
    </>
  )
}

export default function CampusScene() {
  return <Canvas shadows dpr={[1, 1.7]} gl={{ antialias: true }}>
    <color attach="background" args={['#07111e']} />
    <fog attach="fog" args={['#07111e', 28, 85]} />
    <Suspense fallback={null}><SceneContent /></Suspense>
  </Canvas>
}