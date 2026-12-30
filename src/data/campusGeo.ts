export const campusReference = {
  name: 'Galgotias University — GPS reference point',
  coordinate: [28.364398, 77.539712] as [number, number],
  coordinateOrder: 'latitude, longitude',
  evidenceClass: 'C — public university-hosted photo metadata',
  sourceTitle: 'University-hosted report PDF containing GPS Map Camera metadata',
  sourceUrl: 'https://www.galgotiasuniversity.edu.in/public/frontend/pdf/events/sdg1/low-income-student-support.pdf',
  note: 'This coordinate is a single photo GPS reference. It is not a surveyed campus centroid, boundary, entrance, building footprint or navigation guarantee.',
  verifiedFor: ['map reference point only'],
  notVerified: ['campus boundary', 'building footprints', 'roads and pathways', 'building heights', 'floor plans']
} as const
