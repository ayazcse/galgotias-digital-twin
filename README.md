# Galgotias Digital Twin

A zero-budget, accuracy-first 3D digital twin initiative for Galgotias University, Greater Noida.

> **Current status:** foundation scaffold. The 3D campus geometry is illustrative and is NOT a surveyed or verified reconstruction. Building footprints, positions, heights and interiors will only be promoted to verified status when supported by official plans, reliable geospatial data or measurements.

## Goals
- Geospatial campus context and verified points of interest
- Interactive 3D exploration with aerial/orbit navigation
- Facility directory and building information
- Future simulation modules: pedestrian flow, traffic/parking, energy, environment and emergency planning
- Browser-first delivery, with a later Windows desktop build

## Stack
- React + TypeScript + Vite
- React Three Fiber + Three.js + Drei
- Tailwind-free CSS design system (keeps the initial setup lightweight)
- Planned GIS pipeline: QGIS + GeoJSON; PostGIS/FastAPI when a backend is justified
- Planned desktop client: Godot 4

## Run locally
```bash
npm install
npm run dev
```

## Accuracy policy
See [docs/ACCURACY.md](docs/ACCURACY.md). Every spatial feature must carry a source and an accuracy class. Simulated operational values must be labelled as simulated; never present them as live university data.

## Data needed for a high-fidelity model
Official campus/site plan, building footprints or CAD drawings, building dimensions/heights, floor plans where authorized, verified photo references and permission for any restricted material.

## Attribution
OpenStreetMap data, if used, must be attributed to OpenStreetMap contributors and used in accordance with the applicable OSM tile/data policies. Do not scrape public map tiles.
