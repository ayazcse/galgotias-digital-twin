import { readFile } from 'node:fs/promises';

const path = new URL('../public/data/campus-reference.geojson', import.meta.url);
const data = JSON.parse(await readFile(path, 'utf8'));

const fail = (message) => {
  console.error(`GeoJSON validation failed: ${message}`);
  process.exit(1);
};

if (data.type !== 'FeatureCollection') fail('root type must be FeatureCollection');
if (!Array.isArray(data.features) || data.features.length === 0) fail('features must be a non-empty array');
if (data.metadata?.crs !== 'OGC:CRS84') fail('metadata.crs must be OGC:CRS84');
if (data.metadata?.coordinateOrder !== 'longitude, latitude') fail('coordinate order must be explicit');
if (!data.metadata?.source?.url) fail('source URL is required');

for (const [index, feature] of data.features.entries()) {
  if (feature.type !== 'Feature') fail(`feature ${index} is not a Feature`);
  if (feature.geometry?.type !== 'Point') fail(`feature ${index}: only verified Point references are currently allowed`);
  const coordinates = feature.geometry.coordinates;
  if (!Array.isArray(coordinates) || coordinates.length < 2) fail(`feature ${index}: invalid coordinates`);
  const [longitude, latitude] = coordinates;
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) fail(`feature ${index}: longitude out of range`);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) fail(`feature ${index}: latitude out of range`);
  if (!feature.properties?.sourceUrl) fail(`feature ${index}: sourceUrl is required`);
  if (!feature.properties?.accuracyClass) fail(`feature ${index}: accuracyClass is required`);
}

console.log(`GeoJSON OK: ${data.features.length} provenance-tagged point feature(s); no inferred polygons accepted.`);
