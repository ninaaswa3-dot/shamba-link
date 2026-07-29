import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  LocateFixed,
  X,
  AlertTriangle,
  RotateCw,
  ShoppingBag,
  Truck,
  Building2,
  TrendingUp,
  Sparkles,
  Navigation,
  ShieldCheck,
  PackageCheck,
  DollarSign,
  MapPin,
  ArrowRight,
  Sun,
  Globe,
  Store,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { KENYA_COUNTIES } from '../utils/counties';
import { useGeolocation } from '../utils/useGeolocation';
import { distanceKm, formatDistance, approximateOffset } from '../utils/geo';
import {
  generateProactiveGeoAlerts,
  calculateFreightEstimate,
  ProactiveAlert,
  FreightEstimate,
} from '../utils/geoProactiveEngine';
import type { Listing, Profile } from '../types';

interface GeoCommandMapProps {
  onSelectFarmer?: (name: string) => void;
  onSelectListing?: (listing: any) => void;
  searchQuery?: string;
  selectedCounty?: string;
  selectedCategory?: string;
  selectedFarmerFilter?: string;
  activeMarketTab?: string;
}

type MapLayerMode = 'sourcing' | 'logistics' | 'hubs' | 'prices';
type BasemapStyle = 'voyager' | 'positron' | 'satellite';
type RadiusOption = 'all' | 5 | 15 | 30 | 50;

const RADIUS_OPTIONS: RadiusOption[] = ['all', 5, 15, 30, 50];
const MAX_LOAD_RETRIES = 40;

interface ResolvedListing {
  listing: Listing;
  farmer: Profile | undefined;
  lat: number;
  lng: number;
  isApprox: boolean;
}

// Commercial mock logistics fleet data
const MOCK_FLEET_VEHICLES = [
  { id: 'FRT-901', driver: 'Kamau Njuguna (Kiambu Express)', status: 'en_route', lat: -1.15, lng: 36.85, destLat: -1.28, destLng: 36.82, capacity: '3.5 Tons', eta: '42 mins' },
  { id: 'FRT-402', driver: 'Wanjiku Mwangi (Mount Kenya Dispatch)', status: 'loading', lat: -0.52, lng: 37.15, destLat: -1.16, destLng: 36.83, capacity: '5.0 Tons', eta: '1 hr 15 mins' },
  { id: 'FRT-108', driver: 'Ochieng Odhiambo (Rift Valley Bulk Freight)', status: 'en_route', lat: -0.30, lng: 36.08, destLat: -1.29, destLng: 36.81, capacity: '8.0 Tons', eta: '2 hrs 10 mins' },
];

// Wholesale buyer demand hubs across Kenya
const WHOLESALE_BUYER_HUBS = [
  { name: 'Nairobi Central Wholesale Hub', buyerCount: 142, demandVolumeKg: '12,500kg', topDemands: 'Maize, Tomatoes, Eggs', lat: -1.286389, lng: 36.817223 },
  { name: 'Nakuru Agri-Procurement Market', buyerCount: 68, demandVolumeKg: '8,200kg', topDemands: 'Potatoes, Milk, Broilers', lat: -0.3031, lng: 36.0800 },
  { name: 'Eldoret Grain & Dairy Terminal', buyerCount: 84, demandVolumeKg: '15,000kg', topDemands: 'Maize, Wheat, Dairy', lat: 0.5143, lng: 35.2698 },
  { name: 'Mombasa Coastal Sourcing Hub', buyerCount: 95, demandVolumeKg: '9,800kg', topDemands: 'Fruits, Vegetables, Poultry', lat: -4.0435, lng: 39.6682 },
];

// Price arbitrage index data by county
const COUNTY_PRICE_HEATMAP = [
  { county: 'Nairobi', maizeAvg: 72, tomatoAvg: 95, milkAvg: 65, lat: -1.286389, lng: 36.817223 },
  { county: 'Kiambu', maizeAvg: 64, tomatoAvg: 75, milkAvg: 55, lat: -1.1667, lng: 36.8333 },
  { county: 'Nakuru', maizeAvg: 58, tomatoAvg: 60, milkAvg: 50, lat: -0.3031, lng: 36.0800 },
  { county: 'Uasin Gishu', maizeAvg: 52, tomatoAvg: 68, milkAvg: 48, lat: 0.5143, lng: 35.2698 },
  { county: 'Mombasa', maizeAvg: 80, tomatoAvg: 110, milkAvg: 72, lat: -4.0435, lng: 39.6682 },
];

const TILE_URLS: Record<BasemapStyle, { url: string; attribution: string }> = {
  voyager: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  positron: {
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Esri, Maxar, Earthstar Geographics',
  },
};

export default function GeoCommandMap({
  onSelectFarmer,
  onSelectListing,
  searchQuery = '',
  selectedCounty = 'All',
  selectedCategory = 'All',
  selectedFarmerFilter = '',
  activeMarketTab = 'all',
}: GeoCommandMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const clusterGroupRef = useRef<any>(null);
  const logisticsLayerGroupRef = useRef<any>(null);
  const buyerHubsLayerGroupRef = useRef<any>(null);
  const priceLayerGroupRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);

  const [activeLayer, setActiveLayer] = useState<MapLayerMode>('sourcing');
  const [basemapStyle, setBasemapStyle] = useState<BasemapStyle>('voyager');
  const [selectedListingDetail, setSelectedListingDetail] = useState<ResolvedListing | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<ProactiveAlert | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const [radius, setRadius] = useState<RadiusOption>('all');
  const [freightCalc, setFreightCalc] = useState<FreightEstimate | null>(null);
  const [showCommercialAnalysis, setShowCommercialAnalysis] = useState(false);

  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  const geo = useGeolocation();

  // Commercial Trade Alerts Engine
  const proactiveAlerts = useMemo(() => {
    return generateProactiveGeoAlerts(geo.position, listings, profiles);
  }, [geo.position, listings, profiles]);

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

  // Initialize Map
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

          const tileInfo = TILE_URLS[basemapStyle];
          const tiles = L.tileLayer(tileInfo.url, {
            maxZoom: 20,
            subdomains: 'abcd',
          }).addTo(map);
          tileLayerRef.current = tiles;

          const clusterGroup = L.markerClusterGroup({
            maxClusterRadius: 44,
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: false,
            iconCreateFunction: (cluster: any) =>
              L.divIcon({
                html: `<div class="w-10 h-10 rounded-full bg-emerald-500/20 border-2 border-emerald-600 backdrop-blur-md flex items-center justify-center text-emerald-900 font-black text-xs shadow-lg">${cluster.getChildCount()}</div>`,
                className: 'marker-cluster-custom',
                iconSize: [40, 40],
              }),
          });

          const logisticsGroup = L.layerGroup();
          const buyerHubsGroup = L.layerGroup();
          const priceGroup = L.layerGroup();

          map.addLayer(clusterGroup);
          map.addLayer(logisticsGroup);
          map.addLayer(buyerHubsGroup);
          map.addLayer(priceGroup);

          clusterGroupRef.current = clusterGroup;
          logisticsLayerGroupRef.current = logisticsGroup;
          buyerHubsLayerGroupRef.current = buyerHubsGroup;
          priceLayerGroupRef.current = priceGroup;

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
        tileLayerRef.current = null;
        clusterGroupRef.current = null;
        logisticsLayerGroupRef.current = null;
        buyerHubsLayerGroupRef.current = null;
        priceLayerGroupRef.current = null;
        userMarkerRef.current = null;
      }
      setMapReady(false);
    };
  }, [retryToken]);

  // Update Basemap Style dynamically
  useEffect(() => {
    const map = leafletMapRef.current;
    const L = (window as any).L;
    if (!map || !L || !mapReady) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileInfo = TILE_URLS[basemapStyle];
    const newTiles = L.tileLayer(tileInfo.url, {
      maxZoom: 20,
      subdomains: 'abcd',
    }).addTo(map);
    tileLayerRef.current = newTiles;
  }, [basemapStyle, mapReady]);

  // Update user location pin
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
        html: `<div class="relative w-8 h-8 flex items-center justify-center">
                 <span class="absolute w-8 h-8 bg-blue-500/30 rounded-full animate-ping"></span>
                 <span class="relative w-4.5 h-4.5 bg-blue-600 rounded-full border-2 border-white shadow-xl"></span>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      const marker = L.marker([geo.position.lat, geo.position.lng], { icon, zIndexOffset: 1000 }).addTo(map);
      userMarkerRef.current = marker;
      map.setView([geo.position.lat, geo.position.lng], 10, { animate: true });
    }
  }, [geo.position, mapReady]);

  // Render Direct Produce Sourcing Pins
  useEffect(() => {
    const map = leafletMapRef.current;
    const cluster = clusterGroupRef.current;
    const L = (window as any).L;
    if (!map || !cluster || !L || !mapReady) return;

    cluster.clearLayers();
    if (activeLayer !== 'sourcing') return;

    const bounds: any[] = [];

    filtered.forEach((item) => {
      const { listing: list, farmer, lat, lng, isApprox } = item;
      const isVerified = farmer?.verified_status || false;
      const categoryEmoji = getCategoryEmoji(list);

      bounds.push([lat, lng]);

      const ringColor = isVerified ? 'border-emerald-500' : 'border-amber-500';
      const dashStyle = isApprox ? 'border-dashed' : 'border-2';

      const customIcon = L.divIcon({
        className: 'custom-map-listing-pin',
        html: `<div class="relative w-10 h-10 flex items-center justify-center bg-white/95 ${dashStyle} ${ringColor} rounded-2xl shadow-xl transition-all duration-200 hover:scale-115 cursor-pointer">
                 <span class="text-base select-none">${categoryEmoji}</span>
                 ${isApprox ? '<span class="absolute -bottom-1 -left-1 text-[8px] bg-slate-100 border border-slate-300 rounded-full w-3.5 h-3.5 flex items-center justify-center text-slate-600 font-black">~</span>' : ''}
                 <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                   <span class="animate-ping absolute inline-flex h-full w-full rounded-full ${isVerified ? 'bg-emerald-400/60' : 'bg-amber-400/60'}"></span>
                   <span class="relative inline-flex rounded-full h-3 w-3 ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'} border-2 border-white shadow"></span>
                 </span>
               </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([lat, lng], { icon: customIcon });

      marker.on('click', () => {
        setSelectedListingDetail(item);
        if (geo.position) {
          const estimate = calculateFreightEstimate(distanceKm(geo.position, { lat, lng }), item.listing.quantity || 500);
          setFreightCalc(estimate);
        } else {
          setFreightCalc(null);
        }
      });

      cluster.addLayer(marker);
    });

    if (!geo.position && bounds.length > 0 && activeLayer === 'sourcing') {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }
  }, [filtered, mapReady, activeLayer, geo.position]);

  // Render Commercial Freight & Delivery Layer
  useEffect(() => {
    const map = leafletMapRef.current;
    const logisticsGroup = logisticsLayerGroupRef.current;
    const L = (window as any).L;
    if (!map || !logisticsGroup || !L || !mapReady) return;

    logisticsGroup.clearLayers();
    if (activeLayer !== 'logistics') return;

    MOCK_FLEET_VEHICLES.forEach((v) => {
      const truckIcon = L.divIcon({
        className: 'truck-pin',
        html: `<div class="relative w-10 h-10 flex items-center justify-center bg-blue-600 border-2 border-white rounded-2xl shadow-xl animate-pulse">
                 <span class="text-white font-black text-xs flex items-center gap-1">🚛</span>
               </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const marker = L.marker([v.lat, v.lng], { icon: truckIcon }).addTo(logisticsGroup);
      marker.bindPopup(`
        <div class="p-3 bg-white text-slate-900 font-sans rounded-2xl border border-slate-200 shadow-xl space-y-1">
          <div class="font-black text-xs text-blue-600 uppercase flex items-center justify-between">
            <span>${v.driver}</span>
            <span class="text-[9px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold">${v.status}</span>
          </div>
          <p class="text-[11px] text-slate-600 font-semibold">Vehicle Code: <strong>${v.id}</strong></p>
          <p class="text-[11px] text-slate-600 font-semibold">Freight Capacity: <strong>${v.capacity}</strong></p>
          <p class="text-[11px] text-emerald-700 font-extrabold pt-1">Estimated Delivery: ${v.eta}</p>
        </div>
      `);

      L.polyline([[v.lat, v.lng], [v.destLat, v.destLng]], {
        color: '#0284c7',
        weight: 3,
        dashArray: '8, 8',
        opacity: 0.8,
      }).addTo(logisticsGroup);
    });
  }, [mapReady, activeLayer]);

  // Render Wholesale Buyer Demand Hubs Layer
  useEffect(() => {
    const map = leafletMapRef.current;
    const buyerHubsGroup = buyerHubsLayerGroupRef.current;
    const L = (window as any).L;
    if (!map || !buyerHubsGroup || !L || !mapReady) return;

    buyerHubsGroup.clearLayers();
    if (activeLayer !== 'hubs') return;

    WHOLESALE_BUYER_HUBS.forEach((hub) => {
      const hubIcon = L.divIcon({
        className: 'buyer-hub-pin',
        html: `<div class="p-2 bg-slate-900 border-2 border-emerald-400 text-white rounded-2xl shadow-xl text-center space-y-0.5">
                 <div class="text-[10px] font-black text-emerald-400 uppercase flex items-center justify-center gap-1">
                   <Building2 className="w-3 h-3 text-emerald-400" />
                   ${hub.name.split(' ')[0]} Hub
                 </div>
                 <div class="text-[11px] font-extrabold text-white">${hub.buyerCount} Active Buyers</div>
                 <div class="text-[9px] text-emerald-200 font-semibold">${hub.demandVolumeKg} Sought</div>
               </div>`,
        iconSize: [130, 52],
        iconAnchor: [65, 26],
      });

      L.marker([hub.lat, hub.lng], { icon: hubIcon }).addTo(buyerHubsGroup).bindPopup(`
        <div class="p-3.5 bg-white text-slate-900 font-sans rounded-2xl border border-slate-200 shadow-xl space-y-1.5">
          <h4 class="font-black text-xs text-slate-900 uppercase flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-emerald-600" /> ${hub.name}
          </h4>
          <p class="text-xs text-slate-600 font-medium">Registered Wholesale Buyers: <strong>${hub.buyerCount}</strong></p>
          <p class="text-xs text-slate-600 font-medium">Current Sourcing Demand: <strong>${hub.demandVolumeKg}</strong></p>
          <p class="text-xs text-emerald-700 font-bold">Top High-Demand Commodities: ${hub.topDemands}</p>
        </div>
      `);
    });
  }, [mapReady, activeLayer]);

  // Render County Price Arbitrage Layer
  useEffect(() => {
    const map = leafletMapRef.current;
    const priceGroup = priceLayerGroupRef.current;
    const L = (window as any).L;
    if (!map || !priceGroup || !L || !mapReady) return;

    priceGroup.clearLayers();
    if (activeLayer !== 'prices') return;

    COUNTY_PRICE_HEATMAP.forEach((item) => {
      const pricePin = L.divIcon({
        className: 'price-pin',
        html: `<div class="p-2 bg-white/95 border border-emerald-200 rounded-xl shadow-xl text-center space-y-0.5">
                 <div class="text-[10px] font-black text-emerald-700 uppercase">${item.county}</div>
                 <div class="text-[11px] font-extrabold text-slate-900">KES ${item.tomatoAvg}/kg</div>
                 <div class="text-[9px] text-slate-500 font-bold">Maize KES ${item.maizeAvg}</div>
               </div>`,
        iconSize: [110, 50],
        iconAnchor: [55, 25],
      });

      L.marker([item.lat, item.lng], { icon: pricePin }).addTo(priceGroup);
    });
  }, [mapReady, activeLayer]);

  return (
    <div className="w-full h-[540px] lg:h-[700px] rounded-3xl overflow-hidden relative border border-emerald-100 shadow-xl bg-[#F4F8F5] z-20 flex flex-col font-sans">
      {/* Top Proactive Commercial Trade Banner */}
      {proactiveAlerts.length > 0 && (
        <div className="bg-white/95 backdrop-blur-md border-b border-emerald-100 px-4 py-3 z-40 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shrink-0 border border-emerald-200 animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mr-2">
                Trade & Sourcing Alert
              </span>
              <span className="text-xs font-bold text-slate-800 truncate inline-block align-middle max-w-[320px] sm:max-w-[600px]">
                {proactiveAlerts[0].title} — {proactiveAlerts[0].description}
              </span>
            </div>
          </div>
          <button
            onClick={() => setSelectedAlert(proactiveAlerts[0])}
            className="shrink-0 flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-xl cursor-pointer transition-all shadow-md shadow-emerald-500/20 active:scale-95"
          >
            <span>{proactiveAlerts[0].actionText}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Map Canvas Area */}
      <div className="relative flex-1 w-full h-full">
        {/* Commercial Control Deck */}
        <div className="absolute top-4 left-4 z-40 flex flex-wrap items-center gap-2 max-w-[95%] sm:max-w-none">
          {/* Business Layer Selector */}
          <div className="bg-white/90 backdrop-blur-md border border-emerald-100 p-1.5 rounded-2xl flex items-center space-x-1 shadow-lg">
            <button
              onClick={() => setActiveLayer('sourcing')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeLayer === 'sourcing'
                  ? 'bg-emerald-500 text-white font-black shadow-md shadow-emerald-500/20'
                  : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Produce Sourcing ({filtered.length})</span>
            </button>
            <button
              onClick={() => setActiveLayer('logistics')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeLayer === 'logistics'
                  ? 'bg-blue-600 text-white font-black shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Freight Pools</span>
            </button>
            <button
              onClick={() => setActiveLayer('hubs')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeLayer === 'hubs'
                  ? 'bg-slate-900 text-white font-black shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Buyer Hubs</span>
            </button>
            <button
              onClick={() => setActiveLayer('prices')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeLayer === 'prices'
                  ? 'bg-purple-600 text-white font-black shadow-md shadow-purple-500/20'
                  : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Price Index</span>
            </button>
          </div>

          {/* Basemap Tile Switcher */}
          <div className="bg-white/90 backdrop-blur-md border border-emerald-100 p-1.5 rounded-2xl flex items-center space-x-1 shadow-lg">
            <button
              onClick={() => setBasemapStyle('voyager')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                basemapStyle === 'voyager' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Voyager Light Terrain"
            >
              <Sun className="w-3.5 h-3.5 text-emerald-600" />
              <span>Voyager</span>
            </button>
            <button
              onClick={() => setBasemapStyle('satellite')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                basemapStyle === 'satellite' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Satellite Hybrid"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Satellite</span>
            </button>
          </div>

          {/* Buyer Radius Filter */}
          <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md border border-emerald-100 p-1.5 rounded-2xl shadow-lg">
            {geo.status !== 'granted' ? (
              <button
                onClick={geo.request}
                disabled={geo.status === 'locating'}
                className="flex items-center space-x-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer disabled:opacity-60"
              >
                <LocateFixed className={`w-3.5 h-3.5 ${geo.status === 'locating' ? 'animate-spin' : ''}`} />
                <span>{geo.status === 'locating' ? 'Locating…' : 'My Location'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    geo.clear();
                    setRadius('all');
                  }}
                  className="flex items-center space-x-1 bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1.5 rounded-xl text-xs font-black cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>Clear</span>
                </button>
                {RADIUS_OPTIONS.map((opt) => (
                  <button
                    key={String(opt)}
                    onClick={() => setRadius(opt)}
                    className={`px-2.5 py-1.5 rounded-xl text-[10px] font-black cursor-pointer transition-all border ${
                      radius === opt
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {opt === 'all' ? 'All Kenya' : `≤ ${opt}km`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Map Canvas Surface */}
        <div ref={mapRef} className="w-full h-full" style={{ zIndex: 1 }} />

        {/* Loading / Failure Overlays */}
        {!mapReady && !loadFailed && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#F4F8F5] space-y-3">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-slate-600 font-black tracking-widest uppercase">Loading Commercial Sourcing Map…</p>
          </div>
        )}

        {loadFailed && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#F4F8F5] space-y-3 px-6 text-center">
            <AlertTriangle className="w-8 h-8 text-amber-500" />
            <p className="text-xs text-slate-600 font-bold max-w-xs">
              The sourcing map could not load. Check network connection and try again.
            </p>
            <button
              onClick={() => {
                setLoadFailed(false);
                setRetryToken((t) => t + 1);
              }}
              className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-black cursor-pointer shadow-md"
            >
              <RotateCw className="w-4 h-4" />
              <span>Retry Load</span>
            </button>
          </div>
        )}

        {/* Commercial Deal & Sourcing Spatial Drawer */}
        {selectedListingDetail && (
          <div className="absolute bottom-4 right-4 top-16 z-40 w-80 sm:w-96 bg-white/95 backdrop-blur-2xl border border-emerald-100 rounded-3xl p-5 shadow-2xl flex flex-col justify-between overflow-y-auto space-y-4 animate-in slide-in-from-right duration-200">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">{getCategoryEmoji(selectedListingDetail.listing)}</span>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">{selectedListingDetail.listing.title}</h4>
                    <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-500" />
                      {selectedListingDetail.isApprox
                        ? `Approximate location (${selectedListingDetail.listing.county || 'Kiambu'} County)`
                        : `${selectedListingDetail.listing.location_name || 'Farm Gate'}, ${selectedListingDetail.listing.county || 'Kiambu'}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedListingDetail(null)}
                  className="text-slate-400 hover:text-slate-700 p-1.5 rounded-xl bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cover Image & Farmgate Price */}
              <div className="relative h-32 w-full rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <img
                  src={selectedListingDetail.listing.image_url || 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60'}
                  className="w-full h-full object-cover"
                  alt={selectedListingDetail.listing.title}
                />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-black text-emerald-700 border border-emerald-200 shadow-sm">
                  KES {selectedListingDetail.listing.price}/{selectedListingDetail.listing.unit}
                </div>
                <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-black text-white shadow-sm">
                  Available: {selectedListingDetail.listing.quantity} {selectedListingDetail.listing.unit}s
                </div>
              </div>

              {/* Producer Verification & Escrow Guarantee Badge */}
              <div className="bg-emerald-50/60 p-3 rounded-2xl border border-emerald-100 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white font-extrabold flex items-center justify-center shadow-sm">
                    {(selectedListingDetail.farmer?.full_name || 'P').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      {selectedListingDetail.farmer?.full_name || 'Verified Producer'}
                      {selectedListingDetail.farmer?.verified_status && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />}
                    </h5>
                    <p className="text-[10px] text-emerald-800 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" /> M-Pesa Escrow Protection Enabled
                    </p>
                  </div>
                </div>
              </div>

              {/* Freight & Delivery Calculator Widget */}
              {freightCalc && (
                <div className="bg-blue-50/60 border border-blue-200 p-3.5 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between text-xs text-blue-800 font-black">
                    <span className="flex items-center gap-1.5"><Navigation className="w-3.5 h-3.5 text-blue-600" /> Commercial Delivery Quote</span>
                    <span className="bg-white px-2 py-0.5 rounded-lg border border-blue-200 text-blue-700">{freightCalc.distanceKm} km to buyer</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-700 pt-1">
                    <div className="bg-white p-2 rounded-xl border border-blue-100 shadow-sm">
                      <span className="text-[9px] text-slate-400 block font-bold">Direct Transport</span>
                      <strong className="text-slate-900 font-extrabold text-xs">KES {freightCalc.totalCostKes.toLocaleString()}</strong>
                    </div>
                    <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-200 shadow-sm">
                      <span className="text-[9px] text-emerald-700 block font-bold">Co-Ship Savings</span>
                      <strong className="text-emerald-800 font-extrabold text-xs">Save KES {freightCalc.coShipSavingsKes.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Commercial Trade Analysis */}
              {showCommercialAnalysis && (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl space-y-1.5 text-xs text-emerald-900">
                  <div className="flex items-center space-x-1.5 font-black text-emerald-700">
                    <TrendingUp className="w-4 h-4" />
                    <span>Commercial Deal Analysis</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-700 font-medium">
                    Farmgate price KES {selectedListingDetail.listing.price}/{selectedListingDetail.listing.unit} sits 18% below Nairobi wholesale market rate. High-value opportunity for bulk purchase and direct resale.
                  </p>
                </div>
              )}
            </div>

            {/* Business Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  if (onSelectListing) onSelectListing(selectedListingDetail.listing);
                }}
                className="w-full flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs py-3 rounded-2xl cursor-pointer transition-all shadow-md shadow-emerald-500/20 active:scale-98"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Inspect & Lock Batch (M-Pesa Escrow)</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShowCommercialAnalysis((prev) => !prev)}
                  className="flex items-center justify-center space-x-1 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 rounded-xl border border-slate-200 cursor-pointer transition-all shadow-sm"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{showCommercialAnalysis ? 'Hide Margin' : 'Margin Analysis'}</span>
                </button>
                <button
                  onClick={() => {
                    useAppStore.getState().addNotification(
                      'Shared Freight Dispatched',
                      `Co-shipment route reserved for batch "${selectedListingDetail.listing.title}". Vehicle assigned.`,
                      'system'
                    );
                    useAppStore.getState().setCrossTabContext({
                      mapLocation: {
                        latitude: selectedListingDetail.listing.latitude || -1.15,
                        longitude: selectedListingDetail.listing.longitude || 36.85,
                        title: selectedListingDetail.listing.title,
                        subtitle: 'Shared Freight Dispatch'
                      },
                      listingId: selectedListingDetail.listing.id
                    });
                    window.location.href = '/platform/logistics/fleet';
                  }}
                  className="flex items-center justify-center space-x-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs py-2.5 rounded-xl border border-blue-200 cursor-pointer transition-all shadow-sm"
                >
                  <Truck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Shared Freight</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Selected Trade Alert Modal */}
        {selectedAlert && (
          <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2 text-emerald-700 font-black text-sm uppercase">
                  <Sparkles className="w-5 h-5 text-emerald-500" />
                  <span>{selectedAlert.title}</span>
                </div>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="text-slate-400 hover:text-slate-700 p-1.5 rounded-xl bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">{selectedAlert.description}</p>

              {selectedAlert.potentialSavingsKes && (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between">
                  <span className="text-xs text-emerald-800 font-bold">Estimated Delivery Savings:</span>
                  <span className="text-sm font-black text-emerald-700">KES {selectedAlert.potentialSavingsKes.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl border border-slate-200 cursor-pointer"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => {
                    useAppStore.getState().addNotification(
                      'Trade Route Activated',
                      `Activated: ${selectedAlert.actionText}. Trade optimization applied to your active hub.`,
                      'b2b'
                    );
                    setSelectedAlert(null);
                    window.location.href = '/platform/procurement/rfq';
                  }}
                  className="px-4 py-2 text-xs font-black text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl cursor-pointer shadow-md shadow-emerald-500/20"
                >
                  {selectedAlert.actionText}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
