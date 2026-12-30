# GIS data register

## Reference point

| Field | Value |
|---|---|
| Feature | Galgotias University GPS reference point |
| Latitude | 28.364398 |
| Longitude | 77.539712 |
| Evidence class | C — public university-hosted photo metadata |
| Source | [University-hosted report PDF](https://www.galgotiasuniversity.edu.in/public/frontend/pdf/events/sdg1/low-income-student-support.pdf) |
| Use | Initial map centering and visual orientation only |

The coordinate appears in GPS Map Camera metadata visible in a university-hosted report. It is a single photo location. Do not treat it as a campus centroid, perimeter, gate, building coordinate or surveyed control point.

## Campus facts

The university's public campus page describes the campus as 52 acres: [Campus overview](https://www.galgotiasuniversity.edu.in/p/infrastructure/campus). The university's public contact page gives the registered campus address: [Contact us](https://www.galgotiasuniversity.edu.in/p/contact-us).

## Missing authoritative GIS inputs

- Georeferenced campus boundary polygon
- Surveyed building footprints and building IDs
- Internal roads, walkways and service access
- Building heights and floor counts
- Elevation/terrain model
- Authorized floor plans and interior survey data

Until these are obtained, no campus boundary polygon or building footprint is drawn in the GIS view.

## Official architectural master plan — newly discovered

| Field | Value |
|---|---|
| Drawing | Galgotia University — Master Plan |
| Drawing number | AWD-GU-MP-001 |
| Revision | R0 |
| Date | 05 January 2024 |
| Consultant | ARCOP Associates Pvt. Ltd. |
| Release status | FOR APPROVAL |
| Nominal scale | 1:1200 |
| Source | [University-hosted master-plan PDF](https://www.galgotiasuniversity.edu.in/public/uploads/media/kNaJmC3Ry3ULBqaHXSSAjUwstVia0ipt7TeVezqB.pdf) |

This is the strongest campus-layout source currently located. It labels existing, proposed and future facilities separately. The drawing notes explicitly say dimensions are to be read and not scaled and require on-site verification. Therefore this repository stores its labels and provenance but does not yet assert georeferenced polygons or as-built status.

### Plan labels captured

- Existing-labelled: Engineering Block, Hostel Block H01, Dining Block, and an additional eastern Existing Block label.
- Proposed-labelled: New Admin Block, Proposed Engineering Block, Proposed Girls Hostel, Medical School, Hospital, Sports Facility, Bleachers and Faculty Residence.
- Future-labelled: Future Academic Block and Future Hostel Block.
- Context: Off-street parking and a 2-acre plot demarcated for a hotel.

See src/data/masterPlan.ts for the machine-readable register. Every item currently has geometryStatus: not-digitized.

## Additional public architectural evidence discovered

- [University façade tender portal](https://www.galgotiasuniversity.edu.in/p/facade-tender) links to facade tender drawings for the New Admin & Engineering Block. This is the preferred public source to investigate visible façade design; drawings must be checked for revision, release status and permitted reuse before modelling.
- [University tender drawing index](https://www.galgotiasuniversity.edu.in/p/Link-for-Tender-Drawings) lists floor-level reflected-ceiling-plan PDFs for the Engineering & Admin building. These are services/ceiling coordination drawings, not a substitute for architectural floor plans, and detailed building services are intentionally not reproduced in this project.
- A November 2024 report describes inauguration of a newly constructed Administrative & Engineering Block. This is secondary corroboration that the New Admin Block label should not remain classified as merely proposed. The feature is now tagged built-confirmed, while its footprint and dimensions remain undigitized pending source drawing extraction and verification.

Public links do not automatically establish that every drawing is current, as-built, or licensed for redistribution. The project links to source portals and records provenance rather than copying restricted technical plans.
