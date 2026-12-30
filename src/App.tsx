import { useMemo, useState } from 'react'
import { Activity, Building2, Compass, Gauge, Layers3, MapPinned, Search, ShieldCheck, Sparkles, Zap, Leaf, Waves, Radio, ChevronRight } from 'lucide-react'
import CampusMap from './components/CampusMap'
import MasterPlanViewer from './components/MasterPlanViewer'
import SimulationStudio from './components/SimulationStudio'
import ReconstructionWorkspace from './components/ReconstructionWorkspace'
import { facilities } from './data/facilities'

type View = '3d' | 'map' | 'plan'
const modules = [
  { icon: Layers3, title: '3D Campus Twin', detail: 'Geospatial reconstruction', view: '3d' as View },
  { icon: MapPinned, title: 'Campus GIS', detail: 'Map & evidence layers', view: 'map' as View },
  { icon: Building2, title: 'Master Plan', detail: 'Official planning drawing', view: 'plan' as View },
]

export default function App() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [view, setView] = useState<View>('3d')
  const filtered = useMemo(() => facilities.filter(f => (f.name + f.category).toLowerCase().includes(query.toLowerCase())), [query])
  const active = facilities.find(f => f.id === selected)
  const officialCount = facilities.filter(f => f.confidence === 'officially-listed').length

  return <main className="command-shell">
    <aside className="command-sidebar">
      <a className="command-brand" href="#"><span className="command-logo"><Layers3 size={25}/></span><span><b>GALGOTIAS</b><small>UNIVERSITY DIGITAL TWIN</small></span></a>
      <div className="command-nav-label">CAMPUS PLATFORM</div>
      <nav className="command-nav">{modules.map(({icon:Icon,title,detail,view:target})=><button key={target} className={view===target?'command-nav-item active':'command-nav-item'} onClick={()=>setView(target)}><Icon size={18}/><span><b>{title}</b><small>{detail}</small></span><ChevronRight size={14}/></button>)}</nav>
      <div className="command-nav-label facility-label">FACILITY EXPLORER <span>{filtered.length}</span></div>
      <label className="command-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search campus facilities"/></label>
      <div className="command-facilities">{filtered.map(f=><button key={f.id} className={selected===f.id?'command-facility selected':'command-facility'} onClick={()=>setSelected(f.id)}><i/><span><b>{f.name}</b><small>{f.category}</small></span></button>)}</div>
      {active&&<div className="command-detail"><b>FACILITY EVIDENCE</b><strong>{active.name}</strong><p>{active.description}</p><a href={active.source} target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></div>}
      <div className="command-side-foot"><span className="online-pulse"/> EVIDENCE-FIRST BUILD <small>Not a certified as-built survey</small></div>
    </aside>

    <section className="command-main">
      <header className="command-topbar"><div><span className="top-live-dot"/> CAMPUS INTELLIGENCE <i/> GREATER NOIDA, INDIA</div><button onClick={()=>navigator.clipboard?.writeText(window.location.href)}>SHARE WORKSPACE ↗</button></header>
      <section className="command-heading"><div><div className="command-eyebrow"><Sparkles size={13}/> GALGOTIAS UNIVERSITY · DIGITAL TWIN</div><h1>Campus Command <em>Centre</em></h1><p>Explore the real campus through geospatial evidence, 3D reconstruction and transparent what-if simulations.</p></div><div className="command-heading-tag"><span>PROJECT STATUS</span><b>IN DEVELOPMENT</b></div></section>

      <section className="command-metrics">
        <article className="command-metric"><span className="metric-icon"><Building2 size={20}/></span><div><strong>{facilities.length}</strong><b>DOCUMENTED FACILITIES</b><small>Named in public sources</small></div><span className="metric-corner">01</span></article>
        <article className="command-metric"><span className="metric-icon cyan"><MapPinned size={20}/></span><div><strong>01</strong><b>GPS REFERENCE</b><small>University-hosted source</small></div><span className="metric-corner">02</span></article>
        <article className="command-metric"><span className="metric-icon violet"><Layers3 size={20}/></span><div><strong>01</strong><b>MASTER PLAN</b><small>ARCOP · R0 · 2024</small></div><span className="metric-corner">03</span></article>
        <article className="command-metric"><span className="metric-icon amber"><Activity size={20}/></span><div><strong>0</strong><b>LIVE SENSOR FEEDS</b><small>Awaiting authorised data</small></div><span className="metric-corner">04</span></article>
      </section>

      <section className="command-visual-panel">
        <div className="command-panel-head"><div><span className="panel-live-mark"/> <b>{view==='3d'?'3D CAMPUS DIGITAL TWIN':view==='map'?'CAMPUS GIS / GEOREFERENCE':'OFFICIAL CAMPUS MASTER PLAN'}</b><small>{view==='3d'?'INTERACTIVE GEOSPATIAL VIEW':'EVIDENCE & LOCATION CONTEXT'}</small></div><div className="command-view-tabs"><button className={view==='3d'?'active':''} onClick={()=>setView('3d')}>3D VIEW</button><button className={view==='map'?'active':''} onClick={()=>setView('map')}>GIS MAP</button><button className={view==='plan'?'active':''} onClick={()=>setView('plan')}>MASTER PLAN</button></div></div>
        <div className="command-viewport">{view==='3d'?<ReconstructionWorkspace onOpenMap={()=>setView('map')} onOpenPlan={()=>setView('plan')}/>:view==='map'?<CampusMap/>:<MasterPlanViewer/>}</div>
        <div className="command-panel-foot"><span><i/> DATA PROVENANCE VISIBLE</span><span>NO INVENTED BUILDING FOOTPRINTS OR LIVE METRICS</span></div>
      </section>

      <section className="command-insights">
        <article className="insight-card"><div className="insight-title"><span><Activity size={15}/> CAMPUS SYSTEMS</span><small>DATA CONNECTIVITY</small></div><div className="system-row"><span><Radio size={14}/> IoT / Sensors</span><b className="system-off">NOT CONNECTED</b></div><div className="system-row"><span><Zap size={14}/> Energy meters</span><b className="system-off">NOT CONNECTED</b></div><div className="system-row"><span><Waves size={14}/> Water network</span><b className="system-off">NOT CONNECTED</b></div><div className="system-row"><span><Leaf size={14}/> Environment</span><b className="system-off">NOT CONNECTED</b></div></article>
        <article className="insight-card"><div className="insight-title"><span><Gauge size={15}/> EVIDENCE COVERAGE</span><small>PUBLIC SOURCES</small></div><div className="evidence-number">{officialCount}<small> / {facilities.length} directory entries officially listed</small></div><div className="evidence-track"><i style={{width:`${officialCount/facilities.length*100}%`}}/></div><p>Facility names are documented; exact coordinates, floor plans and as-built geometry are not implied.</p></article>
        <article className="insight-card"><div className="insight-title"><span><ShieldCheck size={15}/> MODEL INTEGRITY</span><small>TRANSPARENT STATUS</small></div><div className="integrity-state">Evidence-first reconstruction</div><p>Proposed and future facilities remain separate from verified existing assets. Simulated indicators are labelled.</p><button onClick={()=>setView('plan')}>REVIEW MASTER PLAN ↗</button></article>
      </section>
      <SimulationStudio/>
      <footer className="command-footer"><span>GALGOTIAS UNIVERSITY · DIGITAL TWIN</span><span>OPEN DEVELOPMENT BUILD · OSM © CONTRIBUTORS</span></footer>
    </section>
  </main>
}
