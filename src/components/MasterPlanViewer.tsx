const MASTER_PLAN_URL = 'https://www.galgotiasuniversity.edu.in/public/uploads/media/kNaJmC3Ry3ULBqaHXSSAjUwstVia0ipt7TeVezqB.pdf'

export default function MasterPlanViewer() {
  return <section className="master-plan-viewer">
    <div className="master-plan-toolbar">
      <div><b>OFFICIAL CAMPUS MASTER PLAN</b><span>ARCOP Associates · Drawing AWD-GU-MP-001 · R0 · 05 Jan 2024</span></div>
      <a href={MASTER_PLAN_URL} target="_blank" rel="noreferrer">OPEN ORIGINAL PDF ↗</a>
    </div>
    <iframe title="Galgotias University official master plan drawing" src={MASTER_PLAN_URL + '#toolbar=1&navpanes=0&view=FitH'} />
    <div className="master-plan-note"><strong>IMPORTANT — PLANNING DRAWING, NOT AS-BUILT SURVEY.</strong> The title block marks this issue “FOR APPROVAL”. Existing, proposed and future-labelled areas are kept distinct. The drawing instructs users to read dimensions rather than scale them and requires site verification. We will not convert this drawing into live GIS coordinates until it is georeferenced against verified control points.</div>
  </section>
}
