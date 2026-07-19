import React, { useRef, useState, useEffect, useMemo } from 'react';
import { LocateFixed, X, AlertTriangle, RotateCw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { KENYA_COUNTIES } from '../utils/counties';
import { useGeolocation } from '../utils/useGeolocation';
import { distanceKm, formatDistance, approximateOffset } from '../utils/geo';
import type { Listing, Profile } from '../types';

interface ProduceMapProps {
  onSelectFarmer: (name: string) => void;
  onSelectListing?: (listing: any) => void;
  searchQuery?: string;
  selectedCounty?: string;
  selectedCategory?: string;
  selectedFarmerFilter?: string;
  activeMarketTab?: string;
}

type RadiusOption = 'all' | 5 | 15 | 30 | 50;
const RADIUS_OPTIONS: RadiusOption[] = ['all', 5, 15, 30, 50];

// How long we'll keep polling for the Leaflet + marker-cluster globals to
// show up before giving up and showing a retry state. 100ms * 40 = ~4s,
// generous for a slow connection loading two CDN scripts.
const MAX_LOAD_RETRIES = 40;

interface ResolvedListing {
  listing: Listing;
  farmer: Profile | undefined;
  lat: number;
  lng: number;
  /** True when this pin is placed by county-level approximation, not a real farm location. */
  isApprox: boolean;
}

export default function ProduceMap({
  onSelectFarmer,
  onSelectListing,
  searchQuery = '',
  selectedCounty = 'All',
  selectedCategory = 'All',
  selectedFarmerFilter = '',
  activeMarketTab = 'all',
}: ProduceMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const clusterGroupRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);

  const [selectedFarmerName, setSelectedFarmerName] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const [radius, setRadius] = useState<RadiusOption>('all');

  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  const geo = useGeolocation();

  // Latest listings/callback kept in refs so the map only has to be built
  // once on mount — the previous version rebuilt the entire Leaflet
  // instance (losing pan/zoom position) every time *any* listing changed
  // anywhere in the app. Marker updates below don't need that.
  const listingsRef = useRef(listings);
  useEffect(() => { listingsRef.current = listings; }, [listings]);
  const onSelectListingRef = useRef(onSelectListing);
  useEffect(() => { onSelectListingRef.current = onSelectListing; }, [onSelectListing]);

  // Resolve real-or-approximate coordinates once per listings/profiles change.
  const resolvedListings = useMemo<ResolvedListing[]>(() => {
    const active = listings.filter((l) => l.status === 'active' || l.status === 'pending_payment');

    return active.map((list) => {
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

  // Apply the existing marketplace filters, plus the new distance radius
  // filter, and sort by distance whenever the user has shared a location.
  const filtered = useMemo(() => {
    const withFilters = resolvedListings.filter(({ listing: list, farmer, lat, lng }) => {
      const matchesSearch =
        list.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (list.description || '').toLowerCase().includes(searchQuery.toLowerCase());

      const listCounty = list.county || farmer?.county || 'Kiambu';
      const matchesCounty = selectedCounty === 'All' || listCounty.toLowerCase() === selectedCounty.toLowerCase();

      const cleanTags = list.tags || [];
      const kindVal =
        cleanTags.find((t: string) =>
          ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)
        ) || 'other';
      const matchesCategory = selectedCategory === 'All' || kindVal === selectedCategory;

      const matchesFarmer = !selectedFarmerFilter || farmer?.full_name === selectedFarmerFilter;

      const matchesTab =
        activeMarketTab === 'all' ||
        (activeMarketTab === 'standard' && list.listing_type === 'standard') ||
        (activeMarketTab === 'projects' && list.listing_type === 'project');

      let matchesRadius = true;
      if (geo.position && radius !== 'all') {
        matchesRadius = distanceKm(geo.position, { lat, lng }) <= radius;
      }

      return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab && matchesRadius;
    });

    if (geo.position) {
      const origin = geo.position;
      return [...withFilters].sort(
        (a, b) => distanceKm(origin, { lat: a.lat, lng: a.lng }) - distanceKm(origin, { lat: b.lat, lng: b.lng })
      );
    }

    return withFilters;
  }, [resolvedListings, searchQuery, selectedCounty, selectedCategory, selectedFarmerFilter, activeMarketTab, geo.position, radius]);

  const getCategoryEmoji = (list: Listing) => {
    const titleLower = list.title.toLowerCase();
    const cleanTags = list.tags || [];
    const kindVal =
      cleanTags.find((t: string) =>
        ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)
      ) || 'other';

    if (kindVal === 'animal') {
      if (titleLower.includes('chicken') || titleLower.includes('broiler')) return '🐔';
      if (titleLower.includes('rabbit')) return '🐇';
      return '🐂';
    }
    if (kindVal === 'animal_product') {
      if (titleLower.includes('egg')) return '🥚';
      if (titleLower.includes('milk')) return '🥛';
      return '🧀';
    }
    if (kindVal === 'vegetable') {
      if (titleLower.includes('tomato')) return '🍅';
      if (titleLower.includes('onion')) return '🧅';
      return '🥬';
    }
    if (kindVal === 'grain') return '🌽';
    if (kindVal === 'fruit') return '🍎';
    return '🌱';
  };

  // Build the map once. Polls for window.L / markerClusterGroup with a
  // retry ceiling instead of assuming a single 100ms timeout is enough —
  // on a slow connection the previous version would just silently render
  // an empty gray box forever.
  useEffect(() => {
    let cancelled = false;
    let timer: any;
    let retries = 0;

    function tryInit() {
      if (cancelled) return;

      if (mapRef.current && !leafletMapRef.current) {
        const L = (window as any).L;
        if (L && typeof L.markerClusterGroup === 'function') {
          const map = L.map(mapRef.current, {
            center: [-0.9, 36.8],
            zoom: 7,
            zoomControl: false,
            attributionControl: false,
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 20,
          }).addTo(map);

          const clusterGroup = L.markerClusterGroup({
            maxClusterRadius: 46,
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: false,
            iconCreateFunction: (cluster: any) =>
              L.divIcon({
                html: `<div>${cluster.getChildCount()}</div>`,
                className: 'marker-cluster-custom',
                iconSize: [40, 40],
              }),
          });
          map.addLayer(clusterGroup);
          clusterGroupRef.current = clusterGroup;

          map.on('popupopen', (e: any) => {
            const popupContainer = e.popup.getElement();
            const inspectBtn = popupContainer?.querySelector('.inspect-popup-btn');
            if (inspectBtn) {
              const listingId = inspectBtn.getAttribute('data-listing-id');
              inspectBtn.addEventListener('click', () => {
                const targetListing = listingsRef.current.find((l) => l.id === listingId);
                if (targetListing && onSelectListingRef.current) {
                  onSelectListingRef.current(targetListing);
                }
              });
            }
          });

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
        clusterGroupRef.current = null;
        userMarkerRef.current = null;
      }
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryToken]);

  // Place/update the "you are here" marker and recenter when location changes.
  useEffect(() => {
    const map = leafletMapRef.current;
    const L = (window as any).L;
    if (!map || !L || !mapReady) return;

    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current);
      userMarkerRef.current = null;
    }

    if (geo.position) {
      const icon = L.divIcon({
        className: 'user-location-pin',
        html: `<div class="relative w-6 h-6 flex items-center justify-center">
                 <span class="absolute w-6 h-6 bg-blue-500/25 rounded-full animate-ping"></span>
                 <span class="relative w-3 h-3 bg-blue-400 rounded-full border-2 border-white shadow-lg"></span>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const marker = L.marker([geo.position.lat, geo.position.lng], { icon, zIndexOffset: 1000 }).addTo(map);
      userMarkerRef.current = marker;
      map.setView([geo.position.lat, geo.position.lng], 11, { animate: true });
    }
  }, [geo.position, mapReady]);

  // Rebuild markers into the cluster group whenever the filtered set changes.
  useEffect(() => {
    const map = leafletMapRef.current;
    const cluster = clusterGroupRef.current;
    const L = (window as any).L;
    if (!map || !cluster || !L || !mapReady) return;

    cluster.clearLayers();
    if (filtered.length === 0) return;

    const bounds: any[] = [];

    filtered.forEach(({ listing: list, farmer, lat, lng, isApprox }) => {
      const isVerified = farmer?.verified_status || false;
      const isProject = list.listing_type === 'project';
      const categoryEmoji = getCategoryEmoji(list);

      bounds.push([lat, lng]);

      const ringBorderColor = isVerified ? 'border-emerald-450' : 'border-amber-400';
      const beaconColor = isVerified ? 'bg-emerald-500/20 border-emerald-400' : 'bg-amber-500/20 border-amber-400';
      const dashClass = isApprox ? 'border-dashed' : 'border-2';

      const customIcon = L.divIcon({
        className: 'custom-map-listing-pin',
        html: `<div class="relative w-10 h-10 flex items-center justify-center bg-gray-955/90 ${dashClass} ${ringBorderColor} rounded-2xl shadow-xl transition-all duration-300 hover:scale-115">
                 <span class="text-base select-none">${categoryEmoji}</span>
                 ${isApprox ? '<span class="absolute -bottom-1 -left-1 text-[8px] bg-gray-900 border border-white/10 rounded-full w-3.5 h-3.5 flex items-center justify-center text-neutral-400">~</span>' : ''}
                 <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                   <span class="animate-ping absolute inline-flex h-full w-full rounded-full ${beaconColor} opacity-75"></span>
                   <span class="relative inline-flex rounded-full h-3 w-3 ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'} border border-slate-950"></span>
                 </span>
               </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([lat, lng], { icon: customIcon });

      let coverUrl = list.image_url || 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60';
      if (list.image_url && list.image_url.startsWith('[') && list.image_url.endsWith(']')) {
        try {
          const parsed = JSON.parse(list.image_url);
          coverUrl = parsed[0];
        } catch (e) {
          // keep fallback cover
        }
      }

      const farmerName = farmer?.full_name || 'Farmer';
      const countyLabel = farmer?.county || list.county || 'Kenya';
      const distanceLabel = geo.position ? formatDistance(distanceKm(geo.position, { lat, lng })) : null;

      marker.bindPopup(
        `
        <div class="p-3 text-white font-sans text-xs bg-slate-955 border border-white/5 rounded-2xl space-y-2.5 w-60 select-none">
          <div class="relative h-24 w-full rounded-xl overflow-hidden border border-white/5 bg-gray-900">
            <img src="${coverUrl}" class="w-full h-full object-cover" />
            <span class="absolute top-2 left-2 text-[8px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider text-slate-950 ${isProject ? 'bg-gradient-to-r from-emerald-400 to-green-500 font-extrabold' : 'bg-white'}">
              ${isProject ? 'Pre-Order' : 'Storefront'}
            </span>
            ${distanceLabel ? `<span class="absolute top-2 right-2 text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#030712]/90 text-blue-300 border border-blue-500/30">${distanceLabel}</span>` : ''}
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-xs text-white truncate max-w-[130px]">${list.title}</span>
              <span class="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black uppercase">
                KES ${list.price}/${list.unit}
              </span>
            </div>
            <p class="text-neutral-450 text-[10px] flex items-center font-bold">
              <span class="w-1.5 h-1.5 mr-1.5 ${isVerified ? 'bg-emerald-400' : 'bg-amber-400'} rounded-full animate-pulse"></span>
              ${isApprox ? `Approximate area — ${countyLabel} County` : `${list.location_name || countyLabel} (${countyLabel} County)`}
            </p>
          </div>
          <div class="flex items-center justify-between border-t border-white/5 pt-2.5">
            <div class="flex items-center space-x-1.5 min-w-0">
              <div class="w-4.5 h-4.5 rounded bg-gray-900 border border-white/5 flex items-center justify-center text-[8px] font-black text-white shrink-0">
                ${farmerName.charAt(0).toUpperCase()}
              </div>
              <span class="text-[9px] text-neutral-305 font-bold truncate max-w-[70px]">${farmerName}</span>
              ${isVerified ? '<span class="text-[7.5px] bg-emerald-500/10 text-emerald-400 px-1 rounded font-black">V</span>' : ''}
            </div>
            <button class="inspect-popup-btn text-[9px] bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 px-2.5 py-1.5 rounded-lg cursor-pointer font-black transition-all shadow-md shadow-emerald-500/10 border border-white/5 active:scale-95" data-listing-id="${list.id}">
              Inspect
            </button>
          </div>
        </div>
      `,
        { className: 'custom-leaflet-popup' }
      );

      cluster.addLayer(marker);
    });

    // Only auto-fit to the pins when we don't have a user location driving
    // the view — once someone's shared their location we keep the map
    // centered there instead of yanking it around as filters change.
    if (!geo.position && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }, [filtered, mapReady]);

  const handleSelectFarm = (name: string) => {
    setSelectedFarmerName(name);
    onSelectFarmer(name);
  };

  return (
    <div className="w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden relative border border-white/5 shadow-2xl bg-gray-950 z-20">
      {/* Floating header */}
      <div className="absolute top-4 left-4 z-40 bg-[#030712]/80 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl max-w-[220px] pointer-events-none select-none shadow-xl">
        <h3 className="text-xs font-black text-white tracking-widest uppercase">Produce Map</h3>
        <p className="text-[9px] text-neutral-455 mt-0.5 leading-normal font-semibold">
          {geo.position ? 'Sorted by distance from you' : 'Explore listings by county or category'}
        </p>
      </div>

      {/* Live count badge */}
      <div className="absolute top-4 right-4 z-40 bg-[#030712]/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center space-x-1.5 pointer-events-none shadow-xl">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-pulse" />
        <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">{filtered.length} Listings</span>
      </div>

      {/* Location controls */}
      <div className="absolute top-16 left-4 z-40 flex flex-col items-start gap-2 max-w-[240px]">
        {geo.status !== 'granted' ? (
          <button
            onClick={geo.request}
            disabled={geo.status === 'locating'}
            className="flex items-center space-x-1.5 bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 px-3 py-2 rounded-xl text-[10px] font-black transition-all cursor-pointer disabled:opacity-60 disabled:cursor-wait shadow-lg"
          >
            <LocateFixed className={`w-3.5 h-3.5 ${geo.status === 'locating' ? 'animate-spin' : ''}`} />
            <span>{geo.status === 'locating' ? 'Locating…' : 'Use my location'}</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                geo.clear();
                setRadius('all');
              }}
              className="flex items-center space-x-1 bg-blue-500/15 text-blue-300 border border-blue-500/30 px-2.5 py-1.5 rounded-lg text-[9px] font-black cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>Clear location</span>
            </button>
            {RADIUS_OPTIONS.map((opt) => (
              <button
                key={String(opt)}
                onClick={() => setRadius(opt)}
                className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black cursor-pointer border transition-all ${
                  radius === opt
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-[#030712]/80 text-neutral-400 border-white/10 hover:text-white'
                }`}
              >
                {opt === 'all' ? 'Any distance' : `≤ ${opt}km`}
              </button>
            ))}
          </div>
        )}

        {(geo.status === 'denied' || geo.status === 'error' || geo.status === 'unsupported') && geo.errorMessage && (
          <p className="text-[9px] text-amber-400 bg-[#030712]/85 border border-amber-500/20 rounded-lg px-2.5 py-1.5 max-w-[220px] font-semibold leading-snug shadow-lg">
            {geo.errorMessage}
          </p>
        )}
      </div>

      {/* Map surface */}
      <div ref={mapRef} className="w-full h-full" style={{ zIndex: 1 }} />

      {/* Loading / failure states */}
      {!mapReady && !loadFailed && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gray-950 space-y-3">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-[10px] text-neutral-450 font-black tracking-widest uppercase">Loading map…</p>
        </div>
      )}

      {loadFailed && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gray-950 space-y-3 px-6 text-center">
          <AlertTriangle className="w-6 h-6 text-amber-450" />
          <p className="text-xs text-neutral-450 font-bold max-w-[240px]">
            The map couldn't load — this can happen on a slow or unstable connection.
          </p>
          <button
            onClick={() => {
              setLoadFailed(false);
              setRetryToken((t) => t + 1);
            }}
            className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3 py-2 rounded-xl text-[10px] font-black cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {selectedFarmerName && (
        <div className="absolute bottom-4 left-4 right-4 z-40 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-3 flex items-center justify-between animate-in fade-in duration-200 shadow-xl">
          <span className="text-[10px] text-emerald-450 font-bold">
            Selected Farm: <strong className="font-extrabold">{selectedFarmerName}</strong>
          </span>
          <button
            onClick={() => {
              setSelectedFarmerName(null);
              onSelectFarmer('');
            }}
            className="text-[9px] bg-[#030712] text-neutral-305 hover:text-white border border-white/10 px-2.5 py-1.5 rounded-lg cursor-pointer font-bold transition-all active:scale-95"
          >
            Clear Filter
          </button>
        </div>
      )}
    </div>
  );
}
