import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import CampusMap from './CampusMap'

type Element = { type: string; id: number; lat?: number; lon?: number; tags?: Record<string, string>; geometry?: { lat: number; lon: number }[] }
type Building = { id: number; points: [number, number][]; height: number; label: string }
type Road = { id: number; points: [number, number][]; width: number; kind: string }
type TreePoint = [number, number]
type CampusData = { buildings: Building[]; roads: Road[]; trees: TreePoint[] }
const CENTER: [number, number] = [28.3665, 77.5420]
const BBOX = [28.3620, 77.5370, 28.3710, 77.5480]
const ENDPOINTS = ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter']
const project = (lat: number, lon: number): [number, number] => [(lon - CENTER[1]) * 111320 * Math.cos(CENTER[0] * Math.PI / 180), -(lat - CENTER[0]) * 110540]
function Footprint({ building }: { building: Building }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    building.points.forEach(([x, z], i) => i === 0 ? shape.moveTo(x, z) : shape.lineTo(x, z))
    shape.closePath()
    return new THREE.ExtrudeGeometry(shape, { depth: building.height, bevelEnabled: false })
  }, [building])
  return <group>
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <meshStandardMaterial color="#c6c4b8" roughness={0.76} metalness={0.02} />
    </mesh>
    <mesh position={[building.points.reduce((s,p)=>s+p[0],0)/building.points.length,building.height+0.08,building.points.reduce((s,p)=>s+p[1],0)/building.points.length]}>
      <boxGeometry args={[1.5,0.16,1.5]} /><meshStandardMaterial color="#e0ddd2" roughness={0.8}/>
    </mesh>
  </group>
}
function RoadStrip({ road }: { road: Road }) {
  const segments = useMemo(() => road.points.slice(1).map((p,i) => {
    const a = road.points[i], dx = p[0]-a[0], dz = p[1]-a[1]
    return { position: [(a[0]+p[0])/2,-0.48,(a[1]+p[1])/2] as [number,number,number], length: Math.hypot(dx,dz), angle: -Math.atan2(dz,dx) }
  }), [road])
  return <group>{segments.map((s,i)=><mesh key={i} position={s.position} rotation={[0,s.angle,0]} receiveShadow><boxGeometry args={[s.length,0.12,road.width]}/><meshStandardMaterial color={road.kind==='primary'?'#626d70':'#858d88'} roughness={0.96}/></mesh>)}</group>
}
function Tree({ point, index }: { point: TreePoint; index: number }) {
  const scale = 0.8 + (index % 5) * 0.12
  return <group position={[point[0],0,point[1]]} scale={scale}>
    <mesh position={[0,2.1,0]} castShadow><cylinderGeometry args={[0.22,0.32,4.2,7]}/><meshStandardMaterial color="#79624b"/></mesh>
    <mesh position={[0,5,0]} castShadow><coneGeometry args={[2.1,4.8,8]}/><meshStandardMaterial color="#52785c" roughness={0.94}/></mesh>
  </group>
}
function Scene({ data }: { data: CampusData }) {
  const bounds = useMemo(() => {
    const all = [...data.buildings.flatMap(b=>b.points),...data.roads.flatMap(r=>r.points),...data.trees]
    if (!all.length) return { center:[0,0,0] as [number,number,number],distance:360 }
    const xs=all.map(p=>p[0]),zs=all.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2
    return {center:[cx,0,cz] as [number,number,number],distance:Math.max(180,Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs))*1.35)}
  },[data])
  return <>
    <color attach="background" args={['#a9c1cb']}/><fog attach="fog" args={['#a9c1cb',650,1800]}/>
    <ambientLight intensity={1.45}/><hemisphereLight args={['#e4f4ff','#536c51',1.45]}/>
    <directionalLight position={[180,260,120]} intensity={2.5} castShadow shadow-mapSize={[2048,2048]}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.7,0]} receiveShadow><planeGeometry args={[1800,1600]}/><meshStandardMaterial color="#a8b49e" roughness={1}/></mesh>
    {data.roads.map(r=><RoadStrip key={r.id} road={r}/>)}
    {data.buildings.map(b=><Footprint key={b.id} building={b}/>)}
    {data.trees.map((p,i)=><Tree key={i} point={p} index={i}/>)}
    {!data.buildings.length&&<Html position={[0,4,0]} center><div className="scene-empty-label">WAITING FOR MAPPED BUILDING DATA</div></Html>}
    <PerspectiveCamera makeDefault position={[bounds.center[0]+bounds.distance*.72,bounds.distance*.68,bounds.center[2]+bounds.distance*.86]} fov={42}/>
    <OrbitControls makeDefault target={bounds.center} enableDamping dampingFactor={.07} maxPolarAngle={Math.PI/2.02} minDistance={35} maxDistance={1800}/>
  </>
}
async function loadCampusData(signal: AbortSignal): Promise<CampusData> {
  const q='[out:json][timeout:25];(way["building"]('+BBOX.join(',')+');way["highway"]('+BBOX.join(',')+');node["natural"="tree"]('+BBOX.join(',')+'););out geom tags;'
  let last: unknown
  for(const endpoint of ENDPOINTS) try {
    const response=await fetch(endpoint+'?data='+encodeURIComponent(q),{signal,headers:{Accept:'application/json'}})
    if(!response.ok) throw new Error('Overpass HTTP '+response.status)
    const data=await response.json() as {elements:Element[]}
    const buildings:Building[]=[],roads:Road[]=[],trees:TreePoint[]=[]
    for(const e of data.elements){
      if(e.type==='node'&&e.lat!==undefined&&e.lon!==undefined){trees.push(project(e.lat,e.lon));continue}
      if(e.type!=='way'||!e.geometry) continue
      const points=e.geometry.map(p=>project(p.lat,p.lon)),tags=e.tags||{}
      if(tags.building&&points.length>=4){
        const levels=Number(tags['building:levels']||tags.levels||0),raw=Number(String(tags.height||'').replace(/[^0-9.]/g,''))
        buildings.push({id:e.id,points,height:Math.min(55,Math.max(4,raw||(levels?levels*3.3:9))),label:tags.name||tags['name:en']||'Mapped building'})
      } else if(tags.highway&&points.length>=2){
        const width=tags.highway==='primary'?8:tags.highway==='secondary'?7:tags.highway==='tertiary'?6:4.5
        roads.push({id:e.id,points,width,kind:['primary','secondary'].includes(tags.highway)?'primary':'local'})
      }
    }
    return {buildings,roads,trees:trees.slice(0,500)}
  } catch(e) {if(signal.aborted) throw e;last=e}
  throw last instanceof Error?last:new Error('All public OSM endpoints unavailable')
}
export default function ReconstructionWorkspace({onOpenMap,onOpenPlan}:{onOpenMap:()=>void;onOpenPlan:()=>void}) {
  const [data,setData]=useState<CampusData>({buildings:[],roads:[],trees:[]})
  const [status,setStatus]=useState('CONNECTING TO OSM MIRRORS')
  const [error,setError]=useState('')
  const [attempt,setAttempt]=useState(0)
  useEffect(()=>{
    const controller=new AbortController();setStatus('LOADING BUILDINGS · ROADS · TREES');setError('')
    loadCampusData(controller.signal).then(result=>{setData(result);setStatus(result.buildings.length+' BUILDINGS · '+result.roads.length+' ROAD SEGMENTS · '+result.trees.length+' TREES')}).catch(e=>{if(e.name!=='AbortError'){setError(e.message);setStatus('LIVE OSM DATA UNAVAILABLE')}})
    return ()=>controller.abort()
  },[attempt])
  return <section className="reconstruction-workspace live-reconstruction">
    <div className="reconstruction-topline"><div><div className="reconstruction-kicker">GALGOTIAS UNIVERSITY · GEOSPATIAL 3D / LIVE OSM LAYER</div><h2>Campus terrain, buildings and circulation.</h2><p>Mapped building footprints, roads and tree points are placed using geographic coordinates. Untagged building heights use an approximate 9 m extrusion. This is a developing community-data model, not a certified as-built survey.</p></div><div className="reconstruction-status">{status}</div></div>
    <div className="live-3d-canvas">{error ? <div className="live-map-fallback"><CampusMap/><div className="live-map-fallback-note"><b>3D BUILDING DATA TEMPORARILY UNAVAILABLE</b><span>Showing the verified campus GPS reference and live map tiles instead of an empty canvas.</span></div></div> : <Canvas shadows dpr={[1,1.7]}><Scene data={data}/></Canvas>}<div className="live-3d-count">{error ? "MAP FALLBACK · 1 GPS REFERENCE" : data.buildings.length+" BUILDINGS · "+data.roads.length+" ROADS · "+data.trees.length+" TREES"}</div><div className="live-3d-controls">DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-CLICK TO PAN</div></div>
    <div className="reconstruction-bottom"><span>DATA: © OPENSTREETMAP CONTRIBUTORS · LIVE QUERY</span><span>NO UNVERIFIED BUILDING FOOTPRINTS FABRICATED</span></div>
    {error&&<div className="reconstruction-error">{error}. Public map servers may throttle requests.</div>}
    <div className="reconstruction-actions"><button onClick={()=>setAttempt(v=>v+1)}>RETRY MAP DATA</button><button onClick={onOpenMap}>OPEN CAMPUS GIS</button><button onClick={onOpenPlan}>OPEN OFFICIAL MASTER PLAN</button></div>
    <div className="reconstruction-caveat">Photoreal facade reconstruction and exact campus placement require georeferenced as-built drawings and current ground/aerial references. The available ARCOP plan is marked FOR APPROVAL and is not treated as a verified as-built survey.</div>
  </section>
}
