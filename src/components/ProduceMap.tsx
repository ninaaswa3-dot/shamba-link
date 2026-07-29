import { useRef, useState, useEffect, useMemo } from 'react';
import { LocateFixed, RotateCw, Navigation, ShieldCheck } from 'lucide-react';
import { KENYA_COUNTIES } from '../utils/counties';
import { useGeolocation } from '../utils/useGeolocation';
import { distanceKm, formatDistance, approximateOffset } from '../utils/geo';
import type { Listing, Profile } from '../types';

export interface ProduceMapProps {
  listings: Listing[];
  profiles: Profile[];
  selectedCounty?: string;
  selectedCategory?: string;
  searchQuery?: string;
  selectedFarmerFilter?: string;
  activeMarketTab?: string;
  radiusFilter?: number | 'all';
  hoveredListingId?: string | null;
  onSelectListing?: (listing: Listing) => void;
  onSelectFarmer?: (farmerName: string) => void;
  className?: string;
}

interface ResolvedListingPoint {
  listing: Listing;
  farmer?: Profile;
  lat: number;
  lng: number;
  isApprox: boolean;
}

const MAX_LOAD_RETRIES = 35;

export default function ProduceMap({
  listings,
  profiles,
  selectedCounty = 'All',
  selectedCategory = 'All',
  searchQuery = '',
  selectedFarmerFilter = '',
  activeMarketTab = 'all',
  radiusFilter = 'all',
  hoveredListingId = null,
  onSelectListing,
  className = '',
}: ProduceMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const clusterGroupRef = useRef<any>(null);
  const markersMapRef = useRef<Map<string, any>>(new Map());

  const [mapReady, setMapReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const geo = useGeolocation();

  // Resolve Listing Coordinates & Honest Location Status
  const resolvedPoints = useMemo<ResolvedListingPoint[]>(() => {
    const activeListings = listings.filter((l) => l.status === 'active' || l.status === 'pending_payment');

    return activeListings.map((list) => {
      const farmer = profiles.find((p) => p.id === list.farmer_id);
      let lat = list.latitude;
      let lng = list.longitude;
      let isApprox = false;

      if (lat === undefined || lng === undefined) {
        isApprox = true;
        const cName = list.county || farmer?.county || 'Kiambu';
        const countyData =
          KENYA_COUNTIES.find((c) => c.name.toLowerCase() === cName.toLowerCase()) || KENYA_COUNTIES[21];
        const { latOffset, lngOffset } = approximateOffset(list.id);
        lat = countyData.lat + latOffset;
        lng = countyData.lng + lngOffset;
      }

      return { listing: list, farmer, lat, lng, isApprox };
    });
  }, [listings, profiles]);

  // Apply Shared Filters
  const filteredPoints = useMemo(() => {
    return resolvedPoints.filter(({ listing: list, farmer, lat, lng }) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        list.title.toLowerCase().includes(q) ||
        (list.description || '').toLowerCase().includes(q) ||
        (list.county || '').toLowerCase().includes(q);

      const listCounty = list.county || farmer?.county || 'Kiambu';
      const matchesCounty = selectedCounty === 'All' || listCounty.toLowerCase() === selectedCounty.toLowerCase();

      const cleanTags = list.tags || [];
      const matchesCategory =
        selectedCategory === 'All' ||
        cleanTags.includes(selectedCategory) ||
        list.title.toLowerCase().includes(selectedCategory.toLowerCase());

      const matchesFarmer = !selectedFarmerFilter || farmer?.full_name === selectedFarmerFilter;

      const matchesTab =
        activeMarketTab === 'all' ||
        (activeMarketTab === 'standard' && list.listing_type === 'standard') ||
        (activeMarketTab === 'projects' && list.listing_type === 'project');

      let matchesRadius = true;
      if (geo.position && radiusFilter !== 'all') {
        matchesRadius = distanceKm(geo.position, { lat, lng }) <= radiusFilter;
      }

      return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab && matchesRadius;
    });
  }, [resolvedPoints, searchQuery, selectedCounty, selectedCategory, selectedFarmerFilter, activeMarketTab, radiusFilter, geo.position]);

  // Initialize Leaflet Map Instance
  useEffect(() => {
    let cancelled = false;
    let timer: any;
    let retries = 0;

    function tryInit() {
      if (cancelled) return;
      if (mapRef.current && !leafletMapRef.current) {
        const L = (window as any).L;
        if (L) {
          const map = L.map(mapRef.current, {
            center: [-1.286389, 36.817223],
            zoom: 8,
            zoomControl: false,
            attributionControl: false,
          });

          L.control.zoom({ position: 'bottomright' }).addTo(map);

          const tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
          L.tileLayer(tileUrl, { maxZoom: 19 }).addTo(map);

          let clusterGroup = null;
          if (L.markerClusterGroup) {
            clusterGroup = L.markerClusterGroup({
              showCoverageOnHover: false,
              maxClusterRadius: 40,
              iconCreateFunction: (cluster: any) => {
                const count = cluster.getChildCount();
                return L.divIcon({
                  html: `<div class="w-9 h-9 rounded-full bg-emerald-600 border-2 border-white text-white font-mono font-bold text-xs flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                           ${count}
                         </div>`,
                  className: 'marker-cluster-custom',
                  iconSize: [36, 36],
                });
              },
            });
            map.addLayer(clusterGroup);
            clusterGroupRef.current = clusterGroup;
          }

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
      timer = setTimeout(tryInit, 120);
    }

    tryInit();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        clusterGroupRef.current = null;
        markersMapRef.current.clear();
      }
      setMapReady(false);
    };
  }, [retryToken]);

  // Sync Markers to Leaflet Cluster Group
  useEffect(() => {
    const map = leafletMapRef.current;
    const L = (window as any).L;
    if (!map || !L || !mapReady) return;

    const clusterGroup = clusterGroupRef.current || map;
    if (clusterGroupRef.current) {
      clusterGroupRef.current.clearLayers();
    }
    markersMapRef.current.clear();

    const bounds = L.latLngBounds([]);

    filteredPoints.forEach(({ listing, farmer, lat, lng, isApprox }) => {
      bounds.extend([lat, lng]);

      const distLabel = geo.position ? formatDistance(distanceKm(geo.position, { lat, lng })) : '';

      const pinHtml = isApprox
        ? `<div class="relative w-8 h-8 flex items-center justify-center group cursor-pointer">
             <span class="w-4 h-4 bg-amber-500 rounded-full border-2 border-white shadow-md"></span>
             <span class="absolute -top-1 -right-1 text-[8px] bg-amber-600 text-white font-mono px-1 rounded-full">~</span>
           </div>`
        : `<div class="relative w-9 h-9 flex items-center justify-center group cursor-pointer">
             <span class="absolute w-8 h-8 bg-emerald-500/30 rounded-full animate-ping"></span>
             <span class="w-5 h-5 bg-emerald-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-[10px]">✓</span>
           </div>`;

      const customIcon = L.divIcon({
        className: `produce-marker-${listing.id}`,
        html: pinHtml,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([lat, lng], { icon: customIcon });

      const farmerName = farmer ? farmer.full_name : 'Unattributed Farmer';
      const locBadge = isApprox
        ? '<span class="text-[9px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold">Approximate Area</span>'
        : '<span class="text-[9px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full font-bold">✓ Verified GPS</span>';

      const popupContent = `
        <div class="p-3 max-w-xs space-y-2 font-sans text-slate-900">
          <div class="flex items-center justify-between">
            ${locBadge}
            ${distLabel ? `<span class="text-[10px] font-mono font-bold text-slate-500">${distLabel}</span>` : ''}
          </div>
          <h4 class="font-bold text-sm text-slate-900">${listing.title}</h4>
          <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
            <span class="font-mono font-bold text-emerald-700">KES ${listing.price}/${listing.unit}</span>
            <span class="font-bold text-slate-700">${farmerName}</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 260 });

      marker.on('click', () => {
        if (onSelectListing) {
          onSelectListing(listing);
        }
      });

      if (clusterGroupRef.current) {
        clusterGroupRef.current.addLayer(marker);
      } else {
        marker.addTo(map);
      }

      markersMapRef.current.set(listing.id, marker);
    });

    if (filteredPoints.length > 0 && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
  }, [filteredPoints, mapReady, geo.position, onSelectListing]);

  // Handle Card Hover Highlight
  useEffect(() => {
    if (!hoveredListingId || !mapReady) return;
    const marker = markersMapRef.current.get(hoveredListingId);
    if (marker && leafletMapRef.current) {
      marker.openPopup();
      leafletMapRef.current.panTo(marker.getLatLng(), { animate: true });
    }
  }, [hoveredListingId, mapReady]);

  return (
    <div className={`relative w-full h-[540px] rounded-3xl overflow-hidden agri-glass-panel shadow-xl ${className}`}>
      
      {/* Map Element */}
      <div ref={mapRef} className="w-full h-full z-10" />

      {/* Map Control Bar Overlay */}
      <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={geo.request}
          disabled={geo.status === 'locating'}
          className="px-3.5 py-2 bg-white/95 text-slate-800 rounded-xl border border-emerald-200 text-xs font-bold flex items-center gap-1.5 shadow-md hover:border-emerald-500 transition-all cursor-pointer"
        >
          <LocateFixed className={`w-3.5 h-3.5 text-emerald-600 ${geo.status === 'locating' ? 'animate-spin' : ''}`} />
          <span>{geo.status === 'locating' ? 'Locating…' : 'Near Me'}</span>
        </button>

        {geo.position && (
          <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-mono font-bold shadow-sm flex items-center gap-1">
            <Navigation className="w-3 h-3 text-emerald-600" />
            <span>GPS Active</span>
          </span>
        )}
      </div>

      {/* Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-emerald-200 text-[10px] font-bold text-slate-800 shadow-md flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verified GPS Location</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
          <span>Approximate Area</span>
        </div>
      </div>

      {/* Loading Overlay */}
      {!mapReady && !loadFailed && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/90">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-slate-700">Loading Leaflet Produce Map…</span>
          </div>
        </div>
      )}

      {/* Failure Retry Overlay */}
      {loadFailed && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/95 p-4 text-center space-y-3">
          <p className="text-xs font-bold text-slate-700">Map tiles could not be loaded.</p>
          <button
            type="button"
            onClick={() => {
              setLoadFailed(false);
              setRetryToken((t) => t + 1);
            }}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer hover:bg-emerald-700"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Retry Loading Map</span>
          </button>
        </div>
      )}

    </div>
  );
}
