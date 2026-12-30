import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

type Element = { type: string; id: number; tags?: Record<string, string>; geometry?: { lat: number; lon: number }[] }
type Building = { id: number; points: [number, number][]; height: number; label: string; levels: string; source: string }
const CENTER: [number, number] = [28.3665, 77.5420]
const BBOX = [28.3620, 77.5370, 28.3710, 77.5480]
const project = (lat: number, lon: number): [number, number] => {
  const x = (lon - CENTER[1]) * 111320 * Math.cos(CENTER[0] * Math.PI / 180)
  const z = (lat - CENTER[0]) * 110540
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
    <meshStandardMaterial color={building.label.includes('C-Block') ? '#b78f68' : '#aab9b9'} roughness={0.82} />
  </mesh>
}
function Scene({ buildings }: { buildings: Building[] }) {
  return <>
    <color attach="background" args={['#0b1721']} />
    <fog attach="fog" args={['#0b1721', 260, 900]} />
    <ambientLight intensity={1.4} />
    <directionalLight position={[120, 180, 90]} intensity={2.2} castShadow />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]} receiveShadow>
      <planeGeometry args={[1300, 1100]} />
      <meshStandardMaterial color="#253d3b" roughness={1} />
    </mesh>
    <gridHelper args={[1000, 50, '#49625e', '#304541']} position={[0, -0.35, 0]} />
    {buildings.map(b => <Footprint key={b.id} building={b} />)}
    <mesh position={[0, 0.2, 0]}>
      <sphereGeometry args={[2.4, 20, 16]} />
      <meshStandardMaterial color="#8de3d5" emissive="#24665d" emissiveIntensity={0.7} />
    </mesh>
    <Html position={[8, 5, 0]} distanceFactor={90}><div className="osm-anchor-label">OSM CAMPUS AREA</div></Html>
    <PerspectiveCamera makeDefault position={[230, 190, 250]} fov={42} />
    <OrbitControls makeDefault enableDamping dampingFactor={0.07} maxPolarAngle={Math.PI / 2.02} minDistance={35} maxDistance={900} />
  </>
}
export default function ReconstructionWorkspace({ onOpenMap, onOpenPlan }: { onOpenMap: () => void; onOpenPlan: () => void }) {
  const [buildings, setBuildings] = useState<Building[]>([])
  const [status, setStatus] = useState('CONNECTING TO OPENSTREETMAP')
  const [error, setError] = useState('')
  useEffect(() => {
    const query = '[out:json][timeout:25];(way["building"](' + BBOX.join(',') + '););out geom tags;'
    const url = 'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query)
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('OpenStreetMap query returned ' + r.status); return r.json() })
      .then(data => {
        const parsed: Building[] = (data.elements as Element[]).filter(e => e.type === 'way' && e.geometry && e.geometry.length >= 4).map(e => {
          const tags = e.tags || {}
          const points = (e.geometry || []).map(p => project(p.lat, p.lon))
          const levels = tags['building:levels'] || tags['levels'] || ''
          const height = Number(tags.height) || (Number(levels) > 0 ? Number(levels) * 3.3 : 9)
          const label = tags.name || tags['name:en'] || tags['addr:housenumber'] || (tags.building === 'college' ? 'College building' : 'Mapped building')
          return { id: e.id, points, height: Math.min(Math.max(height, 4), 55), label, levels, source: 'OpenStreetMap way ' + e.id }
        })
        setBuildings(parsed)
        setStatus(parsed.length ? parsed.length + ' OSM BUILDING FOOTPRINTS LOADED' : 'NO BUILDING FOOTPRINTS FOUND IN THIS QUERY')
      })
      .catch(e => { if (e.name !== 'AbortError') { setError(e.message); setStatus('LIVE OSM DATA UNAVAILABLE') } })
    return () => controller.abort()
  }, [])
  return <section className="reconstruction-workspace live-reconstruction">
    <div className="reconstruction-topline"><div><div className="reconstruction-kicker">GALgotias UNIVERSITY · GEOSPATIAL 3D / LIVE OSM LAYER</div><h2>Campus footprints, placed by real coordinates.</h2><p>Buildings below are rendered from OpenStreetMap building-way geometry inside the campus-area query window. Height is taken from OSM tags where available; otherwise the extrusion is a clearly approximate 9 m placeholder.</p></div><div className="reconstruction-status">{status}</div></div>
    <div className="live-3d-canvas"><Canvas shadows dpr={[1, 1.7]}><Scene buildings={buildings} /></Canvas>
      <div className="live-3d-count">{buildings.length} FOOTPRINTS · OSM DATA</div>
      <div className="live-3d-controls">DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-CLICK TO PAN</div>
    </div>
    <div className="reconstruction-bottom"><span>DATA SOURCE: © OPENSTREETMAP CONTRIBUTORS · LIVE OVERPASS QUERY</span><span>NOT A COMPLETE SURVEY · UNMAPPED BUILDINGS WILL BE ABSENT</span></div>
    {error && <div className="reconstruction-error">{error}. Try the GIS map or official plan while the OSM service is unavailable.</div>}
    <div className="reconstruction-actions"><button onClick={onOpenMap}>OPEN CAMPUS GIS</button><button onClick={onOpenPlan}>OPEN OFFICIAL MASTER PLAN</button></div>
    <div className="reconstruction-caveat">Accuracy note: OSM footprints are community-mapped, not a university-certified survey. Missing polygons are not invented. The official ARCOP plan is marked FOR APPROVAL and is not treated as an as-built drawing.</div>
  </section>
}
