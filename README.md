# Galgotias Digital Twin

A zero-budget, accuracy-first 3D digital twin initiative for Galgotias University, Greater Noida.

> **Current status:** interactive 3D schematic + OpenStreetMap GIS context. The 3D campus geometry is illustrative and is NOT a surveyed reconstruction. The GIS view currently contains one GPS reference point sourced from a university-hosted document; it does not claim to show the campus boundary or exact building footprints.

## Current foundation
- React + TypeScript + Vite
- React Three Fiber / Three.js 3D schematic viewport
- Leaflet + OpenStreetMap campus map context
- Searchable public-reference facility directory
- Evidence register and accuracy policy

## Run locally
```bash
npm install
npm run dev
```

## Accuracy policy
See [docs/ACCURACY.md](docs/ACCURACY.md) and [docs/GIS_DATA_REGISTER.md](docs/GIS_DATA_REGISTER.md). Every spatial feature must carry provenance and an accuracy class. Simulated operational values must be labelled as simulated.

## Next required inputs
An official georeferenced campus/site plan, building footprints or CAD drawings, dimensions/heights, authorized floor plans and verified photo references. Do not publish restricted campus security or infrastructure details.

## Attribution
Map tiles are served by OpenStreetMap's standard tile service and must follow its [tile usage policy](https://operations.osmfoundation.org/policies/tiles/). Map data © OpenStreetMap contributors. Do not bulk-download or prefetch tiles.


## Simulation Studio

The interactive scenario lab is available below the spatial workspace. It lets users vary synthetic occupancy, ambient temperature and mobility intensity, then observe illustrative energy, crowd, cooling and response-risk indicators. These outputs are **sandbox estimates**, not live university telemetry or engineering-grade predictions.

## Spatial evidence validation

The repository stores the current university-hosted GPS photo reference in `public/data/campus-reference.geojson`. The point is provenance-tagged and must not be treated as the campus centroid, entrance, boundary or building location. The validation script rejects unapproved geometry types so that guessed campus polygons are not silently introduced.

Run:

```bash
npm run check:geo
npm run build
```

The production build runs the GeoJSON evidence check before TypeScript compilation and Vite bundling.


## Conceptual 3D environment

The 3D explorer now includes a procedural architectural blockout with facade glazing, roof volumes, a central plaza, circulation roads, landscape trees, pathway lighting, atmospheric sky and orbit controls. This is a **visual development environment**, not a surveyed reconstruction. Building positions, dimensions, labels, roads and landscaping are illustrative placeholders and must be replaced with verified GIS/CAD/survey inputs before accuracy claims or operational use.

### Accuracy gates for the next reconstruction stage

1. Import a verified campus perimeter polygon with source, date, CRS and positional accuracy.
2. Import verified building footprints and assign persistent building IDs.
3. Attach floor counts, elevations and floor plans only when supported by university records.
4. Reconstruct facade geometry from measured dimensions, approved drawings and georeferenced imagery.
5. Validate model alignment against independent control points before publishing an “accurate” status.

## Official master-plan reference

The interface includes a Master Plan view embedding the university-hosted ARCOP drawing AWD-GU-MP-001 (R0, 05 January 2024). The drawing is marked FOR APPROVAL; it is a planning reference, not an as-built survey. Existing-labelled, proposed, future and context items are registered separately in src/data/masterPlan.ts. Their GIS geometries remain explicitly not digitized pending georeferencing and field verification.
