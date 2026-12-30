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
