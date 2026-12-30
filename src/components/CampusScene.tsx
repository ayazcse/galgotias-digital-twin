import { OrbitControls, PerspectiveCamera, Text, Sky } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

type Vec3 = [number, number, number]

function WindowGrid({ width, floors, columns, depth = 0.04 }: { width: number; floors: number; columns: number; depth?: number }) {
  const windows = []
  for (let floor = 0; floor < floors; floor++) {
    for (let col = 0; col < columns; col++) {
      const x = -width / 2 + (col + 1) * width / (columns + 1)
      const y = 1.25 + floor * 1.18
      windows.push(<mesh key={`${floor}-${col}`} position={[x, y, depth]} castShadow>
        <boxGeometry args={[0.72, 0.76, 0.07]} />
        <meshStandardMaterial color="#8fc4ca" emissive="#27505a" emissiveIntensity={0.24} metalness={0.45} roughness={0.24} />
      </mesh>)
    }
  }
  return <>{windows}</>
}

function AcademicBlock({ position, size, label, tone, floors }: { position: Vec3; size: Vec3; label: string; tone: string; floors: number }) {
  const [width, height, depth] = size
  const columns = Math.max(3, Math.floor(width / 1.45))
  return <group position={position}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={tone} roughness={0.56} metalness={0.18} />
    </mesh>
    <group position={[0, 0, depth / 2 + 0.045]}><WindowGrid width={width - 1} floors={floors} columns={columns} /></group>
    <mesh position={[0, 0.72, depth / 2 + 0.09]} castShadow>
      <boxGeometry args={[1.55, 1.35, 0.18]} />
      <meshStandardMaterial color="#c4d1cc" roughness={0.35} metalness={0.25} />
    </mesh>
    <mesh position={[0, height + 0.09, 0]} castShadow>
      <boxGeometry args={[width + 0.22, 0.18, depth + 0.22]} />
      <meshStandardMaterial color="#243c48" roughness={0.78} />
    </mesh>
    <mesh position={[0, height + 0.32, 0]} castShadow>
      <boxGeometry args={[width * 0.32, 0.32, depth * 0.35]} />
      <meshStandardMaterial color="#47636b" roughness={0.8} />
    </mesh>
    <Text position={[0, height + 1.0, 0]} fontSize={0.38} color="#d9f0ed" anchorX="center" anchorY="middle" outlineWidth={0.035} outlineColor="#07111e">{label}</Text>
  </group>
}

function Tree({ position, scale = 1 }: { position: Vec3; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, 0.8, 0]} castShadow><cylinderGeometry args={[0.12, 0.2, 1.6, 7]} /><meshStandardMaterial color="#76553c" roughness={1} /></mesh>
    <mesh position={[0, 2.0, 0]} castShadow><icosahedronGeometry args={[1.05, 1]} /><meshStandardMaterial color="#397c65" roughness={0.94} /></mesh>
    <mesh position={[0.48, 2.25, 0.1]} castShadow><icosahedronGeometry args={[0.58, 1]} /><meshStandardMaterial color="#4a9674" roughness={0.94} /></mesh>
  </group>
}

function Lamp({ position }: { position: Vec3 }) {
  return <group position={position}>
    <mesh position={[0, 1.65, 0]}><cylinderGeometry args={[0.045, 0.07, 3.3, 8]} /><meshStandardMaterial color="#526b76" metalness={0.75} roughness={0.3} /></mesh>
    <mesh position={[0, 3.3, 0]}><sphereGeometry args={[0.17, 12, 12]} /><meshStandardMaterial color="#d4f4db" emissive="#a4e6c3" emissiveIntensity={1.6} /></mesh>
    <pointLight position={[0, 3.25, 0]} intensity={0.5} distance={6} color="#a8e9d4" />
  </group>
}

function Road({ position, size, rotation = 0 }: { position: Vec3; size: [number, number]; rotation?: number }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} receiveShadow>
      <planeGeometry args={size} /><meshStandardMaterial color="#263640" roughness={0.95} />
    </mesh>
    {Array.from({ length: Math.floor(size[0] / 3) }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-size[0] / 2 + 1.5 + i * 3, 0.025, 0]}>
      <planeGeometry args={[1.25, 0.07]} /><meshBasicMaterial color="#c2c9bd" />
    </mesh>)}
  </group>
}

function SceneContent() {
  const trees: Vec3[] = [[-17,0,-15],[-13,0,-16],[-9,0,-16],[12,0,-16],[16,0,-13],[17,0,-8],[17,0,2],[16,0,12],[11,0,16],[6,0,16],[-12,0,15],[-17,0,11],[-17,0,4],[-17,0,-4],[-3,0,15],[2,0,15]]
  return <>
    <PerspectiveCamera makeDefault position={[25, 23, 29]} fov={42} />
    <OrbitControls makeDefault minDistance={9} maxDistance={68} maxPolarAngle={Math.PI / 2.04} enableDamping dampingFactor={0.07} />
    <hemisphereLight args={['#b9dce5', '#20352c', 1.25]} />
    <directionalLight position={[14, 24, 9]} intensity={2.5} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-35} shadow-camera-right={35} shadow-camera-top={35} shadow-camera-bottom={-35} />
    <Sky distance={450000} sunPosition={[70, 28, 80]} turbidity={7} rayleigh={1.8} mieCoefficient={0.006} mieDirectionalG={0.82} />
    <fog attach="fog" args={['#a8c1c0', 52, 115]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} /><meshStandardMaterial color="#345c4d" roughness={1} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.065, 0]} receiveShadow>
      <planeGeometry args={[39, 39]} /><meshStandardMaterial color="#58745d" roughness={1} />
    </mesh>
    <Road position={[0, -0.02, 0]} size={[47, 5]} />
    <Road position={[0, -0.015, 0]} size={[5, 42]} rotation={Math.PI / 2} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[5.5, 48]} /><meshStandardMaterial color="#8b9b8a" roughness={0.86} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}><circleGeometry args={[3.8, 48]} /><meshStandardMaterial color="#526d70" roughness={0.8} /></mesh>
    <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.2, 0.2, 0.35, 24]} /><meshStandardMaterial color="#d0d7cb" /></mesh>
    <AcademicBlock position={[-9,0,-8]} size={[10,8,7]} label="ACADEMIC BLOCK · CONCEPT" tone="#8b9d9b" floors={5} />
    <AcademicBlock position={[9,0,-8]} size={[10,10,7]} label="LEARNING CENTRE · CONCEPT" tone="#728c91" floors={6} />
    <AcademicBlock position={[-9,0,8]} size={[9,6,7]} label="RESEARCH HUB · CONCEPT" tone="#a2a69a" floors={4} />
    <AcademicBlock position={[9,0,8]} size={[9,7,7]} label="CAMPUS FACILITY · CONCEPT" tone="#8c9b8b" floors={4} />
    {trees.map((p,i)=><Tree key={i} position={p} scale={0.8 + (i%4)*0.09}/>)}
    {([-15,-5,5,15] as const).flatMap(x=>([-15,15] as const).map(z=><Lamp key={`${x}-${z}`} position={[x,0,z]}/>))}
    <Text position={[0, 0.12, 21]} rotation={[-Math.PI/2,0,0]} fontSize={0.55} color="#e0e8dd" anchorX="center">CAMPUS CONCEPT MODEL · NOT A SURVEY</Text>
  </>
}

export default function CampusScene() {
  return <Canvas shadows dpr={[1, 1.6]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#a8c1c0']} />
    <Suspense fallback={null}><SceneContent /></Suspense>
  </Canvas>
}
