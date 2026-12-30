import { CircleMarker, MapContainer, Popup, ScaleControl, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { campusReference } from '../data/campusGeo'
import { masterPlanSource } from '../data/masterPlan'

export default function CampusMap() {
  const [lat, lon] = campusReference.coordinate
  return <div className="campus-map">
    <MapContainer center={[lat, lon]} zoom={16} scrollWheelZoom zoomControl>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <ScaleControl position="bottomleft" />
      <CircleMarker center={[lat, lon]} radius={9} pathOptions={{ color: '#8de3d5', weight: 3, fillColor: '#3a9c91', fillOpacity: 0.9 }}>
        <Popup>
          <strong>Galgotias University — GPS reference</strong><br />
          {lat.toFixed(6)}, {lon.toFixed(6)}<br />
          GPS coordinate transcribed from a university-hosted report photo. This is a reference point, not a surveyed campus boundary or building footprint.
        </Popup>
      </CircleMarker>
    </MapContainer>
    <div className="map-evidence">
      <b>GEOREFERENCE / EVIDENCE C</b>
      <strong>Galgotias University</strong><br />
      One GPS-tagged campus reference point from a university-hosted document. No campus perimeter or building polygons are asserted yet.<br />
      <a href={campusReference.sourceUrl} target="_blank" rel="noreferrer">Open GPS source ↗</a><br /><a href={masterPlanSource.url} target="_blank" rel="noreferrer">Open official master plan ↗</a>
    </div>
  </div>
}