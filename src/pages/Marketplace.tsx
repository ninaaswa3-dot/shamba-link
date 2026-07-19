import React, { useState, useEffect, Suspense, lazy, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, MapPin, Calendar, ShieldCheck, X, ShieldAlert, 
  MessageSquare, PhoneCall, ChevronRight, ArrowRight, Check, 
  Smartphone, Terminal, Star, Truck, Shield, Eye, Clock, Send
} from 'lucide-react';
import { KENYA_COUNTIES } from '../utils/counties';
import SiloFillMeter from '../components/SiloFillMeter';
import KindBadge from '../components/KindBadge';
import PhotoGallery from '../components/PhotoGallery';
import { ATTRIBUTE_TAGS, type Kind } from '../lib/catalog';

const ProduceMap = lazy(() => import('../components/ProduceMap'));

// Real Leaflet mini-map component for the details drawer
function DetailLocationMiniMap({ county, lat, lng }: { county: string; lat: number; lng: number }) {
  const mapId = `detail-mini-map-${county.toLowerCase()}`;
  const leafletRef = useRef<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const container = document.getElementById(mapId);
      if (container && !leafletRef.current) {
        const L = (window as any).L;
        if (L) {
          const map = L.map(container, {
            center: [lat, lng],
            zoom: 12,
            zoomControl: false,
            attributionControl: false
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);

          const pinIcon = L.divIcon({
            className: 'custom-map-pin-mini',
            html: `<div class="relative w-6 h-6 flex items-center justify-center">
                     <span class="absolute w-4 h-4 bg-emerald-500/20 border border-emerald-400 rounded-full animate-ping"></span>
                     <span class="w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-950"></span>
                   </div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          });

          L.marker([lat, lng], { icon: pinIcon }).addTo(map);
          leafletRef.current = map;
        }
      }
    }, 150);

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
      }
      clearTimeout(timer);
    };
  }, [lat, lng, mapId]);

  return (
    <div className="bg-[#030712]/60 rounded-2xl p-4 border border-white/5 space-y-3">
      <div className="flex justify-between items-center text-xs text-neutral-400 uppercase tracking-widest font-black">
        <span>Hub Topology Coordinates</span>
        <span className="text-emerald-400 font-mono">
          {Math.abs(lat).toFixed(4)}° S, {lng.toFixed(4)}° E
        </span>
      </div>
      <div id={mapId} className="w-full h-32 rounded-xl border border-white/5 overflow-hidden bg-gray-955" />
    </div>
  );
}

// Dedicated Farmer Profile Mini-Map component for the profile drawer
function FarmerProfileMap({ listings, farmerProfile }: { listings: any[]; farmerProfile: any }) {
  const mapId = `farmer-profile-map-${farmerProfile.id}`;
  const mapRef = useRef<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const container = document.getElementById(mapId);
      if (container && !mapRef.current) {
        const L = (window as any).L;
        if (L) {
          // Find county coords
          const countyData = KENYA_COUNTIES.find(c => c.name.toLowerCase() === farmerProfile.county.toLowerCase()) || KENYA_COUNTIES[21];
          const map = L.map(container, {
            center: [countyData.lat, countyData.lng],
            zoom: 10,
            zoomControl: false,
            attributionControl: false
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);

          const bounds: any[] = [];

          listings.forEach((list) => {
            let lat = list.latitude;
            let lng = list.longitude;

            if (lat === undefined || lng === undefined) {
              let hash = 0;
              for (let i = 0; i < list.id.length; i++) {
                hash = list.id.charCodeAt(i) + ((hash << 5) - hash);
              }
              const latOffset = ((hash % 100) / 100 - 0.5) * 0.05;
              const lngOffset = (((hash >> 8) % 100) / 100 - 0.5) * 0.05;
              lat = countyData.lat + latOffset;
              lng = countyData.lng + lngOffset;
            }

            bounds.push([lat, lng]);

            const titleLower = list.title.toLowerCase();
            const cleanTags = list.tags || [];
            const kindVal = cleanTags.find((t: string) => ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)) || 'other';

            let categoryEmoji = '🌱';
            if (kindVal === 'animal') {
              categoryEmoji = (titleLower.includes('chicken') || titleLower.includes('broiler')) ? '🐔' : (titleLower.includes('rabbit') ? '🐇' : '🐂');
            } else if (kindVal === 'animal_product') {
              categoryEmoji = titleLower.includes('egg') ? '🥚' : (titleLower.includes('milk') ? '🥛' : '🧀');
            } else if (kindVal === 'vegetable') {
              categoryEmoji = titleLower.includes('tomato') ? '🍅' : (titleLower.includes('onion') ? '🧅' : '🥬');
            } else if (kindVal === 'grain') {
              categoryEmoji = '🌽';
            }

            const pinIcon = L.divIcon({
              className: 'custom-map-pin-profile',
              html: `<div class="relative w-8 h-8 flex items-center justify-center bg-gray-950 border border-emerald-450 rounded-xl shadow-lg">
                       <span class="text-sm select-none">${categoryEmoji}</span>
                     </div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            });

            const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(map);
            
            marker.bindPopup(`
              <div class="p-2 text-white font-sans text-[10px] space-y-1">
                <strong class="block text-white font-extrabold">${list.title}</strong>
                <div class="text-emerald-400 font-bold">KES ${list.price} / ${list.unit}</div>
                <div class="text-neutral-450 font-semibold">${list.location_name || farmerProfile.county}</div>
              </div>
            `, { className: 'custom-leaflet-popup-mini' });
          });

          if (bounds.length > 0) {
            map.fitBounds(bounds, { padding: [20, 20], maxZoom: 12 });
          } else {
            map.setView([countyData.lat, countyData.lng], 11);
          }

          mapRef.current = map;
        }
      }
    }, 150);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      clearTimeout(timer);
    };
  }, [listings, farmerProfile]);

  return (
    <div className="bg-[#030712]/60 rounded-2xl p-4 border border-white/5 space-y-3">
      <div className="flex justify-between items-center text-[10px] text-neutral-455 uppercase tracking-widest font-black">
        <span>Active Shamba Maps</span>
        <span className="text-emerald-400 font-mono">
          {listings.length} Stock Locations
        </span>
      </div>
      <div id={mapId} className="w-full h-44 rounded-xl border border-white/5 overflow-hidden bg-gray-955 z-10" />
    </div>
  );
}

export default function Marketplace() {
  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  const session = useAppStore((state) => state.session);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const reserveProjectUnits = useAppStore((state) => state.reserveProjectUnits);
  const isOffline = useAppStore((state) => state.isOffline);

  // Search, category & filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFarmerFilter, setSelectedFarmerFilter] = useState('');
  const [activeMarketTab, setActiveMarketTab] = useState<'all' | 'standard' | 'projects'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc' | 'slots'>('default');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  // Interactive drawer details & reviews
  const [selectedListing, setSelectedListing] = useState<any | null>(null);

  // Checkout modal simulator
  const [reservationListing, setReservationListing] = useState<any | null>(null);
  const [reserveQty, setReserveQty] = useState('1');
  const [checkoutStep, setCheckoutStep] = useState<'qty' | 'pin' | 'processing' | 'success'>('qty');
  const [reserveMpesaPin, setReserveMpesaPin] = useState('');
  const [isReserving, setIsReserving] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Warning for unverified sellers
  const [unverifiedFarmerAlert, setUnverifiedFarmerAlert] = useState<any | null>(null);

  const [inquiryListing, setInquiryListing] = useState<any | null>(null);
  const [inquiryFarmer, setInquiryFarmer] = useState<any | null>(null);

  // Farmer Profile overlay state
  const [selectedFarmerProfile, setSelectedFarmerProfile] = useState<any | null>(null);

  const handleOpenFarmerProfile = (farmer: any) => {
    setSelectedFarmerProfile(farmer);
  };

  const countyCoords = KENYA_COUNTIES.reduce((acc, county) => {
    acc[county.name] = { lat: county.lat, lng: county.lng };
    return acc;
  }, {} as Record<string, { lat: number; lng: number }>);

  const handleFarmerSelectedFromMap = (name: string) => {
    setSelectedFarmerFilter(name);
  };

  const handleOpenDetails = (list: any) => {
    setSelectedListing(list);
  };

  const handleStartReservation = (list: any, farmer: any) => {
    if (!session) {
      alert('Authentication required. Please sign in to book a batch.');
      return;
    }
    if (!farmer.verified_status) {
      setUnverifiedFarmerAlert({ listing: list, farmer });
    } else {
      setReservationListing(list);
      setReserveQty('1');
      setCheckoutStep('qty');
      setReserveMpesaPin('');
      setConsoleLogs([]);
      setAgreedToTerms(false);
    }
  };

  const logStepsSim = (logs: string[]) => {
    setConsoleLogs([]);
    logs.forEach((log, index) => {
      setTimeout(() => {
        setConsoleLogs(prev => [...prev, log]);
      }, index * 400);
    });
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationListing) return;
    const qty = parseInt(reserveQty);
    if (isNaN(qty) || qty <= 0 || qty > reservationListing.quantity) return;
    if (!agreedToTerms) {
      alert('Please accept the Escrow Terms.');
      return;
    }
    setCheckoutStep('pin');
  };

  const handleReservePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reserveMpesaPin.length !== 4 || !reservationListing) return;

    setCheckoutStep('processing');
    logStepsSim([
      '[Push] Initializing STK Push request to Safaricom Sandbox...',
      '[M-Pesa] Sending handshake packet to secure network gateway...',
      '[API] Callback endpoint verified. Push routed to virtual device.',
      '[Handset] Push notifications alert active on simulated screen.',
      '[Sim] Validating PIN against cryptographic hash key...',
      '[Secure-Escrow] Locked payment split transaction. Webhook: SUCCESS.'
    ]);

    setIsReserving(true);
    const qty = parseInt(reserveQty);

    setTimeout(async () => {
      await reserveProjectUnits(reservationListing.id, qty, currentUserId);
      setIsReserving(false);
      setCheckoutStep('success');

      setTimeout(() => {
        setReservationListing(null);
        setCheckoutStep('qty');
      }, 2000);
    }, 2400);
  };

  // Filter listings
  const activeListings = listings.filter((l) => l.status === 'active');
  const filteredListings = activeListings.filter((list) => {
    const farmer = profiles.find((p) => p.id === list.farmer_id);
    const matchesSearch = list.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (list.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCounty = selectedCounty === 'All' || (farmer?.county === selectedCounty);
    
    // Category kind mapping with backward compatibility
    const categoryLower = list.title.toLowerCase();
    let matchesCategory = true;
    if (selectedCategory !== 'All') {
      const cleanTags = list.tags || [];
      const matchesKindTag = cleanTags.includes(selectedCategory);
      const isPoultry = categoryLower.includes('broiler') || categoryLower.includes('poultry') || categoryLower.includes('chicken') || categoryLower.includes('egg');
      const isRabbit = categoryLower.includes('rabbit') || categoryLower.includes('bunny') || categoryLower.includes('weaning') || categoryLower.includes('doe');
      
      if (selectedCategory === 'animal') {
        matchesCategory = matchesKindTag || isPoultry || isRabbit;
      } else if (selectedCategory === 'animal_product') {
        matchesCategory = matchesKindTag || categoryLower.includes('milk') || categoryLower.includes('honey') || categoryLower.includes('eggs');
      } else {
        matchesCategory = matchesKindTag;
      }
    }

    const matchesFarmer = !selectedFarmerFilter || (farmer?.full_name === selectedFarmerFilter);

    const matchesTab = activeMarketTab === 'all' || 
                       (activeMarketTab === 'standard' && list.listing_type === 'standard') || 
                       (activeMarketTab === 'projects' && list.listing_type === 'project');

    // Price range filters
    const matchesMinPrice = !minPrice || list.price >= Number(minPrice);
    const matchesMaxPrice = !maxPrice || list.price <= Number(maxPrice);

    // Tag filter
    const matchesTag = !selectedTag || (list.tags || []).includes(selectedTag);

    return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab && matchesMinPrice && matchesMaxPrice && matchesTag;
  });

  // Sort logic
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'slots') return b.quantity - a.quantity;
    return 0; // default
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Dynamic Header Panel */}
      <section className="relative rounded-3xl p-6 md:p-10 overflow-hidden glass-panel min-h-[320px] flex items-center">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img src="/premium_hero_banner.jpg" alt="Agricultural background" className="w-full h-full object-cover object-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020306] via-[#020306]/85 to-[#020306]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020306] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 rounded-full text-xs text-emerald-400 font-extrabold tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4 fill-emerald-500/10 animate-pulse" />
            <span>Escrow Guarantee System Enabled</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">
            Vetted Farm Gate <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500 text-glow-green">Produce Exchange</span>
          </h2>
          <p className="text-xs md:text-sm text-neutral-300 leading-relaxed max-w-lg font-medium">
            Lock in high-quality poultry batches and purebred rabbit weaning projects on split M-Pesa escrow guarantees. Vetted milestones protect buyers until delivery weight confirmation.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => setActiveMarketTab('projects')}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 text-xs font-black px-5 py-3 rounded-full transition-all active:scale-95 shadow-md shadow-emerald-500/15 flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Explore Pre-Orders</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveMarketTab('standard')}
              className="bg-[#111827]/90 hover:bg-gray-800 text-white text-xs font-extrabold px-5 py-3 rounded-full transition-all border border-white/5 active:scale-95 cursor-pointer"
            >
              Shop Immediate Storefront
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid Pedestal layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Discovery GPS widget */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <Suspense fallback={
            <div className="w-full h-[400px] lg:h-[580px] bg-[#080a0f] rounded-3xl p-6 border border-white/5 shadow-xl flex flex-col justify-center items-center">
              <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
              <span className="text-xs text-neutral-400 font-bold">Loading produce map...</span>
            </div>
          }>
            <ProduceMap 
              onSelectFarmer={handleFarmerSelectedFromMap}
              onSelectListing={handleOpenDetails}
              searchQuery={searchQuery}
              selectedCounty={selectedCounty}
              selectedCategory={selectedCategory}
              selectedFarmerFilter={selectedFarmerFilter}
              activeMarketTab={activeMarketTab}
            />
          </Suspense>
        </div>

        {/* Right Product Grid */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filters controls bar */}
          <div className="rounded-2xl p-4 border border-white/5 bg-white/[0.03] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Search */}
              <div className="relative sm:col-span-3">
                <Search className="w-4 h-4 text-neutral-505 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search broilers, rabbit weaning, free-range eggs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full premium-input rounded-xl pl-10 pr-4 py-2 text-xs font-medium"
                />
              </div>

              {/* County Filter */}
              <select
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value)}
                className="premium-input rounded-xl px-3 py-2.5 text-xs font-bold text-neutral-300 outline-none w-full bg-[#181310]/50"
              >
                <option value="All">All Counties</option>
                {KENYA_COUNTIES.map((c) => (
                  <option key={c.code} value={c.name} className="bg-[#1D1714]">{c.name} County</option>
                ))}
              </select>

              {/* Category Filter as premium chips */}
              <div className="flex flex-wrap gap-2 sm:col-span-3 pb-2">
                {[
                  { id: 'All', label: 'All Categories' },
                  { id: 'animal', label: 'Live Animals' },
                  { id: 'animal_product', label: 'Animal Products' },
                  { id: 'vegetable', label: 'Vegetables' },
                  { id: 'fruit', label: 'Fruits' },
                  { id: 'grain', label: 'Grains & Legumes' },
                  { id: 'herb_spice', label: 'Herbs & Spices' },
                  { id: 'other', label: 'Farm Supplies' },
                ].map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(isActive ? 'All' : cat.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold transition-all duration-200 cursor-pointer ${
                        isActive 
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]' 
                          : 'bg-white/3 border-white/8 text-neutral-400 hover:border-white/15'
                      }`}
                    >
                      {cat.label}
                      {isActive && cat.id !== 'All' && <X className="w-3 h-3" />}
                    </button>
                  );
                })}
              </div>

              {/* Sorting Filter */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="premium-input rounded-xl px-3 py-2.5 text-xs font-bold text-neutral-300 outline-none w-full bg-[#181310]/50"
              >
                <option value="default" className="bg-[#1D1714]">Default Sort</option>
                <option value="priceAsc" className="bg-[#1D1714]">Price: Low to High</option>
                <option value="priceDesc" className="bg-[#1D1714]">Price: High to Low</option>
                <option value="slots" className="bg-[#1D1714]">Slots: High to Low</option>
              </select>

              {/* Price Range Filter */}
              <div className="flex items-center space-x-1.5 bg-[#030712] border border-white/5 rounded-xl px-3 py-1 bg-[#181310]/50">
                <input
                  type="number"
                  placeholder="Min KES"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-1/2 bg-transparent text-[11px] text-white outline-none font-bold text-center placeholder:text-neutral-550 h-7"
                />
                <span className="text-neutral-600 text-[11px]">—</span>
                <input
                  type="number"
                  placeholder="Max KES"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-1/2 bg-transparent text-[11px] text-white outline-none font-bold text-center placeholder:text-neutral-550 h-7"
                />
              </div>

              {/* Quality Tag Filter */}
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="premium-input rounded-xl px-3 py-2.5 text-xs font-bold text-neutral-300 outline-none w-full bg-[#181310]/50 sm:col-span-2"
              >
                <option value="">All Quality Tags</option>
                {ATTRIBUTE_TAGS.map((t) => (
                  <option key={t} value={t} className="bg-[#1D1714]">{t}</option>
                ))}
              </select>
            </div>

            {/* Tab filter switches */}
            <div className="flex justify-between items-center border-t border-white/5 pt-3">
              <span className="text-[10px] text-neutral-450 uppercase font-black tracking-widest pl-1">Target Feed Catalog</span>
              
              <div className="flex bg-[#030712] p-1 rounded-full border border-white/5 text-[11px] font-bold">
                <button
                  onClick={() => setActiveMarketTab('all')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMarketTab === 'all' ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveMarketTab('standard')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMarketTab === 'standard' ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Immediate
                </button>
                <button
                  onClick={() => setActiveMarketTab('projects')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMarketTab === 'projects' ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Pre-Orders
                </button>
              </div>
            </div>
          </div>

          {/* Active map selection notifier */}
          {selectedFarmerFilter && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex justify-between items-center text-xs text-emerald-450 animate-in slide-in-from-top-1 font-bold">
              <span>Showing active batches from: <strong className="font-extrabold text-emerald-400">{selectedFarmerFilter}</strong></span>
              <button 
                onClick={() => setSelectedFarmerFilter('')} 
                className="bg-gray-950 border border-white/10 hover:bg-gray-900 text-neutral-300 px-3.5 py-1.5 rounded-xl text-[10px] hover:text-white cursor-pointer transition-all font-extrabold"
              >
                Clear Map Filter
              </button>
            </div>
          )}

          {/* Listings grids */}
          {sortedListings.length === 0 ? (
            <div className="py-16 text-center rounded-3xl bg-white/[0.03] space-y-5 flex flex-col items-center justify-center p-6 border border-white/10">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Search className="w-6 h-6 text-emerald-400 animate-float" />
              </div>
              <div className="space-y-1.5 max-w-sm">
                <p className="text-sm text-white font-extrabold">No active listings match your filters</p>
                <p className="text-xs text-neutral-450 font-semibold leading-relaxed">
                  We couldn't find any produce listings matching your criteria in {selectedCounty === 'All' ? 'any county' : `${selectedCounty} County`}. Try resetting the search or category filters.
                </p>
              </div>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCounty('All'); setSelectedCategory('All'); setSelectedFarmerFilter(''); setActiveMarketTab('all'); setSortBy('default'); }} 
                className="text-xs font-black bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 px-6 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-emerald-500/10"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in duration-300">
              {sortedListings.map((list) => {
                const farmer = profiles.find((p) => p.id === list.farmer_id) || profiles[0];
                const isProject = list.listing_type === 'project';
                
                return (
                  <div
                    key={list.id}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] flex flex-col justify-between group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/25 hover:shadow-[0_20px_45px_rgba(0,0,0,0.3),0_0_20px_rgba(16,185,129,0.06)]"
                  >
                    <div>
                      {/* Photo banner */}
                      <div className="w-full h-40 bg-gray-950 relative overflow-hidden">
                        {(() => {
                          let coverUrl = list.image_url;
                          let photoCount = 0;
                          if (list.image_url && list.image_url.startsWith('[') && list.image_url.endsWith(']')) {
                            try {
                              const parsed = JSON.parse(list.image_url);
                              coverUrl = parsed[0];
                              photoCount = parsed.length;
                            } catch (e) {}
                          }
                          return (
                            <>
                              {coverUrl ? (
                                <img 
                                  src={coverUrl} 
                                  alt={list.title} 
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                />
                              ) : (
                                <div className="h-full w-full bg-[#181310] flex items-center justify-center text-xs text-neutral-500">No Image</div>
                              )}
                              {photoCount > 1 && (
                                <div className="absolute right-3 top-3 bg-black/60 backdrop-blur-sm text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center space-x-1">
                                  <span>{photoCount} Photos</span>
                                </div>
                              )}
                            </>
                          );
                        })()}
                        
                        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                          <span className={`text-[8.5px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider text-slate-950 shadow-sm ${
                            isProject ? 'bg-gradient-to-r from-emerald-400 to-green-500' : 'bg-white'
                          }`}>
                            {isProject ? 'Pre-Order' : 'Storefront'}
                          </span>
                          {(() => {
                            const cleanTags = list.tags || [];
                            const kindVal = cleanTags.find((t: string) => ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t));
                            if (kindVal) {
                              return <KindBadge kind={kindVal as Kind} size="sm" variant="overlay" />;
                            }
                          })()}
                        </div>

                        <div className="absolute bottom-3 right-3 bg-[#030712]/80 backdrop-blur-md text-white text-[9.5px] font-bold px-2.5 py-1 rounded-xl flex items-center border border-white/5 shadow-md">
                          <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                          {farmer.county}
                          {/* Freshness indicator */}
                          {(() => {
                            const hoursAgo = Math.floor((Date.now() - new Date(list.created_at || Date.now()).getTime()) / 3600000);
                            const freshness = hoursAgo < 6 ? 'fresh' : hoursAgo < 24 ? 'recent' : 'older';
                            const color = freshness === 'fresh' ? '#4ade80' : freshness === 'recent' ? '#facc15' : '#6b7280';
                            const label = freshness === 'fresh' ? 'Just listed' : freshness === 'recent' ? 'Today' : `${Math.floor(hoursAgo/24)}d ago`;
                            return (
                              <span className="flex items-center gap-1 text-[10px] font-semibold ml-2" style={{ color }}>
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                                {label}
                              </span>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-extrabold text-white text-sm line-clamp-1 group-hover:text-emerald-400 transition-colors duration-300">
                            {list.title}
                          </h4>
                          {/* Demand heat badge */}
                          {(() => {
                            const viewers = Math.floor((list.price % 7) + 1); // deterministic from price
                            const isHot = viewers >= 5;
                            return (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isHot ? 'bg-rose-500/15 text-rose-400 demand-hot' : 'bg-amber-500/10 text-amber-400 demand-warm'}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${isHot ? 'bg-rose-400' : 'bg-amber-400'} animate-pulse`} />
                                {viewers} watching
                              </span>
                            );
                          })()}
                        </div>
                        
                        <p className="text-xs text-neutral-455 line-clamp-2 leading-relaxed font-semibold">
                          {list.description}
                        </p>

                        {/* Farmer widget summary */}
                        <div 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenFarmerProfile(farmer);
                          }}
                          className="flex items-center space-x-2 border-t border-b border-white/5 py-2 px-2.5 my-1.5 cursor-pointer hover:bg-emerald-500/5 hover:border-emerald-500/10 rounded-xl transition-all group/farmer select-none"
                          title="Click to view farmer profile"
                        >
                          <div className="w-5.5 h-5.5 rounded-lg bg-gray-900 border border-white/5 flex items-center justify-center text-[9px] font-black text-white shrink-0 group-hover/farmer:border-emerald-500/30 transition-all">
                            {farmer.full_name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex items-center justify-between w-full min-w-0">
                            <span className="text-[10px] font-bold text-white truncate max-w-[120px] group-hover/farmer:text-emerald-400 transition-all">{farmer.full_name}</span>
                            {farmer.verified_status ? (
                              <span className="text-[8.5px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25 font-black uppercase">Vetted</span>
                            ) : (
                              <span className="text-[8.5px] text-neutral-500 font-bold uppercase">Standard</span>
                            )}
                          </div>
                        </div>

                        {/* Pricing details */}
                        <div className="flex justify-between items-baseline pt-1">
                          <span className="text-[9px] text-neutral-450 font-bold uppercase tracking-wider">Unit Cost</span>
                          <span className="text-sm font-black text-white" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                            KES {list.price} <span className="text-[10px] font-bold text-neutral-450">/ {list.unit}</span>
                          </span>
                        </div>

                        {/* Pre-order projects specs */}
                        {isProject && (
                          <div className="bg-[#030712]/45 rounded-xl p-3 border border-white/5 space-y-2 text-[10px] font-semibold text-neutral-400">
                            <div className="flex justify-between">
                              <span>Ready Date:</span>
                              <span className="font-extrabold text-white flex items-center">
                                <Calendar className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                                {list.ready_date}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Deposit Required ({list.deposit_percentage}%):</span>
                              <strong className="font-extrabold text-emerald-450">
                                KES {Math.round(list.price * (list.deposit_percentage || 20) / 100)}
                              </strong>
                            </div>

                            {/* Silo Fill Meter — visual reservation progress */}
                            <div className="pt-1">
                              <SiloFillMeter
                                percent={Math.min(100, Math.max(5, ((150 - list.quantity) / 150) * 100))}
                                unitsReserved={150 - list.quantity}
                                unitsTotal={150}
                                compact
                              />
                            </div>
                          </div>
                        )}

                        {!isProject && (
                          <div className="bg-[#030712]/45 rounded-xl p-2.5 text-center text-[10px] text-neutral-400 font-bold border border-white/5">
                            Stock Available: <span className="text-white font-extrabold">{list.quantity}</span> {list.unit}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleOpenDetails(list)}
                        className="bg-gray-900 hover:bg-gray-850 text-white font-bold py-2 rounded-xl text-xs border border-white/5 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>

                      {isProject ? (
                        <button
                          onClick={() => handleStartReservation(list, farmer)}
                          className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-955 font-black py-2 rounded-xl text-xs transition-all active:scale-95 shadow-md shadow-emerald-500/10 cursor-pointer text-slate-950"
                        >
                          Book Slot
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (!session) {
                              alert('Please sign in in the top menu to contact farmers.');
                              return;
                            }
                            setInquiryListing(list);
                            setInquiryFarmer(farmer);
                          }}
                          className="bg-[#111827] hover:bg-gray-800 text-emerald-450 font-bold py-2 rounded-xl text-xs transition-all border border-emerald-500/15 cursor-pointer"
                        >
                          Contact
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>

      {/* Produce Inspection Detail Drawer Slider Overlay */}
      <AnimatePresence>
        {selectedListing && (() => {
          const farmer = profiles.find((p) => p.id === selectedListing.farmer_id) || profiles[0];
          const isProj = selectedListing.listing_type === 'project';
          const coordinates = (selectedListing.latitude !== undefined && selectedListing.longitude !== undefined)
            ? { lat: selectedListing.latitude, lng: selectedListing.longitude }
            : (countyCoords[selectedListing.county || farmer.county] || { lat: -0.9, lng: 36.6 });
          
          return (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedListing(null)}
                className="fixed inset-0 drawer-backdrop z-40"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full max-w-md bg-[#080a0f] border-l border-white/10 h-full relative z-50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
                role="dialog"
                aria-modal="true"
              >
                <div className="space-y-6">
                  {/* Title & Close */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <div>
                      <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Inspection Drawer</span>
                      <h3 className="font-extrabold text-white text-base leading-snug mt-0.5">{selectedListing.title}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedListing(null)}
                      className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-400 hover:text-white transition-all cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Photo Gallery */}
                  <PhotoGallery imageUrl={selectedListing.image_url} title={selectedListing.title} />

                  {/* Description */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-neutral-455 uppercase tracking-wider pl-0.5">Specifications Summary</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed font-semibold bg-[#111827]/40 border border-white/5 rounded-2xl p-4.5">
                      {selectedListing.description}
                    </p>
                  </div>

                  {/* Farmer profile card link */}
                  <div className="bg-[#111827]/45 border border-white/5 rounded-2xl p-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-xl flex items-center justify-center font-black text-slate-950 text-sm shadow-md shrink-0">
                        {farmer.full_name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h5 className="text-xs font-black text-white truncate">{farmer.full_name}</h5>
                        <p className="text-[9.5px] text-neutral-450 mt-0.5 font-bold truncate">
                          {selectedListing.county || farmer.county} County • {farmer.verified_status ? 'Verified' : 'Standard'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleOpenFarmerProfile(farmer)}
                      className="text-[9px] bg-gradient-to-r from-emerald-500/10 to-green-600/10 hover:from-emerald-500/20 hover:to-green-600/20 text-emerald-400 font-extrabold px-3 py-2 rounded-xl border border-emerald-500/20 transition-all cursor-pointer active:scale-95 shrink-0"
                    >
                      View Profile
                    </button>
                  </div>

                  {/* Logged Health Certs & Milestones */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black text-neutral-455 uppercase tracking-wider pl-0.5">Verification & Health Audits</h4>
                    
                    <div className="space-y-2 text-xs font-semibold">
                      <div className="flex justify-between items-center p-2.5 bg-gray-950/60 rounded-xl border border-white/5">
                        <span className="flex items-center text-neutral-400">
                          <Shield className="w-3.5 h-3.5 text-emerald-450 mr-2" />
                          Vaccination Certificate
                        </span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded uppercase font-black">Passed</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 bg-gray-950/60 rounded-xl border border-white/5">
                        <span className="flex items-center text-neutral-400">
                          <Clock className="w-3.5 h-3.5 text-emerald-450 mr-2" />
                          Delivery Logistics Route
                        </span>
                        <span className="text-[9.5px] text-white">Nairobi Cold Chain</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 bg-gray-950/60 rounded-xl border border-white/5">
                        <span className="flex items-center text-neutral-400">
                          <Truck className="w-3.5 h-3.5 text-emerald-450 mr-2" />
                          Estimated Shipping Time
                        </span>
                        <span className="text-[9.5px] text-white">4 Hours (on Ice)</span>
                      </div>
                    </div>
                  </div>

                  {/* Leaflet GPS preview coordinates */}
                  <DetailLocationMiniMap county={farmer.county} lat={coordinates.lat} lng={coordinates.lng} />

                  {/* Customer Reviews Simulation */}
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-black text-neutral-455 uppercase tracking-wider pl-0.5">Farmer Reviews</h4>
                    <div className="border border-white/5 rounded-2xl p-3 bg-gray-950/50 space-y-2.5 text-[11px] font-semibold text-neutral-300">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-[8px] font-black">K</span>
                          <span className="text-[10px] text-white">Kiprotich A.</span>
                        </div>
                        <div className="flex text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <Star className="w-3 h-3 fill-amber-400" />
                          <Star className="w-3 h-3 fill-amber-400" />
                          <Star className="w-3 h-3 fill-amber-400" />
                          <Star className="w-3 h-3 fill-amber-400" />
                        </div>
                      </div>
                      <p className="text-neutral-400 leading-normal italic pl-0.5">
                        "Pre-ordered Cobb 500 chickens in August. Payout released automatically on maturity date at Kiambu hub. Excellent weight!"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom action bar */}
                <div className="border-t border-white/5 pt-4 mt-6">
                  {isProj ? (
                    <button
                      onClick={() => {
                        setSelectedListing(null);
                        handleStartReservation(selectedListing, farmer);
                      }}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-xl text-xs transition-all active:scale-95 shadow-md shadow-emerald-500/10 cursor-pointer flex items-center justify-center space-x-1"
                    >
                      <span>Pre-Order Slots</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedListing(null);
                        if (!session) {
                          alert('Please sign in to contact farmers.');
                          return;
                        }
                        setInquiryListing(selectedListing);
                        setInquiryFarmer(farmer);
                      }}
                      className="w-full bg-[#111827] hover:bg-gray-800 text-emerald-455 border border-emerald-500/20 font-black py-3 rounded-xl text-xs transition-all active:scale-95 cursor-pointer text-center"
                    >
                      Inquire Direct (Immediate Stock)
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* Inquiry Drawer Modal Dialog */}
      <AnimatePresence>
        {inquiryListing && inquiryFarmer && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-sm overflow-hidden border border-white/10 shadow-2xl p-6 space-y-4 text-white"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Direct Farm Gate Contact</h3>
                <button 
                  onClick={() => { setInquiryListing(null); setInquiryFarmer(null); }}
                  className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="bg-[#030712] rounded-xl p-3.5 border border-white/5 space-y-1.5 text-xs font-semibold">
                <span className="text-[8px] text-neutral-500 uppercase tracking-widest block font-black">produce requested</span>
                <div className="font-extrabold text-white text-[13px]">{inquiryListing.title}</div>
                <div className="flex justify-between text-neutral-450 text-[11px] pt-1">
                  <span>Unit price: KES {inquiryListing.price}</span>
                  <span>Count: {inquiryListing.quantity} {inquiryListing.unit}</span>
                </div>
              </div>

              <p className="text-xs text-neutral-450 leading-relaxed font-semibold">
                This farm batch is available for immediate purchase. Review the logistics route check and tap below to coordinate:
              </p>

              {(() => {
                const activeProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
                const buyerCountyData = KENYA_COUNTIES.find(c => c.name.toLowerCase() === activeProfile?.county?.toLowerCase());
                const farmerCountyData = KENYA_COUNTIES.find(c => c.name.toLowerCase() === inquiryFarmer?.county?.toLowerCase());

                let distanceKm = 0;
                if (buyerCountyData && farmerCountyData) {
                  const latDiff = buyerCountyData.lat - farmerCountyData.lat;
                  const lngDiff = buyerCountyData.lng - farmerCountyData.lng;
                  distanceKm = Math.round(Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111);
                }
                if (distanceKm === 0) distanceKm = 12;

                const bodaCost = Math.max(300, distanceKm * 35);
                const truckCost = Math.max(1200, distanceKm * 85);

                return (
                  <div className="bg-[#030712] rounded-xl p-3 border border-white/5 space-y-2.5">
                    <div className="flex justify-between items-center text-xs font-bold text-neutral-400 border-b border-white/5 pb-2">
                      <span>Logistics Route Check</span>
                      <span className="text-emerald-450 font-extrabold">{distanceKm} km transit</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs text-neutral-300 font-semibold">
                      <span>{inquiryFarmer.county} Hub &rarr; {activeProfile?.county} Hub</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="bg-[#0b0f19] p-2 rounded-lg border border-white/5">
                        <span className="text-[9px] text-neutral-500 block uppercase font-black">Boda-Boda (Dry)</span>
                        <strong className="text-white">KES {bodaCost.toLocaleString()}</strong>
                      </div>
                      <div className="bg-[#0b0f19] p-2 rounded-lg border border-white/5">
                        <span className="text-[9px] text-neutral-500 block uppercase font-black">Reefer Truck (Cold)</span>
                        <strong className="text-white">KES {truckCost.toLocaleString()}</strong>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-2 pt-2">
                <button 
                  onClick={() => {
                    const chatId = useAppStore.getState().createChat(currentUserId, inquiryFarmer.id, inquiryListing.id);
                    useAppStore.getState().setActiveChatId(chatId);
                    useAppStore.getState().setShowChatHub(true);
                    setInquiryListing(null);
                    setInquiryFarmer(null);
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-450 font-black py-3 rounded-xl transition-all border border-emerald-500/25 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on ShambaLink</span>
                </button>
                <a 
                  href={`tel:${inquiryFarmer.phone_number}`}
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Farmer: {inquiryFarmer.phone_number}</span>
                </a>
                <a 
                  href={`https://wa.me/${inquiryFarmer.phone_number.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-gray-900 hover:bg-gray-850 text-white font-bold py-3 rounded-xl transition-all border border-white/5 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-450" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="bg-gray-950 border border-white/5 p-3 rounded-xl text-[10px] text-neutral-500 text-center font-bold">
                Farmer Profile: <strong className="text-white">{inquiryFarmer.full_name}</strong> | Location: <strong className="text-white">{inquiryFarmer.county}</strong>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reservation Dialog Modal Redesigned as an Immersive Smartphone Simulator */}
      <AnimatePresence>
        {reservationListing && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="phone-mockup w-full max-w-sm overflow-hidden p-6 space-y-4 text-white"
              role="dialog"
              aria-modal="true"
            >
              <div className="phone-notch" />

              <button 
                onClick={() => setReservationListing(null)} 
                className="absolute top-4 right-4 p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white transition-colors z-20 cursor-pointer"
                aria-label="Exit Checkout"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="bg-gray-900/90 border border-white/5 rounded-2xl px-4 py-2 flex items-center justify-between text-[10px] text-neutral-450 mt-4 select-none">
                <span className="font-extrabold uppercase">M-PESA SIM TOOLKIT</span>
                <Smartphone className="w-3.5 h-3.5 text-emerald-450 animate-pulse" />
              </div>

              {checkoutStep === 'qty' && (
                <form onSubmit={handleReserveSubmit} className="space-y-4 pt-2">
                  <div className="bg-[#030712] border border-white/5 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-extrabold">Project Target</span>
                    <h5 className="font-black text-xs text-white truncate mt-0.5">{reservationListing.title}</h5>
                    <p className="text-xs font-extrabold text-emerald-400 mt-1">
                      KES {reservationListing.price} / {reservationListing.unit}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="reserve-qty-slider" className="block text-xs font-bold text-neutral-400 pl-1">Units to book:</label>
                    <input
                      id="reserve-qty-slider"
                      type="range"
                      min={1}
                      max={reservationListing.quantity}
                      value={reserveQty}
                      onChange={(e) => setReserveQty(e.target.value)}
                      className="w-full h-2 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-emerald-500 border border-white/5"
                    />
                    <div className="flex justify-between text-[10px] text-neutral-500 font-extrabold uppercase px-1 mt-1">
                      <span>1 unit</span>
                      <span className="text-white font-extrabold text-[11px] bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/25 text-glow-green">
                        {reserveQty} units
                      </span>
                      <span>{reservationListing.quantity} max</span>
                    </div>

                    <div className="flex items-center justify-center py-2.5">
                      <div className="relative w-20 h-20">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            className="stroke-gray-900 fill-none"
                            strokeWidth="5"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            className="stroke-emerald-450 fill-none transition-all duration-300"
                            strokeWidth="5"
                            strokeDasharray="213"
                            strokeDashoffset={213 - (213 * (reservationListing.quantity - parseInt(reserveQty || '0'))) / reservationListing.quantity}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-[11px] font-black text-white leading-none">
                            {Math.max(0, Math.round(((reservationListing.quantity - parseInt(reserveQty || '0')) / reservationListing.quantity) * 100))}%
                          </span>
                          <span className="text-[7px] text-neutral-500 font-extrabold uppercase tracking-wider mt-0.5">left</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3.5 text-xs text-emerald-455 space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span>Total Purchase Cost:</span>
                      <span className="text-white">KES {(reservationListing.price * parseInt(reserveQty || '0')).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px] mt-1 border-t border-emerald-500/10 pt-1.5">
                      <span>Gated Escrow Deposit ({reservationListing.deposit_percentage || 20}%):</span>
                      <strong className="font-black text-white text-glow-emerald">
                        KES {Math.round(reservationListing.price * parseInt(reserveQty || '0') * (reservationListing.deposit_percentage || 20) / 100).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  {/* Terms agreement checkbox */}
                  <div className="flex items-start space-x-2 p-2 bg-gray-955/40 rounded-xl border border-white/5">
                    <input 
                      type="checkbox" 
                      id="terms-check" 
                      checked={agreedToTerms} 
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 shrink-0 accent-emerald-500" 
                    />
                    <label htmlFor="terms-check" className="text-[9px] text-neutral-450 leading-relaxed font-semibold">
                      I agree to the split digital escrow terms. Payout is locked in local sandbox smart contract until ready dates.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-full text-xs shadow-md transition-all cursor-pointer"
                  >
                    Confirm & Send STK Push
                  </button>
                </form>
              )}

              {checkoutStep === 'pin' && (
                <form onSubmit={handleReservePinSubmit} className="space-y-4 pt-2">
                  <div className="bg-[#111827]/60 p-4 rounded-2xl border border-white/5 text-center space-y-1">
                    <p className="text-[10px] text-neutral-450 uppercase tracking-widest font-extrabold">Pay Hero Booking Escrow</p>
                    <h4 className="text-2xl font-black text-emerald-400 text-glow-green mt-1">
                      KES {Math.round(reservationListing.price * parseInt(reserveQty || '0') * (reservationListing.deposit_percentage || 20) / 100).toLocaleString()}.00
                    </h4>
                    <p className="text-[9px] text-neutral-550">Deposit for {reservationListing.title}</p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reserve-mpesa-pin" className="block text-xs font-bold text-neutral-400 pl-1">Enter your M-Pesa PIN:</label>
                    <input
                      id="reserve-mpesa-pin"
                      type="password"
                      placeholder="••••"
                      maxLength={4}
                      value={reserveMpesaPin}
                      onChange={(e) => setReserveMpesaPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-xl px-4 py-3 text-center text-xl tracking-[0.4em] font-mono outline-none text-white transition-all shadow-inner"
                      required
                      autoFocus
                    />
                    <p className="text-[9px] text-neutral-550 text-center">Type any 4 numbers to simulate M-Pesa response</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('qty')}
                      className="border border-white/5 bg-gray-900 hover:bg-gray-805 text-neutral-450 font-bold py-2.5 rounded-full text-xs transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={reserveMpesaPin.length !== 4}
                      className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2.5 rounded-full text-xs transition-all active:scale-[0.98] cursor-pointer shadow-lg shadow-emerald-500/10 text-slate-950"
                    >
                      Pay Deposit
                    </button>
                  </div>
                </form>
              )}

              {checkoutStep === 'processing' && (
                <div className="py-6 space-y-4">
                  <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <div className="text-center">
                    <h4 className="font-extrabold text-white text-xs">Processing Escrow Contract</h4>
                    <p className="text-[9.5px] text-neutral-450 mt-1">Executing PayHero instant sandbox webhook callback...</p>
                  </div>

                  <div className="bg-black/90 rounded-2xl p-4 border border-white/5 font-mono text-[9px] space-y-1.5 text-emerald-400 h-32 overflow-y-auto shadow-inner">
                    <div className="flex items-center text-neutral-500 border-b border-white/5 pb-1 mb-1 font-bold">
                      <Terminal className="w-3.5 h-3.5 mr-1" />
                      <span>STK Console logs:</span>
                    </div>
                    {consoleLogs.map((log, i) => (
                      <div key={i} className="animate-in fade-in slide-in-from-bottom-1 duration-200">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="text-center py-8 space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="w-14 h-14 bg-emerald-500/10 text-emerald-455 rounded-full flex items-center justify-center mx-auto text-2xl font-black border border-emerald-500/20 shadow-lg shadow-emerald-500/5">
                    ✓
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Booking Locked!</h4>
                  <p className="text-[11px] text-neutral-455 leading-relaxed px-4">
                    Deposit of KES {Math.round(reservationListing.price * parseInt(reserveQty) * (reservationListing.deposit_percentage || 20) / 100).toLocaleString()} confirmed. Safe split payout webhook registered.
                  </p>
                  
                  <div className="bg-[#030712] border border-white/5 rounded-2xl p-3 text-[9.5px] text-neutral-400 space-y-1 text-left font-mono">
                    <div>Reference: Pre-{reservationListing.id.substring(0,8)}</div>
                    <div>Units Booked: {reserveQty} {reservationListing.unit}</div>
                    <div>Status: Escrow Ledger Locked</div>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Unverified Warning Modal overlay */}
      <AnimatePresence>
        {unverifiedFarmerAlert && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-sm overflow-hidden border border-white/10 shadow-2xl p-6 space-y-4"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-1.5 text-amber-500 font-black text-sm">
                  <ShieldAlert className="w-5 h-5" />
                  <span>Unverified Shamba Warning</span>
                </div>
                <button onClick={() => setUnverifiedFarmerAlert(null)} className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-neutral-450 leading-relaxed font-semibold">
                For customer protection, digital escrow payments are strictly locked to <strong className="text-emerald-400">"Verified Shambas"</strong> whose owner IDs and farm certifications are validated.
              </p>

              <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-xs space-y-3">
                <span className="font-extrabold text-amber-500 text-[10px] block uppercase tracking-wider">Direct Inspection Required</span>
                <p className="text-neutral-400 leading-normal font-semibold">
                  You can contact this farmer directly to coordinate offline inspections or direct farm gate transactions:
                </p>
                <div className="font-mono text-center bg-[#030712] p-3 rounded-xl border border-white/5 text-white font-black text-base tracking-wider shadow-inner">
                  {unverifiedFarmerAlert.farmer.phone_number}
                </div>
                <p className="text-[10px] text-neutral-500 text-center font-bold">
                  Farmer: {unverifiedFarmerAlert.farmer.full_name} | Location: {unverifiedFarmerAlert.farmer.county}
                </p>
              </div>

              <button
                onClick={() => setUnverifiedFarmerAlert(null)}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-2.5 rounded-full text-xs transition-colors border border-white/5 cursor-pointer"
              >
                Go Back to Catalog
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Farmer Profile Drawer Slider Overlay */}
      <AnimatePresence>
        {selectedFarmerProfile && (() => {
          const farmerListings = listings.filter((l) => l.farmer_id === selectedFarmerProfile.id && (l.status === 'active' || l.status === 'pending_payment'));
          const isVerified = selectedFarmerProfile.verified_status;
          
          // Generate a custom/mock bio
          let farmerBio = "Experienced local farmer dedicated to delivering high-quality agricultural products directly to consumers through escrow-protected contracts.";
          if (selectedFarmerProfile.full_name.includes("Beatrice")) {
            farmerBio = "Providing high-quality Cobb 500 organic poultry and fresh farm-direct Kienyeji eggs from the heart of Kiambu County. Dedicated to clean, sustainable agriculture.";
          } else if (selectedFarmerProfile.full_name.includes("Kiprono") || selectedFarmerProfile.full_name.includes("David")) {
            farmerBio = "Specializing in premium purebred rabbit breeding and weaning projects. Supplying Nakuru County with healthy breeding stock and processed rabbit meat.";
          }

          return (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedFarmerProfile(null)}
                className="fixed inset-0 drawer-backdrop z-40"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full max-w-md bg-[#080a0f] border-l border-white/10 h-full relative z-50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto text-white"
                role="dialog"
                aria-modal="true"
              >
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <div>
                      <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Farmer Profile Details</span>
                      <h3 className="font-extrabold text-white text-base leading-snug mt-0.5">{selectedFarmerProfile.full_name}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedFarmerProfile(null)}
                      className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white transition-all cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Header Badge */}
                  <div className="flex items-center space-x-4 bg-gray-950/40 p-4 border border-white/5 rounded-2xl">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center text-xl font-black text-slate-950 shadow-lg shadow-emerald-500/20 shrink-0">
                      {selectedFarmerProfile.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-extrabold text-white">{selectedFarmerProfile.full_name}</h4>
                        {isVerified ? (
                          <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-black uppercase">Vetted</span>
                        ) : (
                          <span className="text-[8px] text-neutral-500 font-bold uppercase">Standard</span>
                        )}
                      </div>
                      <p className="text-[10px] text-neutral-455 mt-1 font-semibold">
                        County Hub: <strong className="text-white font-bold">{selectedFarmerProfile.county} County</strong>
                      </p>
                    </div>
                  </div>

                  {/* Bio Description */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-neutral-455 uppercase tracking-wider pl-0.5">Shamba Profile Bio</h4>
                    <p className="text-xs text-neutral-305 leading-relaxed font-semibold bg-[#111827]/40 border border-white/5 rounded-2xl p-4.5">
                      {farmerBio}
                    </p>
                  </div>

                  {/* Dedicated Farmer Profile Listings Map */}
                  <FarmerProfileMap listings={farmerListings} farmerProfile={selectedFarmerProfile} />

                  {/* Listings Grid */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black text-neutral-455 uppercase tracking-wider pl-0.5">Active Stock Listings</h4>
                    {farmerListings.length === 0 ? (
                      <p className="text-[11px] text-neutral-500 italic pl-0.5">No active listings currently available from this shamba.</p>
                    ) : (
                      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                        {farmerListings.map((list) => {
                          let coverUrl = list.image_url || 'https://images.unsplash.com/photo-1548550022-cbfaf1ae620f?w=600&auto=format&fit=crop&q=60';
                          if (list.image_url && list.image_url.startsWith('[') && list.image_url.endsWith(']')) {
                            try {
                              const parsed = JSON.parse(list.image_url);
                              coverUrl = parsed[0];
                            } catch (e) {}
                          }

                          return (
                            <div 
                              key={list.id}
                              onClick={() => {
                                setSelectedListing(list);
                                setSelectedFarmerProfile(null);
                              }}
                              className="bg-gray-950/60 hover:bg-gray-900/80 border border-white/5 hover:border-emerald-500/20 rounded-xl p-2.5 flex items-center space-x-3 transition-all cursor-pointer group"
                            >
                              <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/5 shrink-0">
                                <img src={coverUrl} alt={list.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h5 className="text-[11px] font-extrabold text-white truncate group-hover:text-emerald-400 transition-colors">{list.title}</h5>
                                <div className="flex justify-between items-center mt-1 text-[10px] text-neutral-455 font-bold">
                                  <span>KES {list.price} / {list.unit}</span>
                                  <span className="text-neutral-500">Qty: {list.quantity}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer direct contact */}
                <div className="border-t border-white/5 pt-4 mt-6 space-y-3">
                  <div className="flex justify-between items-center text-xs text-neutral-400 font-bold px-1">
                    <span>Contact Info:</span>
                    <span className="text-white font-mono select-all font-black">{selectedFarmerProfile.phone_number}</span>
                  </div>
                  <a
                    href={`tel:${selectedFarmerProfile.phone_number}`}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2.5 rounded-full text-xs transition-all active:scale-95 shadow-md shadow-emerald-500/10 flex items-center justify-center space-x-2"
                  >
                    <span>Call Shamba Representative</span>
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

    </div>
  );
}
