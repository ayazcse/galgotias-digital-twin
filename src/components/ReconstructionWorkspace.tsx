type Props = { onOpenMap: () => void; onOpenPlan: () => void }

export default function ReconstructionWorkspace({ onOpenMap, onOpenPlan }: Props) {
  return <section className="reconstruction-workspace">
    <div className="reconstruction-kicker">GALGTOTIAS UNIVERSITY · DIGITAL TWIN / BUILD PHASE 01</div>
    <h2>Reconstruct the real campus.<br /><span style={{ color: '#83d8cd' }}>Not a collection of guessed boxes.</span></h2>
    <p>The previous four-building scene was a generic prototype and did not represent Galgotias University. It has been removed from the explorer. The 3D model will be generated only from georeferenced building footprints, verified dimensions and photographic/architectural references.</p>
    <div className="reconstruction-grid">
      <div className="reconstruction-step"><b>01 / SITE CONTROL</b><span>Campus boundary, coordinate reference, control points and road network.</span></div>
      <div className="reconstruction-step"><b>02 / BUILDING FOOTPRINTS</b><span>Digitize actual A/B/C/D, AI &amp; DS, engineering, admin, hostel and facility footprints from verified sources.</span></div>
      <div className="reconstruction-step"><b>03 / ARCHITECTURE</b><span>Extrude measured footprints, then match floor counts, façade, roof and entrances from references.</span></div>
    </div>
    <div className="reconstruction-actions">
      <button onClick={onOpenMap}>OPEN CAMPUS GIS EVIDENCE</button>
      <button onClick={onOpenPlan}>OPEN OFFICIAL MASTER PLAN</button>
    </div>
    <div className="reconstruction-caveat"><b>ACCURACY STATUS:</b> The university describes a 52-acre campus. Public OSM mapping identifies the university feature and C-Block, but that is not a complete surveyed campus model. The 2024 ARCOP plan is marked FOR APPROVAL, so proposed/future zones will not be presented as built.</div>
  </section>
}
