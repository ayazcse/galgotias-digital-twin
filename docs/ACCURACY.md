# Spatial accuracy and evidence policy

The project must distinguish a real-world fact from an estimate or a visual placeholder.

## Evidence classes
- **A — Survey/official:** official CAD/site plan, survey, authorized architectural drawing or measured dimensions.
- **B — Geospatially corroborated:** reliable imagery or open geospatial datasets aligned to known coordinates and cross-checked against references.
- **C — Public reference:** university public page, campus-tour video or public map listing. Useful for facility names, not enough by itself to claim precise geometry.
- **D — Illustrative/estimated:** placeholder geometry used only to develop the interface.

## Rules
1. Do not infer exact building footprints, height, floor count, entrances or adjacency from facility names.
2. Every geospatial feature should eventually include source URL/title, capture date, method, confidence and evidence class.
3. Publicly named facilities are directory entries until their exact location is independently verified.
4. Mark all current 3D blocks as schematic and not to scale.
5. Operational data such as occupancy, energy, traffic and safety events must be labelled simulated unless supplied by an authorized live source.
6. Respect privacy, campus security and intellectual-property restrictions. Do not publish restricted floor plans or sensitive infrastructure.

## Current baseline
The university public campus information describes a 52-acre campus in Greater Noida. This repository does not yet contain a validated boundary or building-footprint dataset. The current 3D scene is a UI prototype only.

## Architectural master-plan handling

A university-hosted ARCOP master-plan drawing (AWD-GU-MP-001, R0, dated 05 January 2024) has been located. Its release status is FOR APPROVAL, so it is not treated as an as-built survey. Labels are classified as existing-labelled, proposed, future or context. The drawing notes say dimensions are to be read rather than scaled and require site verification. No GIS polygon is created from visual tracing alone. Georeferencing requires multiple independently verified control points and a documented transformation residual.
