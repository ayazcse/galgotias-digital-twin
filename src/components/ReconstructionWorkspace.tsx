import CampusVectorTwin from './CampusVectorTwin'

export default function ReconstructionWorkspace({onOpenMap,onOpenPlan}:{onOpenMap:()=>void;onOpenPlan:()=>void}) {
  return <div className="reconstruction-workspace-shell">
    <CampusVectorTwin/>
    <div className="reconstruction-actions"><button onClick={onOpenMap}>OPEN CAMPUS GIS</button><button onClick={onOpenPlan}>OPEN OFFICIAL MASTER PLAN</button></div>
  </div>
}
