export type Facility = {
  id: string
  name: string
  category: string
  description: string
  confidence: 'public-reference' | 'to-verify'
}

export const facilities: Facility[] = [
  { id: 'knowledge-centre', name: 'Knowledge Centre', category: 'Learning', description: 'Named in the university public campus-tour material. Exact footprint and position require verification.', confidence: 'public-reference' },
  { id: 'supercomputing-ai', name: 'Centre for Supercomputing & Advanced AI Research', category: 'Research', description: 'Publicly listed campus facility; building placement and interior layout are not yet verified.', confidence: 'public-reference' },
  { id: 'ios-development', name: 'iOS Development Centre', category: 'Technology', description: 'Publicly listed campus facility. Exact location to be confirmed against a campus plan.', confidence: 'public-reference' },
  { id: 'three-d-printing', name: '3D Printing & Reverse Engineering CoE', category: 'Research', description: 'Publicly listed campus facility. Exact location to be confirmed.', confidence: 'public-reference' },
  { id: 'incubation-centre', name: 'Incubation Centre', category: 'Innovation', description: 'Publicly listed campus facility. Exact location to be confirmed.', confidence: 'public-reference' },
  { id: 'sports-arena', name: 'Indoor Sports Arena', category: 'Sports', description: 'Campus amenity listed in public university information; spatial details need verification.', confidence: 'public-reference' },
  { id: 'agriculture-field', name: 'Agriculture Field', category: 'Outdoor', description: 'Named in public campus-tour material; boundary and position need mapping.', confidence: 'public-reference' },
  { id: 'boys-hostel', name: 'Boys Hostel', category: 'Residential', description: 'Public map reference only. Building footprint and access are not surveyed.', confidence: 'to-verify' }
]