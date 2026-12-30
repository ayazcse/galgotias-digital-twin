export type Facility = {
  id: string
  name: string
  category: string
  description: string
  confidence: 'officially-listed' | 'master-plan-label' | 'location-unverified'
  source: string
}

const officialTour = 'https://www.youtube.com/watch?v=fEh3DX-u4ZI'
const campusPage = 'https://www.galgotiasuniversity.edu.in/p/infrastructure/campus'
const masterPlan = 'https://www.galgotiasuniversity.edu.in/public/uploads/media/kNaJmC3Ry3ULBqaHXSSAjUwstVia0ipt7TeVezqB.pdf'

/**
 * Evidence-backed campus directory.
 * These records establish that a facility is publicly named, NOT its coordinates,
 * footprint, current operating status, floor count, or interior geometry.
 */
export const facilities: Facility[] = [
  { id: 'ai-ds-block', name: 'Artificial Intelligence & Data Science Block', category: 'Academic Building', description: 'Named and photographed in the 2026–27 university prospectus. Exact georeferenced footprint and dimensions still require survey.', confidence: 'officially-listed', source: 'https://www.galgotiasuniversity.edu.in/public/uploads/media/Prospectus-2026-27-Revised-New.pdf' },
  { id: 'engineering-block-existing', name: 'Existing Engineering Block', category: 'Academic Building', description: 'Label appears on the university master-plan drawing. Drawing is marked FOR APPROVAL; verify current as-built condition.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'new-admin-block', name: 'New Administrative Block', category: 'Academic / Administration', description: 'Label appears on the university master-plan drawing. Current constructed form is also referenced in university material; precise footprint needs georeferencing.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'proposed-engineering-block', name: 'Proposed Engineering Block', category: 'Academic Building', description: 'Proposed label on the master plan; do not assume it is built or operational.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'knowledge-centre', name: 'Knowledge Centre', category: 'Learning', description: 'Shown in the university campus innovation tour. Building association and internal layout are not yet mapped.', confidence: 'officially-listed', source: officialTour },
  { id: 'supercomputing-ai', name: 'Centre for Supercomputing & Advanced AI Research', category: 'Research', description: 'Shown in the university campus innovation tour. Exact room and building location require confirmation.', confidence: 'officially-listed', source: officialTour },
  { id: 'ios-development', name: 'iOS Development Centre', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'three-d-printing', name: '3D Printing & Reverse Engineering Centre of Excellence', category: 'Research', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'moot-court', name: 'Moot Court', category: 'Academic Facility', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'digital-nursing-simulation', name: 'Digital Nursing & Simulation Lab', category: 'Healthcare Education', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'vision-science', name: 'Centre for Vision Science & Optometry Practice', category: 'Healthcare Education', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'geotechnical-earth-science', name: 'Advanced Geotechnical & Earth Science Center', category: 'Research', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'capital-market-simulation', name: 'Centre for Capital Market Simulation', category: 'Academic Facility', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'cisco-coe', name: 'Cisco Centre of Excellence', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'tata-learning-centre', name: 'Tata Technologies Learning Center', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'salesforce-coe', name: 'Salesforce Centre of Excellence', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'design-thinking-ar', name: 'Centre for Design Thinking & Augmented Reality', category: 'Innovation', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'incubation-centre', name: 'Galgotias Incubation Center', category: 'Innovation', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'wipro-lab', name: 'Wipro Lab', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'semiconductor-lab', name: 'Semiconductor Research Lab', category: 'Research', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'drone-intelligence', name: 'Centre for Drone Intelligence & Simulation', category: 'Research', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'hp-intel-ai-lab', name: 'HP-Intel AI for Future Workforce Lab', category: 'Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'hostel-mess', name: 'Hostel Mess', category: 'Residential', description: 'Shown in the university campus innovation tour; exact building and footprint are unverified.', confidence: 'officially-listed', source: officialTour },
  { id: 'boys-hostel-plan', name: 'Existing Hostel H01', category: 'Residential', description: 'Label appears on the university master-plan drawing. Current footprint and access require field verification.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'proposed-girls-hostel', name: 'Proposed Girls Hostel', category: 'Residential', description: 'Proposed label on the master plan; do not assume it is built or operational.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'future-hostel', name: 'Future Hostel Block', category: 'Residential', description: 'Future-development label on the master plan, not a verified existing building.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'dining-block', name: 'Dining Block', category: 'Food & Dining', description: 'Label appears on the master-plan drawing; current use and as-built geometry require verification.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'sports-facility', name: 'Sports Facility', category: 'Sports', description: 'Label appears on the master-plan drawing; sports spaces are also shown in university tour material.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'basketball-court', name: 'Basketball Court', category: 'Sports', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'badminton-court', name: 'Badminton Court', category: 'Sports', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'futsal-arena', name: 'Futsal Arena', category: 'Sports', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'drone-soccer-arena', name: 'Drone Soccer Arena', category: 'Sports / Technology', description: 'Shown in the university campus innovation tour.', confidence: 'officially-listed', source: officialTour },
  { id: 'agriculture-field', name: 'Agriculture Field', category: 'Outdoor', description: 'Shown in the university campus innovation tour; boundary and location are not yet surveyed.', confidence: 'officially-listed', source: officialTour },
  { id: 'medical-school', name: 'Medical School', category: 'Academic Building', description: 'Label appears on the master-plan drawing; verify construction and current status.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'hospital', name: 'Hospital', category: 'Healthcare', description: 'Label appears on the master-plan drawing; verify construction and current status.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'faculty-residence', name: 'Faculty Residence', category: 'Residential', description: 'Label appears on the master-plan drawing; verify current as-built status.', confidence: 'master-plan-label', source: masterPlan },
  { id: 'bleachers', name: 'Sports Bleachers', category: 'Sports', description: 'Label appears on the master-plan drawing; geometry and current status require verification.', confidence: 'master-plan-label', source: masterPlan }
]
