import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

type Element = { type: string; id: number; tags?: Record<string, string>; geometry?: { lat: number; lon: number }[] }
type Building = { id: number; points: [number, number][]; height: number; label: string; levels: string; source: string }
const CENTER: [number, number] = [28.3665, 77.5420]
const BBOX = [28.3620, 77.5370, 28.3710, 77.5480]
const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
]
const project = (lat: number, lon: number): [number, number] => {
  const x = (lon - CENTER[1]) * 111320 * Math.cos(CENTER[0] * Math.PI / 180)
  const z = -(lat - CENTER[0]) * 110540
  return [x, z]
}
function Footprint({ building }: { building: Building }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    building.points.forEach(([x, z], i) => i === 0 ? shape.moveTo(x, z) : shape.lineTo(x, z))
    shape.closePath()
    return new THREE.ExtrudeGeometry(shape, { depth: building.height, bevelEnabled: false })
  }, [building])
  return <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
    <meshStandardMaterial color={building.label.toLowerCase().includes('block') ? '#c4b7a4' : '#aebfc2'} roughness={0.72} metalness={0.03} />
  </mesh>
}
function Scene({ buildings }: { buildings: Building[] }) {
  const bounds = useMemo(() => {
    if (!buildings.length) return { center: [0, 0, 0] as [number, number, number], distance: 360 }
    const all = buildings.flatMap(b => b.points)
    const xs = all.map(p => p[0]), zs = all.map(p => p[1])
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2
    const cz = (Math.min(...zs) + Math.max(...zs)) / 2
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs))
    return { center: [cx, 0, cz] as [number, number, number], distance: Math.max(170, span * 1.35) }
  }, [buildings])
  return <>
    <color attach="background" args={['#9bb9c8']} />
    <fog attach="fog" args={['#9bb9c8', 500, 1500]} />
    <ambientLight intensity={1.65} />
    <hemisphereLight args={['#d8efff', '#526b59', 1.35]} />
    <directionalLight position={[180, 260, 120]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
      <planeGeometry args={[1800, 1600]} />
      <meshStandardMaterial color="#a6b4a3" roughness={1} />
    </mesh>
    <gridHelper args={[1000, 50, '#82948b', '#9aa99e']} position={[0, -0.62, 0]} />
    {buildings.map(b => <Footprint key={b.id} building={b} />)}
    {buildings.length === 0 && <Html position={[0, 4, 0]} center><div className="scene-empty-label">WAITING FOR VERIFIED BUILDING DATA</div></Html>}
    <PerspectiveCamera makeDefault position={[bounds.center[0] + bounds.distance * .72, bounds.distance * .68, bounds.center[2] + bounds.distance * .86]} fov={42} />
    <OrbitControls makeDefault target={bounds.center} enableDamping dampingFactor={0.07} maxPolarAngle={Math.PI / 2.02} minDistance={35} maxDistance={1800} />
  </>
}
async function loadBuildings(signal: AbortSignal): Promise<Building[]> {
  const query = '[out:json][timeout:25];(way["building"](' + BBOX.join(',') + '););out geom tags;'
  let lastError: unknown
  for (const endpoint of ENDPOINTS) {
    try {
      const response = await fetch(endpoint + '?data=' + encodeURIComponent(query), { signal, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error('Overpass returned HTTP ' + response.status)
      const data = await response.json()
      return (data.elements as Element[]).filter(e => e.type === 'way' && e.geometry && e.geometry.length >= 4).map(e => {
        const tags = e.tags || {}
        const points = (e.geometry || []).map(p => project(p.lat, p.lon))
        const levels = tags['building:levels'] || tags.levels || ''
        const taggedHeight = Number(String(tags.height || '').replace(/[^0-9.]/g, ''))
        const height = taggedHeight || (Number(levels) > 0 ? Number(levels) * 3.3 : 9)
        const label = tags.name || tags['name:en'] || tags['addr:housenumber'] || (tags.building === 'college' ? 'College building' : 'Mapped building')
        return { id: e.id, points, height: Math.min(Math.max(height, 4), 55), label, levels, source: 'OpenStreetMap way ' + e.id }
      })
    } catch (error) {
      if (signal.aborted) throw error
      lastError = error
    }
  }
  throw lastError instanceof Error ? lastError : new Error('All public OpenStreetMap endpoints are unavailable')
}
export default function ReconstructionWorkspace({ onOpenMap, onOpenPlan }: { onOpenMap: () => void; onOpenPlan: () => void }) {
  const [buildings, setBuildings] = useState<Building[]>([])
  const [status, setStatus] = useState('CONNECTING TO OSM MIRRORS')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setStatus('LOADING CAMPUS BUILDING GEOMETRY')
    setError('')
    loadBuildings(controller.signal).then(parsed => {
      setBuildings(parsed)
      setStatus(parsed.length ? parsed.length + ' OSM BUILDING FOOTPRINTS LOADED' : 'NO MAPPED BUILDING FOOTPRINTS IN QUERY')
    }).catch(e => {
      if (e.name !== 'AbortError') { setError(e.message); setStatus('LIVE OSM DATA UNAVAILABLE') }
    })
    return () => controller.abort()
  }, [attempt])
  return <section className="reconstruction-workspace live-reconstruction">
    <div className="reconstruction-topline"><div><div className="reconstruction-kicker">GALGOTIAS UNIVERSITY · GEOSPATIAL 3D / LIVE OSM LAYER</div><h2>Campus footprints, placed by real coordinates.</h2><p>Building footprints are sourced from OpenStreetMap. Heights use mapped tags where available; otherwise a clearly approximate 9 m extrusion is used. Public OSM coverage is incomplete and is not a certified campus survey.</p></div><div className="reconstruction-status">{status}</div></div>
    <div className="live-3d-canvas"><Canvas shadows dpr={[1, 1.7]}><Scene buildings={buildings} /></Canvas>
      <div className="live-3d-count">{buildings.length} FOOTPRINTS · OPENSTREETMAP</div>
      <div className="live-3d-controls">DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-CLICK TO PAN</div>
    </div>
    <div className="reconstruction-bottom"><span>DATA SOURCE: © OPENSTREETMAP CONTRIBUTORS · MULTI-ENDPOINT QUERY</span><span>UNMAPPED BUILDINGS ARE NOT FABRICATED</span></div>
    {error && <div className="reconstruction-error">{error}. Public map servers can throttle requests.</div>}
    <div className="reconstruction-actions"><button onClick={() => setAttempt(v => v + 1)}>RETRY BUILDING DATA</button><button onClick={onOpenMap}>OPEN CAMPUS GIS</button><button onClick={onOpenPlan}>OPEN OFFICIAL MASTER PLAN</button></div>
    <div className="reconstruction-caveat">Next reconstruction stage: georeference the official campus plan against current aerial imagery, then build verified building meshes with facade references. The ARCOP drawing is marked FOR APPROVAL, not as-built; it will not be treated as a surveyed footprint source.</div>
  </section>
}
