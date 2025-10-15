import { useEffect, useRef, useState } from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import Overlay from 'ol/Overlay';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { fromLonLat } from 'ol/proj';
import { Fill, Stroke, Style, Circle as CircleStyle } from 'ol/style';
import { Project } from '../data/mockData';

interface Props {
  projects: Project[];
  selectedState?: string;
  selectedDistrict?: string;
  onStateSelect: (state: string) => void;
}

export default function IndiaMap({
  projects,
  selectedState,
  selectedDistrict,
  onStateSelect,
}: Props) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<Overlay | null>(null);
  const [mapObj, setMapObj] = useState<Map | null>(null);
  const [statesLayer, setStatesLayer] = useState<VectorLayer<VectorSource> | null>(null);

  // Initialize map + overlay
  useEffect(() => {
    const base = new TileLayer({ source: new OSM() });

    const states = new VectorLayer({
      source: new VectorSource({
        url: '/india-states.geojson',
        format: new GeoJSON(),
      }),
      style: new Style({
        fill: new Fill({ color: 'rgba(37,99,235,0.08)' }),
        stroke: new Stroke({ color: '#2563eb', width: 1 }),
      }),
    });

    const map = new Map({
      target: mapRef.current ?? undefined,
      layers: [base, states],
      view: new View({
        center: fromLonLat([78.9629, 22.5937]),
        zoom: 4.5,
      }),
    });

    // popup overlay
    const popup = new Overlay({
      element: popupRef.current ?? undefined,
      autoPan: { animation: { duration: 200 } },
    });
    overlayRef.current = popup;
    map.addOverlay(popup);

    // click handler for features and markers
    map.on('singleclick', (evt) => {
      let hit = false;
      map.forEachFeatureAtPixel(evt.pixel, (feature) => {
        // project markers have 'type' === 'project'
        if (feature.get('type') === 'project') {
          hit = true;
          const geom = feature.getGeometry() as Point;
          const coord = geom.getCoordinates();
          overlayRef.current?.setPosition(coord);
          const data = feature.get('data') as Project;
          if (popupRef.current) {
            popupRef.current.innerHTML = renderPopupHtml(data);
          }
        } else if (feature.get('ST_NM')) {
          hit = true;
          const stateName = feature.get('ST_NM');
          onStateSelect(stateName);
          const extent = feature.getGeometry()?.getExtent();
          if (extent) map.getView().fit(extent, { duration: 700, padding: [20, 20, 20, 20] });
        }
      });
      if (!hit) overlayRef.current?.setPosition(undefined);
    });

    setMapObj(map);
    setStatesLayer(states);

    return () => map.setTarget('');
  }, [onStateSelect]);

  // Render popup HTML (tailwind-free inline card for portability)
  const renderPopupHtml = (p: Project) =>
    `<div style="min-width:200px;background:#fff;border-radius:8px;padding:10px;box-shadow:0 6px 18px rgba(0,0,0,0.12);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial;">
      <div style="font-weight:600;margin-bottom:6px;font-size:14px;">${escapeHtml(p.name)}</div>
      <div style="font-size:12px;margin-bottom:4px;">State: <b>${escapeHtml(p.state)}</b></div>
      <div style="font-size:12px;margin-bottom:4px;">District: <b>${escapeHtml(p.district)}</b></div>
      <div style="font-size:12px;margin-bottom:4px;">Status: <b>${escapeHtml(p.status)}</b> • Progress: <b>${p.progress}%</b></div>
      <div style="font-size:12px;margin-top:6px;">Budget: <b>₹${(p.totalBudget / 1e7).toFixed(2)} Cr</b></div>
    </div>`;

  // small helper to avoid XSS if content ever comes from user
  const escapeHtml = (s?: string) =>
    (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Add / refresh project markers
  useEffect(() => {
    if (!mapObj) return;

    // remove old marker layer if exists
    const existing = mapObj
      .getLayers()
      .getArray()
      .find((l) => l.get('name') === 'project-markers') as VectorLayer<VectorSource> | undefined;
    if (existing) mapObj.removeLayer(existing);

    const source = new VectorSource();
    const getColor = (status: string) =>
      status === 'ongoing' ? '#10b981' : status === 'delayed' ? '#facc15' : status === 'pending' ? '#9ca3af' : '#3b82f6';

    projects.forEach((p) => {
      if (!p.coordinates) return;
      const feat = new Feature({
        geometry: new Point(fromLonLat([p.coordinates.lng, p.coordinates.lat])),
        type: 'project',
        data: p,
      });
      feat.setStyle(
        new Style({
          image: new CircleStyle({
            radius: 7,
            fill: new Fill({ color: getColor(p.status) }),
            stroke: new Stroke({ color: '#fff', width: 1.5 }),
          }),
        })
      );
      source.addFeature(feat);
    });

    const markerLayer = new VectorLayer({ source });
    markerLayer.set('name', 'project-markers');
    mapObj.addLayer(markerLayer);
  }, [projects, mapObj]);

  // Auto-zoom when selectedState or selectedDistrict changes
  useEffect(() => {
    if (!mapObj || !statesLayer) return;

    // District zoom: center on first project in district; open popup for that project
    if (selectedDistrict) {
      const matches = projects.filter((p) => p.district?.toLowerCase() === selectedDistrict.toLowerCase());
      if (matches.length > 0) {
        const target = matches[0];
        if (target.coordinates) {
          const coord = fromLonLat([target.coordinates.lng, target.coordinates.lat]);
          // animate center & zoom
          mapObj.getView().animate({ center: coord, zoom: 8, duration: 700 });
          // open popup on the marker: find the marker feature and position popup
          const markerLayer = mapObj.getLayers().getArray().find((l) => l.get('name') === 'project-markers') as
            | VectorLayer<VectorSource>
            | undefined;
          if (markerLayer) {
            const feature = markerLayer
              .getSource()
              ?.getFeatures()
              .find((f) => {
                const d = f.get('data') as Project | undefined;
                return d?.id === target.id;
              });
            if (feature) {
              const geom = feature.getGeometry() as Point;
              const position = geom.getCoordinates();
              overlayRef.current?.setPosition(position);
              if (popupRef.current) popupRef.current.innerHTML = renderPopupHtml(target);
            }
          } else {
            // fallback: set overlay position directly to coord (no marker)
            overlayRef.current?.setPosition(coord);
            if (popupRef.current) popupRef.current.innerHTML = renderPopupHtml(target);
          }
        }
        return;
      }
    }

    // State zoom: fit to state polygon
    if (selectedState) {
      const feature = statesLayer
        .getSource()
        ?.getFeatures()
        .find((f) => f.get('ST_NM')?.toLowerCase() === selectedState.toLowerCase());
      if (feature) {
        const extent = feature.getGeometry()?.getExtent();
        if (extent) mapObj.getView().fit(extent, { duration: 700, padding: [20, 20, 20, 20] });
        // close popup when zooming to state
        overlayRef.current?.setPosition(undefined);
      }
    }
  }, [selectedState, selectedDistrict, mapObj, statesLayer, projects]);

  return (
    <div className="relative">
      <div ref={mapRef} className="w-full h-[500px] rounded-xl border shadow-inner" />
      {/* popup container — absolutely positioned by OpenLayers overlay */}
      <div
        ref={popupRef}
        style={{ position: 'absolute', display: 'none' }}
        // OpenLayers will set actual position; visibility controlled by overlay.setPosition
        onMouseDown={(e) => e.stopPropagation()}
      />
    </div>
  );
}
