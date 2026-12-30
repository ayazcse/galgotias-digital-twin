# Galgotias University — evidence register

This project is being reconstructed as a real campus digital twin. A facility being named in a source does not prove its exact coordinates, dimensions, floor count, current operational status, or interior arrangement.

## Primary sources

| Evidence | What it supports | What it does not prove |
|---|---|---|
| [University campus page](https://www.galgotiasuniversity.edu.in/p/infrastructure/campus) | Official 52-acre campus description and broad facilities context | Survey boundary or building footprints |
| [Official 2026–27 prospectus](https://www.galgotiasuniversity.edu.in/public/uploads/media/Prospectus-2026-27-Revised-New.pdf) | Photographs including the Artificial Intelligence & Data Science Block and aerial campus view | Exact dimensions, coordinates or current roof geometry |
| [Official university virtual tour](https://www.galgotiasuniversity.edu.in/p/about/virtual-tour) | Campus visual reference | Survey-grade geometry |
| [Official innovation campus tour](https://www.youtube.com/watch?v=fEh3DX-u4ZI) | Publicly shown named labs, centres, sports and outdoor facilities | Their precise building/room locations |
| [ARCOP master plan, AWD-GU-MP-001, R0, 05 Jan 2024](https://www.galgotiasuniversity.edu.in/public/uploads/media/kNaJmC3Ry3ULBqaHXSSAjUwstVia0ipt7TeVezqB.pdf) | Named zones and intended campus planning arrangement | As-built status; the drawing is marked FOR APPROVAL |
| [Official infrastructure gallery](https://www.galgotiasuniversity.edu.in/p/details-of-infrastructure-facility) | Photos of library, hostel, sports, labs, cafeteria, campus bird's-eye view and other facilities | Georeferenced footprints |

## Facility register

The application directory in `src/data/facilities.ts` records publicly named facilities and their source URLs. It intentionally distinguishes:
- `officially-listed`: named or shown by university-published material.
- `master-plan-label`: appears as a label on the 2024 master-plan drawing; may be proposed, future, or unbuilt.
- `location-unverified`: exact coordinates/footprint have not been field-verified.

## Geometry acceptance rules

A building may be promoted to verified geometry only when it has:
1. A traceable source (official CAD/PDF plan, survey, orthophoto, or measured field capture).
2. A georeferenced footprint with coordinate reference system and control points.
3. Verified dimensions or an explicit uncertainty range.
4. A current-status check distinguishing existing, under-construction, proposed, and future facilities.
5. Source date, capture date, and confidence metadata.

Do not infer exact architecture from a single oblique photo. Use multiple elevations, measured dimensions, floor plans, and/or photogrammetry where available. Do not infer interiors from exterior images.

## Current limitation

The existing procedural 3D blockout is not a faithful Galgotias model. It is retained only as a temporary interaction/lighting prototype and must not be presented as the campus. The workspace now opens on the official master-plan viewer by default while accurate georeferenced reconstruction is developed.

All occupancy, energy, climate, traffic, and safety outputs remain illustrative until authorized live operational data is connected.
