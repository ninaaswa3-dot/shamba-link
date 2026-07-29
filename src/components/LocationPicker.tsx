import React, { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, RotateCw } from 'lucide-react';
import { useGeolocation } from '../utils/useGeolocation';

export interface LocationValue {
  latitude?: number;
  longitude?: number;
  location_name?: string;
}

interface LocationPickerProps {
  value: LocationValue;
  onChange: (value: LocationValue) => void;
  /** County centroid to center the preview map on before a location is set. */
  fallbackCenter?: { lat: number; lng: number };
}

const MAX_LOAD_RETRIES = 30;

/**
 * Lets a farmer set the real location their produce shows up at on
 * ProduceMap, instead of every listing silently falling back to a
 * county-level approximation. "Use my current location" fills the pin
 * via GPS; the pin is then draggable for fine-tuning (e.g. moving it to
 * the actual gate or market stall rather than wherever GPS landed).
 */
export default function LocationPicker({ value, onChange, fallbackCenter }: LocationPickerProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const [mapReady, setMapReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const geo = useGeolocation();

  const center = fallbackCenter || { lat: -1.1667, lng: 36.8333 }; // Kiambu, matches the app-wide default
  const hasPin = value.latitude !== undefined && value.longitude !== undefined;

  // Init the small preview map once.
  useEffect(() => {
    let cancelled = false;
    let timer: any;
    let retries = 0;

    function tryInit() {
      if (cancelled) return;
      if (mapRef.current && !leafletMapRef.current) {
        const L = (window as any).L;
        if (L) {
          const startLat = value.latitude ?? center.lat;
          const startLng = value.longitude ?? center.lng;

          const map = L.map(mapRef.current, {
            center: [startLat, startLng],
            zoom: hasPin ? 14 : 9,
            zoomControl: true,
            attributionControl: false,
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 20 }).addTo(map);

          const icon = L.divIcon({
            className: 'location-picker-pin',
            html: `<div class="relative w-8 h-8 flex items-center justify-center">
                     <span class="absolute w-8 h-8 bg-emerald-500/30 border border-emerald-500 rounded-full animate-ping"></span>
                     <span class="w-4 h-4 bg-emerald-600 rounded-full border-2 border-white shadow-lg"></span>
                   </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
          });

          const marker = L.marker([startLat, startLng], { icon, draggable: true }).addTo(map);
          marker.on('dragend', () => {
            const pos = marker.getLatLng();
            onChange({ ...value, latitude: pos.lat, longitude: pos.lng });
          });

          map.on('click', (e: any) => {
            marker.setLatLng(e.latlng);
            onChange({ ...value, latitude: e.latlng.lat, longitude: e.latlng.lng });
          });

          markerRef.current = marker;
          leafletMapRef.current = map;
          setMapReady(true);
          setLoadFailed(false);
          return;
        }
      }
      retries += 1;
      if (retries > MAX_LOAD_RETRIES) {
        setLoadFailed(true);
        return;
      }
      timer = setTimeout(tryInit, 100);
    }

    tryInit();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        markerRef.current = null;
      }
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryToken]);

  // When GPS resolves, move the pin and report it up.
  useEffect(() => {
    if (!geo.position || !mapReady) return;
    const map = leafletMapRef.current;
    const marker = markerRef.current;
    if (map && marker) {
      marker.setLatLng([geo.position.lat, geo.position.lng]);
      map.setView([geo.position.lat, geo.position.lng], 15, { animate: true });
    }
    onChange({ ...value, latitude: geo.position.lat, longitude: geo.position.lng });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo.position, mapReady]);

  return (
    <div className="space-y-2.5 font-sans">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
          <span>Farm location (optional, recommended)</span>
        </label>
        <button
          type="button"
          onClick={geo.request}
          disabled={geo.status === 'locating'}
          className="flex items-center space-x-1 text-[10px] font-black text-emerald-700 hover:text-emerald-800 disabled:opacity-60 cursor-pointer"
        >
          <LocateFixed className={`w-3 h-3 ${geo.status === 'locating' ? 'animate-spin' : ''}`} />
          <span>{geo.status === 'locating' ? 'Locating…' : 'Use my current location'}</span>
        </button>
      </div>

      <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
        {hasPin
          ? 'Drag the pin or tap the map to fine-tune it. Buyers will see this as your exact location.'
          : 'Without this, your listing only shows an approximate area on the map based on your county.'}
      </p>

      {geo.errorMessage && <p className="text-[10px] text-amber-600 font-semibold">{geo.errorMessage}</p>}

      <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-emerald-100 bg-[#F4F8F5]">
        <div ref={mapRef} className="w-full h-full" />
        {!mapReady && !loadFailed && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#F4F8F5]">
            <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {loadFailed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F8F5] space-y-2">
            <p className="text-[10px] text-slate-500 font-semibold">Map preview failed to load.</p>
            <button
              type="button"
              onClick={() => {
                setLoadFailed(false);
                setRetryToken((t) => t + 1);
              }}
              className="flex items-center space-x-1 text-[10px] font-black text-emerald-700 cursor-pointer"
            >
              <RotateCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        )}
      </div>

      <input
        type="text"
        value={value.location_name || ''}
        onChange={(e) => onChange({ ...value, location_name: e.target.value })}
        placeholder="Landmark or description (e.g. 'Behind Kangemi market')"
        className="w-full fresh-input rounded-xl px-3.5 py-2.5 text-xs font-semibold"
      />
    </div>
  );
}
