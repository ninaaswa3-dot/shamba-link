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
 *
 * Entirely optional from the farmer's side — location_name and precise
 * coordinates stay undefined until they interact with this, at which
 * point ProduceMap will show their listing as an exact pin instead of
 * an "Approximate area" one.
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

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 20 }).addTo(map);

          const icon = L.divIcon({
            className: 'location-picker-pin',
            html: `<div class="relative w-8 h-8 flex items-center justify-center">
                     <span class="absolute w-8 h-8 bg-emerald-500/20 border border-emerald-400 rounded-full animate-ping"></span>
                     <span class="w-4 h-4 bg-emerald-450 rounded-full border-2 border-slate-950 shadow-lg"></span>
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
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-neutral-300 flex items-center space-x-1.5">
          <MapPin className="w-3.5 h-3.5 text-emerald-450" />
          <span>Farm location (optional, recommended)</span>
        </label>
        <button
          type="button"
          onClick={geo.request}
          disabled={geo.status === 'locating'}
          className="flex items-center space-x-1 text-[10px] font-black text-emerald-400 hover:text-emerald-300 disabled:opacity-60 cursor-pointer"
        >
          <LocateFixed className={`w-3 h-3 ${geo.status === 'locating' ? 'animate-spin' : ''}`} />
          <span>{geo.status === 'locating' ? 'Locating…' : 'Use my current location'}</span>
        </button>
      </div>

      <p className="text-[10px] text-neutral-450 leading-relaxed font-semibold">
        {hasPin
          ? 'Drag the pin or tap the map to fine-tune it. Buyers will see this as your exact location.'
          : 'Without this, your listing only shows an approximate area on the map based on your county.'}
      </p>

      {geo.errorMessage && <p className="text-[10px] text-amber-450 font-semibold">{geo.errorMessage}</p>}

      <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-white/10 bg-gray-950">
        <div ref={mapRef} className="w-full h-full" />
        {!mapReady && !loadFailed && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-950">
            <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {loadFailed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-950 space-y-2">
            <p className="text-[10px] text-neutral-450 font-semibold">Map preview failed to load.</p>
            <button
              type="button"
              onClick={() => {
                setLoadFailed(false);
                setRetryToken((t) => t + 1);
              }}
              className="flex items-center space-x-1 text-[10px] font-black text-emerald-400 cursor-pointer"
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
        className="w-full premium-input rounded-xl px-3.5 py-2.5 text-xs font-semibold"
      />
    </div>
  );
}
