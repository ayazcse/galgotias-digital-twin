import { useMemo, useState } from 'react'
import { Activity, Gauge, SlidersHorizontal, Zap } from 'lucide-react'

export default function SimulationStudio() {
  const [occupancy, setOccupancy] = useState(62)
  const [ambient, setAmbient] = useState(34)
  const [mobility, setMobility] = useState(48)
  const model = useMemo(() => {
    const energy = Math.round(24 + occupancy * .39 + Math.max(0, ambient - 24) * 1.35)
    const crowd = Math.round(occupancy * .72 + mobility * .28)
    const cooling = Math.round(Math.max(0, ambient - 22) * .9 + occupancy * .12)
    const risk = Math.min(99, Math.round(crowd * .55 + mobility * .25 + Math.max(0, ambient - 30) * 1.2))
    return { energy, crowd, cooling, risk }
  }, [occupancy, ambient, mobility])
  const bars = [{ label: 'Energy demand', value: model.energy, max: 100 }, { label: 'Crowd pressure', value: model.crowd, max: 100 }, { label: 'Cooling stress', value: model.cooling, max: 100 }, { label: 'Mobility risk', value: model.risk, max: 100 }]
  return <section className="sim-studio">
    <div className="sim-heading"><div><div className="eyebrow"><Activity size={13}/> DIGITAL TWIN · WHAT-IF ENGINE</div><h2>Simulation Studio</h2><p>Change campus conditions and observe how the illustrative system responds.</p></div><span className="sim-stamp">SANDBOX MODEL · NOT LIVE CAMPUS DATA</span></div>
    <div className="sim-grid">
      <div className="sim-controls"><div className="section-kicker"><SlidersHorizontal size={12}/> SCENARIO INPUTS</div>
        <div className="sim-control"><label>Campus occupancy <output>{occupancy}%</output></label><input type="range" min="5" max="100" value={occupancy} onChange={e=>setOccupancy(Number(e.target.value))}/></div>
        <div className="sim-control"><label>Ambient temperature <output>{ambient}°C</output></label><input type="range" min="15" max="48" value={ambient} onChange={e=>setAmbient(Number(e.target.value))}/></div>
        <div className="sim-control"><label>Mobility intensity <output>{mobility}%</output></label><input type="range" min="0" max="100" value={mobility} onChange={e=>setMobility(Number(e.target.value))}/></div>
        <p className="sim-note">Inputs are synthetic scenario parameters. They do not represent measured occupancy, weather, electricity use or traffic at Galgotias University.</p>
      </div>
      <div className="sim-output"><div className="sim-kpis">
        <div className="sim-kpi"><span><Zap size={10}/> ENERGY INDEX</span><strong>{model.energy}</strong><small>relative units</small></div>
        <div className="sim-kpi"><span><Activity size={10}/> CROWD INDEX</span><strong>{model.crowd}</strong><small>relative pressure</small></div>
        <div className="sim-kpi"><span><Gauge size={10}/> RESPONSE RISK</span><strong>{model.risk}</strong><small>scenario score / 100</small></div>
      </div>
      <div className="sim-chart"><div className="sim-chart-title">MODEL RESPONSE · NORMALISED INDICATORS</div><div className="sim-bars">{bars.map(b=><div className="sim-bar-row" key={b.label}><span>{b.label}</span><div className="sim-bar-track"><div className="sim-bar-fill" style={{width:`${Math.min(100,b.value/b.max*100)}%`}}/></div><b>{b.value}</b></div>)}</div></div>
      <div className="sim-footer">Prototype equations are intentionally transparent and illustrative. Calibration, validation and operational use require authorised sensor feeds, engineering baselines and campus stakeholder review.</div>
      </div>
    </div>
  </section>
}
