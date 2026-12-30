export type PlanStatus = 'existing-labelled' | 'built-confirmed' | 'proposed' | 'future' | 'context'
export type MasterPlanFeature = { id: string; label: string; status: PlanStatus; note: string; geometryStatus: 'not-digitized' }

export const masterPlanSource = {
  title: 'Galgotia University — Master Plan',
  drawingNumber: 'AWD-GU-MP-001',
  revision: 'R0',
  issueDate: '2024-01-05',
  releaseStatus: 'FOR APPROVAL',
  consultant: 'ARCOP Associates Pvt. Ltd.',
  nominalScale: '1:1200',
  url: 'https://www.galgotiasuniversity.edu.in/public/uploads/media/kNaJmC3Ry3ULBqaHXSSAjUwstVia0ipt7TeVezqB.pdf',
  evidenceClass: 'A — university-hosted architectural planning drawing',
  additionalSources: {\n    facadeTenderPortal: 'https://www.galgotiasuniversity.edu.in/p/facade-tender',\n    floorDrawingIndex: 'https://www.galgotiasuniversity.edu.in/p/Link-for-Tender-Drawings'\n  },\n  limitations: [
    'Approval-stage master plan, not proof of current as-built conditions.',
    'Existing, proposed and future labels must remain separate.',
    'The drawing says dimensions are to be read, not scaled, and requires site verification.',
    'No georeferenced campus boundary or building footprints are published in this dataset.'
  ]
} as const

export const masterPlanFeatures: MasterPlanFeature[] = [
  { id: 'existing-engineering-block', label: 'Existing Engineering Block', status: 'existing-labelled', note: 'Explicitly labelled existing on the 2024 master plan. Exact GIS footprint not digitized.', geometryStatus: 'not-digitized' },
  { id: 'existing-hostel-h01', label: 'Existing Hostel Block (H01)', status: 'existing-labelled', note: 'Explicitly labelled existing; independent current-condition verification still required.', geometryStatus: 'not-digitized' },
  { id: 'existing-dining-block', label: 'Existing Dining Block', status: 'existing-labelled', note: 'Explicitly labelled existing on the plan.', geometryStatus: 'not-digitized' },
  { id: 'existing-east-block', label: 'Existing Block — east campus', status: 'existing-labelled', note: 'An additional Existing Block label appears in the eastern academic cluster; exact current name requires confirmation.', geometryStatus: 'not-digitized' },
  { id: 'new-admin-block', label: 'New Admin & Engineering Block', status: 'built-confirmed', note: 'The university-hosted master plan labels a New Admin Block; a November 2024 inauguration report corroborates a newly constructed Administrative & Engineering Block. Exact footprint, façade geometry and floor count still require architectural drawing extraction and site alignment.', geometryStatus: 'not-digitized' },
  { id: 'proposed-engineering-block', label: 'Proposed Engineering Block', status: 'proposed', note: 'Proposed label; do not mark as built without current evidence.', geometryStatus: 'not-digitized' },
  { id: 'proposed-girls-hostel', label: 'Proposed Girls Hostel', status: 'proposed', note: 'Proposed label; do not mark as operational.', geometryStatus: 'not-digitized' },
  { id: 'future-academic-block', label: 'Future Academic Block', status: 'future', note: 'Future development zone shown on the plan.', geometryStatus: 'not-digitized' },
  { id: 'future-hostel-block', label: 'Future Hostel Block', status: 'future', note: 'Future development zone shown on the plan.', geometryStatus: 'not-digitized' },
  { id: 'medical-school', label: 'Medical School', status: 'proposed', note: 'Named in the master plan; completion and current use not verified.', geometryStatus: 'not-digitized' },
  { id: 'hospital', label: 'Hospital', status: 'proposed', note: 'Named in the master plan; completion and operational status not verified.', geometryStatus: 'not-digitized' },
  { id: 'sports-facility', label: 'Sports Facility', status: 'proposed', note: 'Named in the master plan; exact footprint and status not verified.', geometryStatus: 'not-digitized' },
  { id: 'bleachers', label: 'Bleachers', status: 'proposed', note: 'Named adjacent to the athletics area on the drawing.', geometryStatus: 'not-digitized' },
  { id: 'faculty-residence', label: 'Faculty Residence', status: 'proposed', note: 'Named on the approval drawing; status not verified.', geometryStatus: 'not-digitized' },
  { id: 'hotel-plot', label: '2-acre plot demarcated for hotel', status: 'context', note: 'Land-use note on the drawing, not a university building.', geometryStatus: 'not-digitized' },
  { id: 'off-street-parking', label: 'Off-street parking', status: 'context', note: 'Parking zone label on the drawing; current layout not surveyed.', geometryStatus: 'not-digitized' }
]
