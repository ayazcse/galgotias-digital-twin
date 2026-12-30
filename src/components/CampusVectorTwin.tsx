import { useEffect, useRef, useState } from 'react'
import maplibregl, { type Map as MapLibreMap } from 'maplibre-gl'
import mapWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'

maplibregl.setWorkerUrl(mapWorker)

const CAMPUS_CENTER: [number, number] = [77.54208, 28.36715]
const GPS_REFERENCE: [number, number] = [77.539712, 28.364398]

export default function CampusVectorTwin() {
  const host = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const [status, setStatus] = useState('CONNECTING TO VECTOR TILES')
  const [buildings3d, setBuildings3d] = useState(true)
  const [styleReady, setStyleReady] = useState(false)
  const [mapError, setMapError] = useState('')

  useEffect(() => {
    if (!host.current) return
    const map = new maplibregl.Map({
      container: host.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: CAMPUS_CENTER,
      zoom: 17.15,
      pitch: 62,
      bearing: -24,
      maxPitch: 78,
      minZoom: 14,
      maxZoom: 21,
      antialias: true,
      canvasContextAttributes: { antialias: true },
      attributionControl: { compact: true }
    })
    mapRef.current = map
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right')
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-left')
    map.addControl(new maplibregl.FullscreenControl(), 'top-right')

    map.on('load', () => {
      try {
        map.addSource('openfreemap-campus', {
          type: 'vector',
          url: 'https://tiles.openfreemap.org/planet'
        })
        const layers = map.getStyle().layers
        const labelLayer = layers.find(layer => layer.type === 'symbol' && layer.layout?.['text-field'])?.id
        map.addLayer({
          id: 'galgotias-3d-buildings',
          source: 'openfreemap-campus',
          'source-layer': 'building',
          type: 'fill-extrusion',
          minzoom: 14,
          filter: ['!=', ['get', 'hide_3d'], true],
          paint: {
            'fill-extrusion-color': [
              'interpolate', ['linear'], ['coalesce', ['get', 'render_height'], ['get', 'height'], 8],
              0, '#31566a', 8, '#477b91', 20, '#78aabd', 55, '#35c8d2'
            ],
            'fill-extrusion-height': [
              'interpolate', ['linear'], ['zoom'],
              14, 0,
              15, ['coalesce', ['get', 'render_height'], ['get', 'height'], 8]
            ],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0],
            'fill-extrusion-opacity': 0.94,
            'fill-extrusion-vertical-gradient': true
          }
        }, labelLayer)
        new maplibregl.Marker({ color: '#18dfe5', scale: 0.9 })
          .setLngLat(GPS_REFERENCE)
          .setPopup(new maplibregl.Popup({ offset: 24 }).setHTML(
            '<strong>Galgotias University · GPS photo reference</strong><br/>28.364398° N, 77.539712° E<br/><small>University-hosted photo metadata. Reference point only — not a surveyed gate or campus boundary.</small>'
          ))
          .addTo(map)
        setStyleReady(true)
        setStatus('VECTOR MAP ONLINE · OSM BUILDING LAYER')
      } catch (error) {
        setMapError(error instanceof Error ? error.message : 'Unable to add 3D building layer')
        setStatus('3D BUILDING LAYER ERROR')
      }
    })
    map.on('error', event => {
      if (!styleReady) setStatus('LOADING MAP TILES · CHECKING CONNECTION')
      if (event.error?.message) setMapError(event.error.message)
    })
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.getLayer('galgotias-3d-buildings')) return
    map.setLayoutProperty('galgotias-3d-buildings', 'visibility', buildings3d ? 'visible' : 'none')
  }, [buildings3d, styleReady])

  const resetCamera = () => mapRef.current?.flyTo({ center: CAMPUS_CENTER, zoom: 17.15, pitch: 62, bearing: -24, duration: 1500 })
  return <section className="reconstruction-workspace vector-twin-workspace">
    <div className="reconstruction-topline">
      <div>
        <div className="reconstruction-kicker">GALGOTIAS UNIVERSITY · VECTOR GIS / 3D BUILDING TWIN</div>
        <h2>Explore the campus in 3D.</h2>
        <p>Real OpenStreetMap building polygons are extruded from vector tiles. Building height and coverage depend on community mapping; this is not a certified as-built survey.</p>
      </div>
      <div className="reconstruction-status">{status}</div>
    </div>
    <div className="vector-twin-map-wrap">
      <div ref={host} className="vector-twin-map" aria-label="Interactive 3D map of Galgotias University"/>
      <div className="vector-twin-hud vector-twin-hud-top">
        <span><i/> 3D GIS VIEW</span><span>28.36715° N · 77.54208° E</span>
      </div>
      <div className="vector-twin-hud vector-twin-hud-bottom">
        <span>BUILDING GEOMETRY · OPENSTREETMAP / OPENFREEMAP</span>
        <span>HEIGHTS MAY BE ESTIMATED OR MISSING</span>
      </div>
      <div className="vector-twin-tools">
        <button className={buildings3d ? 'selected' : ''} onClick={() => setBuildings3d(v => !v)}>{buildings3d ? '3D BUILDINGS ON' : '3D BUILDINGS OFF'}</button>
        <button onClick={resetCamera}>RESET AERIAL VIEW</button>
      </div>
      {mapError && <div className="vector-twin-warning">Map data note: {mapError}</div>}
    </div>
    <div className="reconstruction-bottom"><span>MAP DATA © OPENSTREETMAP CONTRIBUTORS · OPENFREEMAP</span><span>GPS PIN IS A PHOTO REFERENCE, NOT THE CAMPUS BOUNDARY</span></div>
    <div className="reconstruction-caveat">This layer improves 3D coverage without inventing buildings. It cannot create exact facades, interiors or floor layouts where source data does not exist. The university’s 2024 ARCOP plan remains an approval-stage planning drawing and must be georeferenced before tracing building footprints.</div>
  </section>
}
