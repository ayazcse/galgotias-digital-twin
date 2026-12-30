import { useMemo, useState } from 'react'
import { Activity, Building2, Compass, Layers3, MapPinned, Search, ShieldCheck, Sparkles } from 'lucide-react'
import CampusScene from './components/CampusScene'
import { facilities } from './data/facilities'

const modules = [
  { icon: Layers3, title: '3D Explorer', detail: 'Orbit · zoom · inspect', status: 'ACTIVE' },
  { icon: MapPinned, title: 'Geo Intelligence', detail: 'Verified GIS layers', status: 'PLANNED' },
  { icon: Activity, title: 'Simulation Studio', detail: 'Flow · energy · climate', status: 'PLANNED' },
  { icon: ShieldCheck, title: 'Safety & Response', detail: 'Scenario planning', status: 'PLANNED' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const filtered = useMemo(() => facilities.filter(f => (f.name + f.category).toLowerCase().includes(query.toLowerCase())), [query])
  const active = facilities.find(f => f.id === selected)

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">G</span><span>GALGOTIAS <i>/ DIGITAL TWIN</i></span></a>
      <div className="top-meta"><span className="live-dot" /> FOUNDATION BUILD <span className="top-divider" /> GREATER NOIDA, IN</div>
      <button className="share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>Copy URL</button>
    </header>
    <section className="hero">
      <div><div className="eyebrow"><Sparkles size={13} /> CAMPUS INTELLIGENCE PLATFORM</div><h1>Explore the campus.<br /><em>Understand every layer.</em></h1><p className="hero-copy">An accuracy-first digital twin initiative — from verified campus geography to interactive 3D and intelligent simulations.</p></div>
      <div className="hero-stat"><span>01</span><small>FOUNDATION<br />PHASE</small></div>
    </section>
    <section className="workspace">
      <aside className="sidebar">
        <div className="section-kicker">PLATFORM MODULES</div>
        <div className="module-list">{modules.map(({ icon: Icon, title, detail, status }) => <div className="module" key={title}><div className="module-icon"><Icon size={17} /></div><div className="module-copy"><b>{title}</b><small>{detail}</small></div><span className={status === 'ACTIVE' ? 'status active' : 'status'}>{status}</span></div>)}</div>
        <div className="side-rule" />
        <div className="section-kicker">CAMPUS DIRECTORY <span>{filtered.length.toString().padStart(2, '0')}</span></div>
        <label className="search"><Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a facility..." /></label>
        <div className="facility-list">{filtered.map(f => <button key={f.id} className={selected === f.id ? 'facility selected' : 'facility'} onClick={() => setSelected(f.id)}><span className="facility-dot" /><span><b>{f.name}</b><small>{f.category}</small></span><span className="chevron">↗</span></button>)}</div>
        {active && <div className="detail-panel"><div className="section-kicker">FACILITY NOTE</div><h3>{active.name}</h3><p>{active.description}</p><small>DATA CLASS: {active.confidence.toUpperCase()}</small></div>}
      </aside>
      <div className="viewport">
        <div className="viewport-head"><div><Compass size={15} /><span>3D CAMPUS VIEWPORT</span></div><span className="view-tag">SCHEMATIC / NOT TO SCALE</span></div>
        <div className="canvas-wrap"><CampusScene /><div className="scene-label"><Building2 size={13} /> INTERACTIVE SCHEMATIC</div><div className="scene-help">DRAG TO ORBIT · SCROLL TO ZOOM</div></div>
        <div className="viewport-foot"><span>GEOMETRY: PLACEHOLDER</span><span>SPATIAL VALIDATION: PENDING OFFICIAL PLAN</span></div>
      </div>
    </section>
    <footer><span>GALGOTIAS DIGITAL TWIN <span className="muted">· OPEN DEVELOPMENT</span></span><span>BUILT WITH AN ACCURACY-FIRST POLICY</span></footer>
  </main>
}