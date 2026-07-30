import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Map as MapIcon, 
  Grid, 
  Vault, 
  Fingerprint, 
  Scan, 
  Activity, 
  Waypoints, 
  Wheat,
  Scale,
  Sparkles,
  Layers,
  Compass,
  LocateFixed,
  RefreshCw,
  Sliders,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Droplets,
  Feather,
  Table,
  Eye,
  Tag
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import ProduceMap from '../components/ProduceMap';
import FarmerStorefrontModal from '../components/FarmerStorefrontModal';
import { CATEGORY_THEMES } from '../lib/kindMeta';
import CountUp from '../components/reactbits/CountUp';
import HomingBeat from '../components/reactbits/HomingBeat';
import BlurText from '../components/reactbits/BlurText';
import { InspectionDrawer } from '../features/marketplace/components/InspectionDrawer';
import { InquiryModal } from '../features/marketplace/components/InquiryModal';
import { PremiumProductCard } from '../features/marketplace/components/PremiumProductCard';
import { BionicWideCard } from '../features/marketplace/components/BionicWideCard';
import { BionicAdSpotlight } from '../features/marketplace/components/BionicAdSpotlight';
import { FeaturedAdCard } from '../features/marketplace/components/FeaturedAdCard';
import { MarketTickerHeader } from '../features/marketplace/components/MarketTickerHeader';
import { MarketLedgerTableView } from '../features/marketplace/components/MarketLedgerTableView';
import { KENYA_COUNTIES } from '../utils/counties';
import { useGeolocation } from '../utils/useGeolocation';
import { distanceKm } from '../utils/geo';
import type { Listing, Profile } from '../types';

// Liquid Glass Components
import { LiquidGlassCard, LiquidButton } from '../components/kokonutui/liquid-glass-card';
import { FloatingPaths } from '../components/kokonutui/background-paths';
import { LiquidFlipCard } from '../components/ui/liquid-flip-card';
import { CardFlipProduce } from '../components/ui/card-flip-produce';

export default function Marketplace() {
  const navigate = useNavigate();

  // App Store state
  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  const session = useAppStore((state) => state.session);
  const setCheckoutListing = useAppStore((state) => state.setCheckoutListing);
  const activeCrossTabContext = useAppStore((state) => state.activeCrossTabContext);

  // Local Filter & View States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFarmerFilter, setSelectedFarmerFilter] = useState('');
  const [activeMarketTab, setActiveMarketTab] = useState<'all' | 'standard' | 'projects'>('all');
  const [sortBy, setSortBy] = useState<'distance' | 'priceAsc' | 'priceDesc' | 'slots'>('distance');
  const [radiusFilter, setRadiusFilter] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'wide' | 'grid' | 'map' | 'ledger'>('wide');

  // Selected Overlay States
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [inquiryListing, setInquiryListing] = useState<Listing | null>(null);
  const [inquiryFarmer, setInquiryFarmer] = useState<Profile | null>(null);
  const [storefrontFarmer, setStorefrontFarmer] = useState<Profile | null>(null);
  const [hoveredListingId, setHoveredListingId] = useState<string | null>(null);

  const geo = useGeolocation();

  // Auto-focus on cross-tab listing context
  useEffect(() => {
    if (activeCrossTabContext?.listingId) {
      const match = listings.find((l) => l.id === activeCrossTabContext.listingId);
      if (match) {
        setSelectedListing(match);
      }
    }
  }, [activeCrossTabContext, listings]);

  // Filter Computation
  const activeListings = useMemo(() => {
    return listings.filter((l) => l.status === 'active' || l.status === 'pending_payment');
  }, [listings]);

  const standardCount = useMemo(() => activeListings.filter(l => l.listing_type === 'standard').length, [activeListings]);
  const projectCount = useMemo(() => activeListings.filter(l => l.listing_type === 'project').length, [activeListings]);

  const filteredListings = useMemo(() => {
    return activeListings.filter((list) => {
      const farmer = profiles.find((p) => p.id === list.farmer_id);
      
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
        let lat = list.latitude;
        let lng = list.longitude;
        if (lat === undefined || lng === undefined) {
          const countyData = KENYA_COUNTIES.find((c) => c.name.toLowerCase() === listCounty.toLowerCase()) || KENYA_COUNTIES[21];
          lat = countyData.lat;
          lng = countyData.lng;
        }
        matchesRadius = distanceKm(geo.position, { lat, lng }) <= radiusFilter;
      }

      return matchesSearch && matchesCounty && matchesCategory && matchesFarmer && matchesTab && matchesRadius;
    });
  }, [activeListings, profiles, searchQuery, selectedCounty, selectedCategory, selectedFarmerFilter, activeMarketTab, radiusFilter, geo.position]);

  // Sort Computation
  const sortedListings = useMemo(() => {
    return [...filteredListings].sort((a, b) => {
      if (sortBy === 'distance' && geo.position) {
        const distA = a.latitude !== undefined && a.longitude !== undefined 
          ? distanceKm(geo.position, { lat: a.latitude, lng: a.longitude }) 
          : 999;
        const distB = b.latitude !== undefined && b.longitude !== undefined 
          ? distanceKm(geo.position, { lat: b.latitude, lng: b.longitude }) 
          : 999;
        return distA - distB;
      }
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      if (sortBy === 'slots') return b.quantity - a.quantity;
      return 0;
    });
  }, [filteredListings, sortBy, geo.position]);

  // Handlers
  const handleOpenDetails = (listing: Listing) => {
    setSelectedListing(listing);
  };

  const handleStartReservation = (listing: Listing, _farmer?: Profile) => {
    if (!session) {
      alert('Authentication required. Please sign in to book a batch.');
      return;
    }
    setCheckoutListing(listing);
  };

  const handleContact = (listing: Listing, farmer?: Profile) => {
    if (!session) {
      alert('Please sign in to contact farmers.');
      return;
    }
    setSelectedListing(null);
    setInquiryListing(listing);
    setInquiryFarmer(farmer || null);
  };

  const handleOpenFarmerProfile = (farmer: Profile) => {
    setStorefrontFarmer(farmer);
  };

  const categoryPillsList = [
    { id: 'All', key: 'All' },
    { id: 'vegetable', key: 'vegetable' },
    { id: 'fruit', key: 'fruit' },
    { id: 'grain', key: 'grain' },
    { id: 'animal', key: 'animal' },
    { id: 'animal_product', key: 'animal_product' },
    { id: 'herb_spice', key: 'herb_spice' },
  ];

  return (
    <div className="space-y-8 font-sans pb-16 max-w-[1650px] mx-auto text-slate-900 bg-gradient-to-b from-[#F4FAF6] via-[#EBF5EE] to-[#F7FCF8] min-h-screen p-4 sm:p-6 md:p-8 rounded-[3rem] relative overflow-hidden">
      {/* Ambient page-level light meshes */}
      <div className="fixed top-20 left-10 w-[500px] h-[500px] bg-emerald-400/[0.07] blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-40 right-20 w-[400px] h-[400px] bg-teal-300/[0.06] blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-400/[0.04] blur-[180px] rounded-full pointer-events-none -z-10" />
      
      {/* Real-time Commodity Telemetry Ticker Header */}
      <MarketTickerHeader />

      {/* Botanical Forest Hero Canopy */}
      <div className="relative rounded-[2.5rem] p-8 md:p-12 overflow-hidden bg-gradient-to-br from-[#093522] via-[#0d4f35] to-[#06261b] text-white shadow-2xl border border-emerald-500/30 before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/15 before:to-transparent before:pointer-events-none">
        {/* Dynamic Topographic Flow Stream */}
        <div className="absolute inset-0 opacity-35 pointer-events-none overflow-hidden">
          <FloatingPaths position={1} />
        </div>

        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />
        <motion.div 
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }} 
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/20 blur-[120px] rounded-full pointer-events-none -z-10" 
        />
        <motion.div 
          animate={{ y: [0, 10, 0], x: [0, -8, 0] }} 
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/15 blur-[100px] rounded-full pointer-events-none -z-10" 
        />
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } }
          }}
          className="relative z-10 space-y-6 max-w-4xl"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } } }} className="flex flex-wrap items-center gap-3">
            <HomingBeat color="#34d399" glowColor="rgba(52, 211, 153, 0.4)" size={160} speed={2} active={true}>
              <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-400/40 px-4 py-1.5 rounded-full text-xs text-emerald-300 font-mono font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
                <Vault className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>M-PESA Vault &amp; GPS Telemetry Active</span>
              </div>
            </HomingBeat>

            <div className="inline-flex items-center space-x-1.5 bg-amber-500/20 border border-amber-400/40 px-3.5 py-1.5 rounded-full text-xs text-amber-200 font-bold shadow-md">
              <Fingerprint className="w-3.5 h-3.5 text-amber-300" strokeWidth={1.5} />
              <span>Smart Escrow Protection</span>
            </div>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } } }}>
            <BlurText
              text="Direct Farmer Produce Matrix"
              className="text-4xl md:text-6xl font-serif font-black tracking-tight text-white leading-tight block"
              delay={50}
            />
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } } }}>
            <p className="text-sm md:text-base text-emerald-100/90 leading-relaxed font-medium max-w-2xl">
              Acquire fresh harvest batches directly from verified Kenyan smallholders with instant pricing transparency, GPS origin verification, and automated M-PESA escrow vaults.
            </p>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } } }} className="flex flex-wrap items-center gap-3 pt-2">
            {[
              { id: 'all', label: 'All Produce', count: activeListings.length },
              { id: 'standard', label: 'Immediate Harvest', count: standardCount },
              { id: 'projects', label: 'Pre-Order Projects', count: projectCount },
            ].map((tab) => {
              const isActive = activeMarketTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveMarketTab(tab.id as any)}
                  className={`relative px-6 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-colors duration-200 cursor-pointer flex items-center gap-2.5 overflow-hidden ${
                    isActive ? 'text-slate-950 font-black' : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-hero-market-tab"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      className="absolute inset-0 rounded-2xl bg-emerald-400 border border-white shadow-lg shadow-emerald-400/30"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span className={`relative z-10 px-2 py-0.5 rounded-full text-[10px] font-mono ${
                    isActive ? 'bg-slate-950/20 text-slate-950 font-black' : 'bg-black/30 text-emerald-200'
                  }`}>
                    <CountUp to={tab.count} duration={1} />
                  </span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Specular Crystalline Light Glass Filter Toolbar */}
      <LiquidGlassCard glassEffect={true} className="p-6 md:p-8 space-y-6 rounded-[2.5rem] bg-gradient-to-br from-white/[0.92] via-white/[0.88] to-white/[0.85] dark:from-slate-900/90 dark:to-slate-900/85 backdrop-blur-2xl backdrop-saturate-[1.8] border-[1.5px] border-emerald-200/70 shadow-[0_20px_60px_-12px_rgba(16,185,129,0.18),inset_0_1.5px_0_rgba(255,255,255,0.9)]">
        
        {/* Top Row: Search Input + Selectors */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Universal Search Input — frosted glass */}
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-emerald-700 absolute left-4 top-1/2 -translate-y-1/2 z-10" strokeWidth={1.5} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search produce (Maize, Avocados, Kiambu, Eldoret)..."
              className="w-full pl-11 pr-4 py-3.5 bg-white/70 backdrop-blur-md border-[1.5px] border-emerald-200/60 rounded-2xl text-sm font-semibold text-slate-900 placeholder:text-slate-400/80 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:bg-white/90 transition-all duration-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02),0_1px_2px_rgba(16,185,129,0.06)]"
            />
          </div>

          {/* Controls Cluster */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* County Selector */}
            <select
              value={selectedCounty}
              onChange={(e) => setSelectedCounty(e.target.value)}
              className="py-3.5 px-4 rounded-2xl bg-white/70 backdrop-blur-md border-[1.5px] border-emerald-200/60 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-[0_1px_3px_rgba(16,185,129,0.06)] transition-all duration-300 hover:bg-white/90 hover:border-emerald-300"
            >
              <option value="All">All Counties (47)</option>
              {KENYA_COUNTIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} County
                </option>
              ))}
            </select>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-3.5 px-4 rounded-2xl bg-white/70 backdrop-blur-md border-[1.5px] border-emerald-200/60 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-[0_1px_3px_rgba(16,185,129,0.06)] transition-all duration-300 hover:bg-white/90 hover:border-emerald-300"
            >
              <option value="distance">Nearest Hub First</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="slots">Stock Tonnage</option>
            </select>

            {/* Geolocation Button */}
            <button
              onClick={geo.request}
              disabled={geo.status === 'locating'}
              className={`p-3.5 rounded-2xl border-[1.5px] text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center backdrop-blur-md shadow-[0_1px_3px_rgba(16,185,129,0.06)] ${
                geo.position
                  ? 'bg-emerald-100/80 text-emerald-900 border-emerald-300/80 shadow-[0_4px_12px_rgba(16,185,129,0.15)]'
                  : 'bg-white/70 text-slate-700 border-slate-200/60 hover:border-emerald-400 hover:bg-white/90'
              }`}
              title="Use GPS for distance sorting"
            >
              <LocateFixed className={`w-4.5 h-4.5 ${geo.status === 'locating' ? 'animate-spin' : ''}`} strokeWidth={1.5} />
            </button>

            {/* View Mode Switcher */}
            <div className="flex bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border-[1.5px] border-emerald-200/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] relative">
              {[
                { id: 'wide', label: 'Wide View', icon: Layers },
                { id: 'grid', label: 'Grid View', icon: Grid },
                { id: 'map', label: 'Map View', icon: MapIcon },
                { id: 'ledger', label: 'Ledger View', icon: Table },
              ].map((mode) => {
                const Icon = mode.icon;
                const isActive = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as any)}
                    className={`relative p-2.5 rounded-xl text-xs font-bold transition-colors duration-200 cursor-pointer ${
                      isActive ? 'text-emerald-800 font-black' : 'text-slate-500 hover:text-slate-800'
                    }`}
                    title={mode.label}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-view-mode-pill"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                        className="absolute inset-0 rounded-xl bg-white/90 backdrop-blur-md border-[1.5px] border-emerald-200/60 shadow-[0_2px_8px_rgba(16,185,129,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]"
                      />
                    )}
                    <span className="relative z-10">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Row: Category Pills with Animated Lucide Icons */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-emerald-100 pt-5">
          
          <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
            {categoryPillsList.map((cat) => {
              const theme = CATEGORY_THEMES[cat.key] || CATEGORY_THEMES['All'];
              const Icon = theme.icon;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4.5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 flex items-center gap-2.5 ${
                    isActive ? 'text-white font-black' : 'text-slate-800 bg-white/60 backdrop-blur-md border-[1.5px] border-emerald-200/40 hover:border-emerald-400/60 hover:bg-emerald-50/70 shadow-[0_1px_4px_rgba(16,185,129,0.05)] hover:shadow-[0_4px_12px_rgba(16,185,129,0.12)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 border-[1.5px] border-emerald-400/60 shadow-[0_4px_16px_rgba(16,185,129,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className={`w-4.5 h-4.5 ${theme.animation || ''}`} strokeWidth={1.5} />
                    <span>{theme.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Radius Filter Pills */}
          {geo.position && (
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="font-bold text-slate-600">Radius:</span>
              {(['all', 5, 15, 30, 50] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRadiusFilter(r)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all duration-300 cursor-pointer ${
                    radiusFilter === r
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-[1.5px] border-emerald-400/60 shadow-[0_4px_12px_rgba(16,185,129,0.3)]'
                      : 'bg-white/60 backdrop-blur-md text-slate-600 border-[1.5px] border-slate-200/50 hover:text-slate-900 hover:border-emerald-300 hover:bg-white/80'
                  }`}
                >
                  {r === 'all' ? 'All' : `${r}km`}
                </button>
              ))}
            </div>
          )}
        </div>

      </LiquidGlassCard>

      {/* Main Content View (Grid vs Map vs Ledger) */}
      {viewMode === 'ledger' ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600 px-2">
            <span>Market Ledger View • Showing {sortedListings.length} verified produce batches</span>
            {selectedFarmerFilter && (
              <button
                onClick={() => setSelectedFarmerFilter('')}
                className="text-emerald-700 hover:underline cursor-pointer font-bold"
              >
                Clear Farmer Filter
              </button>
            )}
          </div>
          <MarketLedgerTableView
            listings={sortedListings}
            profiles={profiles}
            onOpenDetails={handleOpenDetails}
            onStartReservation={handleStartReservation}
            onContact={handleContact}
            onOpenFarmerProfile={handleOpenFarmerProfile}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Listings Area */}
          <div className={`space-y-6 transition-all ${viewMode === 'map' ? 'hidden md:block lg:col-span-5' : 'lg:col-span-7'}`}>
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600 px-2">
              <span>Showing {sortedListings.length} verified produce batches</span>
              {selectedFarmerFilter && (
                <button
                  onClick={() => setSelectedFarmerFilter('')}
                  className="text-emerald-700 hover:underline cursor-pointer font-bold"
                >
                  Clear Farmer Filter
                </button>
              )}
            </div>

            {sortedListings.length === 0 ? (
              <div className="relative p-12 text-center space-y-4 rounded-3xl bg-gradient-to-br from-white/[0.88] via-white/[0.82] to-white/[0.78] backdrop-blur-xl border-[1.5px] border-emerald-200/50 shadow-[0_8px_32px_rgba(16,185,129,0.08)] overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                <div className="absolute -top-6 left-1/3 w-48 h-24 bg-emerald-400/10 blur-3xl rounded-full pointer-events-none" />
                <Wheat className="w-12 h-12 text-emerald-600 mx-auto drop-shadow-sm" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-slate-900">No produce matches your filters</h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
                  Try widening your search terms, clearing county filters, or increasing the radius.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCounty('All');
                    setSelectedCategory('All');
                    setSelectedFarmerFilter('');
                    setRadiusFilter('all');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-600/90 to-teal-600/90 backdrop-blur-md text-white text-xs sm:text-sm font-bold rounded-2xl border-[1.5px] border-emerald-400/40 shadow-[0_4px_16px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_24px_rgba(16,185,129,0.5)] transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.97]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              viewMode === 'wide' ? (
                <div className="space-y-6">
                  {sortedListings.map((listing, index) => {
                    const farmer = profiles.find((p) => p.id === listing.farmer_id) || {
                      id: listing.farmer_id,
                      full_name: 'Verified Farmer',
                      county: listing.county || 'Kiambu',
                      role: 'farmer' as const,
                      verified_status: true,
                      phone_number: '254700000000',
                      created_at: new Date().toISOString(),
                    };
                    
                    const shouldInsertAd = index > 0 && index % 3 === 0;

                    return (
                      <div key={listing.id} className="contents">
                        {shouldInsertAd && (
                          <BionicAdSpotlight
                            title="Vetted Produce Escrow Protection"
                            subtitle="M-PESA escrow locks funds until delivery inspection confirmation."
                            onCtaClick={() => handleOpenDetails(listing)}
                          />
                        )}
                        <motion.div
                          initial={{ opacity: 0, y: 24 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 25, delay: index * 0.06 }}
                          onMouseEnter={() => setHoveredListingId(listing.id)}
                          onMouseLeave={() => setHoveredListingId(null)}
                        >
                          <BionicWideCard
                            listing={listing}
                            farmer={farmer}
                            onOpenDetails={handleOpenDetails}
                            onStartReservation={handleStartReservation}
                            onContact={handleContact}
                            onOpenFarmerProfile={handleOpenFarmerProfile}
                          />
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className={`grid gap-6 ${viewMode === 'map' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
                  {sortedListings.map((listing, index) => {
                    const farmer = profiles.find((p) => p.id === listing.farmer_id) || {
                      id: listing.farmer_id,
                      full_name: 'Verified Farmer',
                      county: listing.county || 'Kiambu',
                      role: 'farmer' as const,
                      verified_status: true,
                      phone_number: '254700000000',
                      created_at: new Date().toISOString(),
                    };
                    
                    const shouldInsertAd = index > 0 && index % 4 === 0;

                    return (
                      <div key={listing.id} className="contents">
                        {shouldInsertAd && (
                          <FeaturedAdCard
                            title="Vetted Produce Escrow Protection"
                            subtitle="M-PESA escrow locks funds until delivery inspection confirmation."
                            onCtaClick={() => handleOpenDetails(listing)}
                          />
                        )}
                        <motion.div
                          initial={{ opacity: 0, y: 24 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 25, delay: index * 0.06 }}
                          onMouseEnter={() => setHoveredListingId(listing.id)}
                          onMouseLeave={() => setHoveredListingId(null)}
                          className="h-full"
                        >
                          <LiquidFlipCard
                            heightClass="h-[490px] w-full"
                            front={
                              <PremiumProductCard
                                listing={listing}
                                farmer={farmer}
                                onOpenDetails={handleOpenDetails}
                                onStartReservation={handleStartReservation}
                                onContact={handleContact}
                                onOpenFarmerProfile={handleOpenFarmerProfile}
                              />
                            }
                            back={
                              <div className="flex flex-col justify-between h-full p-2 space-y-4">
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3">
                                    <span className="text-xs font-mono font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                                      <Vault className="w-4 h-4 text-amber-400" />
                                      M-PESA Smart Escrow
                                    </span>
                                    <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/40 font-bold">
                                      QR Verified Hash
                                    </span>
                                  </div>

                                  <div className="space-y-2.5 text-xs">
                                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                                      <span className="text-slate-400 font-medium">Producer Origin:</span>
                                      <span className="font-extrabold text-white">{farmer?.full_name || 'Verified Farmer'}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                                      <span className="text-slate-400 font-medium">County Hub:</span>
                                      <span className="font-extrabold text-emerald-300">{farmer?.county || listing.county || 'Kiambu'}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                                      <span className="text-slate-400 font-medium">Stock Tonnage:</span>
                                      <span className="font-mono text-amber-300 font-extrabold">{listing.quantity} {listing.unit}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                                      <span className="text-slate-400 font-medium">Escrow Security:</span>
                                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Vaulted
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-emerald-500/30">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenDetails(listing);
                                    }}
                                    className="py-2.5 px-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Full Audit</span>
                                  </button>

                                  {listing.listing_type === 'project' ? (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleStartReservation(listing, farmer);
                                      }}
                                      className="py-2.5 px-3 rounded-xl text-xs font-black bg-amber-500 text-slate-950 hover:bg-amber-400 border border-amber-400 shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                      <Tag className="w-3.5 h-3.5" />
                                      <span>Book Slot</span>
                                    </button>
                                  ) : (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleContact(listing, farmer);
                                      }}
                                      className="py-2.5 px-3 rounded-xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-400 shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                      <span>Contact</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            }
                          />
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </div>

          {/* Map View Area */}
          <div className={`sticky top-24 transition-all ${viewMode !== 'map' ? 'hidden md:block lg:col-span-5' : 'lg:col-span-7'}`}>
            <ProduceMap
              listings={sortedListings}
              profiles={profiles}
              selectedCounty={selectedCounty}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              selectedFarmerFilter={selectedFarmerFilter}
              activeMarketTab={activeMarketTab}
              radiusFilter={radiusFilter}
              hoveredListingId={hoveredListingId}
              onSelectListing={handleOpenDetails}
              onSelectFarmer={(name) => setSelectedFarmerFilter(name)}
            />
          </div>

        </div>
      )}

      {/* Inspection Drawer Overlay */}
      <AnimatePresence>
        {selectedListing && (
          <InspectionDrawer
            listing={selectedListing}
            farmer={profiles.find((p) => p.id === selectedListing.farmer_id) || { id: selectedListing.farmer_id, full_name: 'Verified Farmer', county: selectedListing.county || 'Kiambu', role: 'farmer', verified_status: true, phone_number: '254700000000', created_at: new Date().toISOString() }}
            onClose={() => setSelectedListing(null)}
            onStartReservation={handleStartReservation}
            onContact={handleContact}
            onOpenFarmerProfile={handleOpenFarmerProfile}
          />
        )}
      </AnimatePresence>

      {/* Inquiry Modal Overlay */}
      <AnimatePresence>
        {inquiryListing && inquiryFarmer && (
          <InquiryModal
            listing={inquiryListing}
            farmer={inquiryFarmer}
            onClose={() => {
              setInquiryListing(null);
              setInquiryFarmer(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Farmer Storefront Spotlight Modal */}
      <AnimatePresence>
        {storefrontFarmer && (
          <FarmerStorefrontModal
            farmer={storefrontFarmer}
            listings={listings}
            isOpen={storefrontFarmer !== null}
            onClose={() => setStorefrontFarmer(null)}
            onSelectListing={handleOpenDetails}
            onContact={(f) => {
              setStorefrontFarmer(null);
              const matchListing = listings.find((l) => l.farmer_id === f.id) || listings[0];
              handleContact(matchListing, f);
            }}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
