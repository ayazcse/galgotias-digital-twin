import { useMemo, useState } from 'react'
import { Activity, Building2, Compass, Layers3, MapPinned, Search, ShieldCheck, Sparkles } from 'lucide-react'
import CampusScene from './components/CampusScene'
import CampusMap from './components/CampusMap'
import MasterPlanViewer from './components/MasterPlanViewer'
import SimulationStudio from './components/SimulationStudio'
import { facilities } from './data/facilities'

const modules = [
  { icon: Layers3, title: '3D Explorer', detail: 'Orbit · zoom · inspect', status: 'ACTIVE' },
  { icon: MapPinned, title: 'Campus GIS', detail: 'GPS evidence · map context', status: 'ACTIVE' },
  { icon: Activity, title: 'Simulation Studio', detail: 'Flow · energy · climate', status: 'PLANNED' },
  { icon: ShieldCheck, title: 'Safety & Response', detail: 'Scenario planning', status: 'PLANNED' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [view, setView] = useState<'3d' | 'map' | 'plan'>('plan')
  const filtered = useMemo(() => facilities.filter(f => (f.name + f.category).toLowerCase().includes(query.toLowerCase())), [query])
  const active = facilities.find(f => f.id === selected)

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">G</span><span>GALGOTIAS <i>/ DIGITAL TWIN</i></span></a>
      <div className="top-meta"><span className="live-dot" /> GIS FOUNDATION <span className="top-divider" /> GREATER NOIDA, IN</div>
      <button className="share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>Copy URL</button>
    </header>
    <section className="hero">
      <div><div className="eyebrow"><Sparkles size={13} /> CAMPUS INTELLIGENCE PLATFORM</div><h1>Explore the campus.<br /><em>Understand every layer.</em></h1><p className="hero-copy">A geospatially grounded campus twin — building evidence first, simulation intelligence next.</p></div>
      <div className="hero-stat"><span>02</span><small>GEO<br />FOUNDATION</small></div>
    </section>
    <section className="workspace">
      <aside className="sidebar">
        <div className="section-kicker">PLATFORM MODULES</div>
        <div className="module-list">{modules.map(({ icon: Icon, title, detail, status }) => <div className="module" key={title}><div className="module-icon"><Icon size={17} /></div><div className="module-copy"><b>{title}</b><small>{detail}</small></div><span className={status === 'ACTIVE' ? 'status active' : 'status'}>{status}</span></div>)}</div>
        <div className="side-rule" />
        <div className="section-kicker">CAMPUS DIRECTORY <span>{filtered.length.toString().padStart(2, '0')}</span></div>
        <label className="search"><Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a facility..." /></label>
        <div className="facility-list">{filtered.map(f => <button key={f.id} className={selected === f.id ? 'facility selected' : 'facility'} onClick={() => setSelected(f.id)}><span className="facility-dot" /><span><b>{f.name}</b><small>{f.category}</small></span><span className="chevron">↗</span></button>)}</div>
        {active && <div className="detail-panel"><div className="section-kicker">FACILITY NOTE</div><h3>{active.name}</h3><p>{active.description}</p><small>DATA CLASS: {active.confidence.toUpperCase()}</small><p><a href={active.source} target="_blank" rel="noreferrer">OPEN SOURCE REFERENCE ↗</a></p></div>}
      </aside>
      <div className="viewport">
        <div className="viewport-head"><div><Compass size={15} /><span>CAMPUS RECONSTRUCTION WORKSPACE</span></div><div className="view-switch"><button className={view === '3d' ? 'view-active' : ''} onClick={() => setView('3d')}>3D</button><button className={view === 'map' ? 'view-active' : ''} onClick={() => setView('map')}>GIS MAP</button><button className={view === 'plan' ? 'view-active' : ''} onClick={() => setView('plan')}>MASTER PLAN</button></div></div>
        <div className="canvas-wrap">{view === '3d' ? <><CampusScene /><div className="scene-label"><Building2 size={13} /> CONCEPTUAL 3D CAMPUS</div><div className="scene-help">DRAG TO ORBIT · SCROLL TO ZOOM</div></> : view === 'map' ? <CampusMap /> : <MasterPlanViewer />}</div>
        <div className="viewport-foot"><span>{view === '3d' ? '3D BLOCKOUT: REPLACEMENT PENDING VERIFIED FOOTPRINTS' : view === 'map' ? 'MAP: OPENSTREETMAP · GPS REFERENCE POINT' : 'SOURCE: ARCOP MASTER PLAN · R0 · FOR APPROVAL'}</span><span>{view === '3d' ? 'NO BUILDING GEOMETRY CLAIMED AS VERIFIED' : view === 'map' ? 'BOUNDARY & FOOTPRINTS: NOT YET VERIFIED' : 'NOT AN AS-BUILT SURVEY · GEOREFERENCING PENDING'}</span></div>
      </div>
    </section>
    <SimulationStudio />
    <footer><span>GALGOTIAS DIGITAL TWIN <span className="muted">· OPEN DEVELOPMENT</span></span><span>OSM © OPENSTREETMAP CONTRIBUTORS</span></footer>
  </main>
}