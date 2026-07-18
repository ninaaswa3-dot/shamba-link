import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { KENYA_COUNTIES } from '../utils/counties';

interface ThreeDMapProps {
  onSelectFarmer: (name: string) => void;
  onSelectListing?: (listing: any) => void;
  searchQuery?: string;
  selectedCounty?: string;
  selectedCategory?: string;
  selectedFarmerFilter?: string;
  activeMarketTab?: string;
}

export default function ThreeDMap({
  onSelectFarmer,
  onSelectListing,
  searchQuery = '',
  selectedCounty = 'All',
  selectedCategory = 'All',
  selectedFarmerFilter = '',
  activeMarketTab = 'all'
}: ThreeDMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [selectedFarmerName, setSelectedFarmerName] = useState<string | null>(null);

  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);

  // Group listings with their matching farmers
  const filteredListings = useMemo(() => {
    const activeListings = listings.filter((l) => l.status === 'active' || l.status === 'pending_payment');
    
    return activeListings.filter((list) => {
      const farmer = profiles.find((p) => p.id === list.farmer_id);
      
      const matchesSearch = 
        list.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (list.description || '').toLowerCase().includes(searchQuery.toLowerCase());
      
      // Match county
      const listCounty = list.county || farmer?.county || 'Kiambu';
      const matchesCounty = selectedCounty === 'All' || (listCounty.toLowerCase() === selectedCounty.toLowerCase());
      
      // Match category tag
      const cleanTags = list.tags || [];
      const kindVal = cleanTags.find((t: string) => ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)) || 'other';
      const matchesCategory = selectedCategory === 'All' || kindVal === selectedCategory;

      const matchesFarmer = !selectedFarmerFilter || (farmer?.full_name === selectedFarmerFilter);
      
      const matchesTab = activeMarketTab === 'all' || 
                         (activeMarketTab === 'standard' && list.listing_type === 'standard') ||
                         (activeMarketTab === 'projects' && list.listing_type === 'project');

      return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab;
    });
  }, [listings, profiles, searchQuery, selectedCounty, selectedCategory, selectedFarmerFilter, activeMarketTab]);

  const handleSelectFarm = (name: string) => {
    setSelectedFarmerName(name);
    onSelectFarmer(name);
  };

  // Helper to pick category emoji
  const getCategoryEmoji = (list: any) => {
    const titleLower = list.title.toLowerCase();
    const cleanTags = list.tags || [];
    const kindVal = cleanTags.find((t: string) => ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)) || 'other';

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

  // Instantiate Leaflet Map
  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapRef.current && !leafletMapRef.current) {
        const L = (window as any).L;
        if (L) {
          const map = L.map(mapRef.current, {
            center: [-0.9, 36.8], // Centered around central Kenya (Kiambu/Nairobi)
            zoom: 8,
            zoomControl: false,
            attributionControl: false
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 20
          }).addTo(map);

          // Hook inspect button clicks inside Leaflet popups
          map.on('popupopen', (e: any) => {
            const popupContainer = e.popup.getElement();
            const inspectBtn = popupContainer.querySelector('.inspect-popup-btn');
            if (inspectBtn) {
              const listingId = inspectBtn.getAttribute('data-listing-id');
              inspectBtn.addEventListener('click', () => {
                const targetListing = listings.find((l) => l.id === listingId);
                if (targetListing && onSelectListing) {
                  onSelectListing(targetListing);
                }
              });
            }
          });

          leafletMapRef.current = map;
        }
      }
    }, 100);

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
      clearTimeout(timer);
    };
  }, [listings, onSelectListing]);

  // Update Markers when filtered listings change
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    const L = (window as any).L;
    if (!L) return;

    // Clear old markers
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];

    if (filteredListings.length === 0) return;

    const bounds: any[] = [];

    filteredListings.forEach((list) => {
      const farmer = profiles.find((p) => p.id === list.farmer_id) || profiles[0];
      const isVerified = farmer?.verified_status || false;
      const isProject = list.listing_type === 'project';
      const categoryEmoji = getCategoryEmoji(list);

      // Determine coordinates
      let lat = list.latitude;
      let lng = list.longitude;

      if (lat === undefined || lng === undefined) {
        // Fallback to county coordinates with a deterministic offset
        const cName = list.county || farmer?.county || 'Kiambu';
        const countyData = KENYA_COUNTIES.find(c => c.name.toLowerCase() === cName.toLowerCase()) || KENYA_COUNTIES[21]; // default Kiambu
        
        let hash = 0;
        for (let i = 0; i < list.id.length; i++) {
          hash = list.id.charCodeAt(i) + ((hash << 5) - hash);
        }
        const latOffset = ((hash % 100) / 100 - 0.5) * 0.08;
        const lngOffset = (((hash >> 8) % 100) / 100 - 0.5) * 0.08;
        lat = countyData.lat + latOffset;
        lng = countyData.lng + lngOffset;
      }

      bounds.push([lat, lng]);

      // Custom marker design
      const ringBorderColor = isVerified ? 'border-emerald-450' : 'border-amber-400';
      const beaconColor = isVerified ? 'bg-emerald-500/20 border-emerald-400' : 'bg-amber-500/20 border-amber-400';

      const customIcon = L.divIcon({
        className: 'custom-map-listing-pin',
        html: `<div class="relative w-10 h-10 flex items-center justify-center bg-gray-955/90 border-2 ${ringBorderColor} rounded-2xl shadow-xl transition-all duration-300 hover:scale-115">
                 <span class="text-base select-none">${categoryEmoji}</span>
                 <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                   <span class="animate-ping absolute inline-flex h-full w-full rounded-full ${beaconColor} opacity-75"></span>
                   <span class="relative inline-flex rounded-full h-3 w-3 ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'} border border-slate-950"></span>
                 </span>
               </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

      // Determine photo cover URL
      let coverUrl = list.image_url || 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60';
      if (list.image_url && list.image_url.startsWith('[') && list.image_url.endsWith(']')) {
        try {
          const parsed = JSON.parse(list.image_url);
          coverUrl = parsed[0];
        } catch (e) {}
      }

      const farmerName = farmer?.full_name === 'Mama Beatrice Beatrice' ? 'Mama Beatrice' : farmer?.full_name || 'Farmer';

      // Popup Content
      marker.bindPopup(`
        <div class="p-3 text-white font-sans text-xs bg-slate-955 border border-white/5 rounded-2xl space-y-2.5 w-60 select-none">
          <div class="relative h-24 w-full rounded-xl overflow-hidden border border-white/5 bg-gray-900">
            <img src="${coverUrl}" class="w-full h-full object-cover" />
            <span class="absolute top-2 left-2 text-[8px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider text-slate-950 ${isProject ? 'bg-gradient-to-r from-emerald-400 to-green-500 font-extrabold' : 'bg-white'}">
              ${isProject ? 'Pre-Order' : 'Storefront'}
            </span>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-xs text-white truncate max-w-[130px]">${list.title}</span>
              <span class="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black uppercase">
                KES ${list.price}/${list.unit}
              </span>
            </div>
            <p class="text-neutral-450 text-[10px] flex items-center font-bold">
              <span class="w-1.5 h-1.5 mr-1.5 ${isVerified ? 'bg-emerald-400' : 'bg-amber-400'} rounded-full animate-pulse"></span> ${list.location_name || farmer.county} (${farmer.county} County)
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
      `, { className: 'custom-leaflet-popup' });

      markersRef.current.push(marker);
    });

    // Auto-fit bounds if we have pins, but limit max zoom to avoid excessive zooming
    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }, [filteredListings, profiles]);

  return (
    <div className="w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden relative border border-white/5 shadow-2xl bg-gray-950 z-20">
      
      {/* Sleek Floating Glass Header overlay */}
      <div className="absolute top-4 left-4 z-40 bg-[#030712]/80 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl max-w-[220px] pointer-events-none select-none shadow-xl">
        <h3 className="text-xs font-black text-white tracking-widest uppercase">Produce Discovery Map</h3>
        <p className="text-[9px] text-neutral-455 mt-0.5 leading-normal font-semibold">Explore verified stock listings by county or category</p>
      </div>
  
      {/* Floating Active badge overlay */}
      <div className="absolute top-4 right-4 z-40 bg-[#030712]/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center space-x-1.5 pointer-events-none shadow-xl">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-pulse" />
        <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Live Listings</span>
      </div>

      <div ref={mapRef} className="w-full h-full" style={{ zIndex: 1 }} />

      {selectedFarmerName && (
        <div className="absolute bottom-4 left-4 right-4 z-40 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-3 flex items-center justify-between animate-in fade-in duration-200 shadow-xl">
          <span className="text-[10px] text-emerald-405 font-bold">
            Selected Farm: <strong className="font-extrabold">{selectedFarmerName}</strong>
          </span>
          <button
            onClick={() => { setSelectedFarmerName(null); onSelectFarmer(''); }}
            className="text-[9px] bg-[#030712] text-neutral-305 hover:text-white border border-white/10 px-2.5 py-1.5 rounded-lg cursor-pointer font-bold transition-all active:scale-95"
          >
            Clear Filter
          </button>
        </div>
      )}
    </div>
  );
}
