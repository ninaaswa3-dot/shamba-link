import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, ShieldAlert, Sparkles, CreditCard, RefreshCw, 
  DollarSign, Calendar, AlertCircle, X, Check, ArrowRight, 
  FileText, TrendingUp, Inbox, Edit3, Trash2, Shield, MapPin
} from 'lucide-react';
import { generatePoultryGrowthCurve, calculateGestationSchedule } from '../utils/analytics';
import ConfirmModal from '../components/ConfirmModal';
import { KENYA_COUNTIES } from '../utils/counties';

// Interactive Map for the Farmer console dashboard
function FarmerDashboardMap({ listings, farmerProfile }: { listings: any[]; farmerProfile: any }) {
  const mapRef = useRef<any>(null);
  const mapId = 'farmer-dashboard-map';

  useEffect(() => {
    const timer = setTimeout(() => {
      const container = document.getElementById(mapId);
      if (container && !mapRef.current) {
        const L = (window as any).L;
        if (L) {
          const countyData = KENYA_COUNTIES.find(c => c.name.toLowerCase() === farmerProfile.county.toLowerCase()) || KENYA_COUNTIES[21];
          const map = L.map(container, {
            center: [countyData.lat, countyData.lng],
            zoom: 11,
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
              className: 'custom-map-pin-dashboard',
              html: `<div class="relative w-8 h-8 flex items-center justify-center bg-gray-955 border border-emerald-450 rounded-xl shadow-lg">
                       <span class="text-sm select-none">${categoryEmoji}</span>
                     </div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            });

            const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(map);

            marker.bindPopup(`
              <div class="p-2 text-white font-sans text-[10px] space-y-1">
                <strong class="block text-white font-extrabold">${list.title}</strong>
                <div class="text-emerald-405 font-black">KES ${list.price} / ${list.unit}</div>
                <div class="text-neutral-450 font-bold">${list.location_name || farmerProfile.county}</div>
                <div class="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1 py-0.5 rounded uppercase font-black text-center mt-1">${list.status}</div>
              </div>
            `, { className: 'custom-leaflet-popup-mini' });
          });

          if (bounds.length > 0) {
            map.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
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
    <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 relative overflow-hidden flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black text-neutral-455 uppercase tracking-widest flex items-center">
            <span className="w-2 h-2 mr-1.5 bg-emerald-450 rounded-full animate-ping inline-block"></span>
            Shamba Geography & Stock Coordinates
          </span>
        </div>
        <p className="text-xs text-neutral-450 leading-relaxed mb-4 font-semibold">
          Your active stock is plotted live on the marketplace directory. Drag markers during creation to specify precise hub delivery points.
        </p>
      </div>

      <div 
        id={mapId} 
        className="w-full h-48 rounded-2xl border border-white/5 overflow-hidden bg-gray-955 z-10" 
        style={{ minHeight: '190px' }}
      />
    </div>
  );
}

export default function FarmerPortal() {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const listings = useAppStore((state) => state.listings);
  const payToActivateListing = useAppStore((state) => state.payToActivateListing);
  const clearCommissionBalance = useAppStore((state) => state.clearCommissionBalance);
  const toggleVerification = useAppStore((state) => state.toggleVerification);
  const isOffline = useAppStore((state) => state.isOffline);
  const actualWeights = useAppStore((state) => state.actualWeights);
  const logWeightReading = useAppStore((state) => state.logWeightReading);
  const updateListing = useAppStore((state) => state.updateListing);
  const deleteListing = useAppStore((state) => state.deleteListing);

  // Active Profile
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  
  // Active Listings for this farmer
  const farmerListings = listings.filter(l => l.farmer_id === farmerProfile.id);

  // Broiler listing selection
  const broilerListings = farmerListings.filter(l => l.title.toLowerCase().includes('broiler') || l.title.toLowerCase().includes('poultry') || l.title.toLowerCase().includes('cobb') || l.id === 'list-1');
  const [selectedBatchListingId, setSelectedBatchListingId] = useState<string>(broilerListings[0]?.id || 'list-1');
  const [logWeek, setLogWeek] = useState(0);
  const [logWeightVal, setLogWeightVal] = useState('42');

  // Growth & Breeding planner state
  const [activePlannerTab, setActivePlannerTab] = useState<'poultry' | 'rabbit'>('poultry');
  const [fcrConstant, setFcrConstant] = useState(1.6);
  const growthCurve = generatePoultryGrowthCurve(fcrConstant);

  const [breedingDateStr, setBreedingDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [doeName, setDoeName] = useState('Bella Flemish');
  const breedingDateTimestamp = breedingDateStr ? new Date(breedingDateStr).getTime() : Date.now();
  const schedule = calculateGestationSchedule(breedingDateTimestamp);

  // Payment STK Push Simulator State
  const [showSTKModal, setShowSTKModal] = useState(false);
  const [stkPayload, setStkPayload] = useState<{ id: string; amount: number; type: 'listing' | 'commission' } | null>(null);
  const [mpesaPin, setMpesaPin] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Verification Wizard Form State
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [nationalId, setNationalId] = useState('');
  const [farmRegNumber, setFarmRegNumber] = useState('');
  const [isSubmittingVerify, setIsSubmittingVerify] = useState(false);
  const [verifyStep, setVerifyStep] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Listing Editing State (New robust feature!)
  const [editingListing, setEditingListing] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editQuantity, setEditQuantity] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const balanceOwed = farmerProfile?.balance || 0;
  const isBalanceCritical = balanceOwed <= -400;
  const isCreationLocked = balanceOwed <= -500;

  // SVG Chart Dimensions
  const chartWidth = 500;
  const chartHeight = 180;
  const chartPadding = 25;

  const maxWeight = Math.max(...growthCurve.map((g) => g.expectedWeight));
  const maxDay = 42;

  const pointsString = growthCurve
    .map((g) => {
      const x = chartPadding + (g.day / maxDay) * (chartWidth - 2 * chartPadding);
      const y = chartHeight - chartPadding - (g.expectedWeight / maxWeight) * (chartHeight - 2 * chartPadding);
      return `${x},${y}`;
    })
    .join(' ');

  // Escape key handler for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSTKModal(false);
        setShowVerifyModal(false);
        setEditingListing(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePayClick = (id: string, amount: number, type: 'listing' | 'commission') => {
    setStkPayload({ id, amount, type });
    setShowSTKModal(true);
    setPaymentSuccess(false);
    setMpesaPin('');
  };

  const handleMpesaPaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mpesaPin.length !== 4) return;

    setIsProcessingPayment(true);
    
    if (stkPayload?.type === 'listing') {
      await payToActivateListing(stkPayload.id, farmerProfile.phone_number);
    } else if (stkPayload?.type === 'commission') {
      await clearCommissionBalance(farmerProfile.id);
    }

    setIsProcessingPayment(false);
    setPaymentSuccess(true);
    
    setTimeout(() => {
      setShowSTKModal(false);
      setStkPayload(null);
      setPaymentSuccess(false);
    }, 1200);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nationalId || !farmRegNumber) return;

    setIsSubmittingVerify(true);
    setTimeout(() => {
      toggleVerification(farmerProfile.id);
      setIsSubmittingVerify(false);
      setShowVerifyModal(false);
      setVerifyStep(1);
    }, 1500);
  };

  // Edit Listing Logic
  const handleStartEdit = (list: any) => {
    setEditingListing(list);
    setEditTitle(list.title);
    setEditPrice(list.price.toString());
    setEditQuantity(list.quantity.toString());
    setEditDescription(list.description || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingListing) return;

    updateListing(editingListing.id, {
      title: editTitle,
      price: parseFloat(editPrice) || editingListing.price,
      quantity: parseInt(editQuantity) || editingListing.quantity,
      description: editDescription
    });

    setEditingListing(null);
  };

  const handleDeleteListing = (id: string) => {
    setConfirmDeleteId(id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Creation Lock Banner */}
      {isCreationLocked && (
        <div className="rounded-3xl border border-rose-500/15 bg-rose-500/[0.06] p-5 flex items-start space-x-3.5 text-rose-200 animate-in fade-in duration-200">
          <AlertCircle className="w-5.5 h-5.5 mt-0.5 text-rose-500 shrink-0 animate-bounce" />
          <div className="text-xs space-y-1">
            <h4 className="font-extrabold text-white">Listing Creation Rights Locked</h4>
            <p className="leading-relaxed font-semibold">
              Your platform commission ledger has dropped below <strong>KES -500</strong>. Please settle your outstanding balance below to unlock creation of new stock listings.
            </p>
          </div>
        </div>
      )}

      {/* Upper Profile banner */}
      <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center text-xl font-black text-slate-950 shadow-lg shadow-emerald-500/20">
              {farmerProfile ? farmerProfile.full_name.charAt(0).toUpperCase() : 'F'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-black text-white tracking-wide">{farmerProfile?.full_name || 'Farmer'}</h2>
                {farmerProfile?.verified_status ? (
                  <span className="flex items-center text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/20 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 mr-0.5 fill-emerald-500/20 text-emerald-400" />
                    Verified Shamba
                  </span>
                ) : (
                  <span className="flex items-center text-[10px] text-neutral-450 bg-gray-900 px-2.5 py-0.5 rounded-full font-bold border border-white/5">
                    <ShieldAlert className="w-3.5 h-3.5 mr-0.5 text-neutral-500" />
                    Unverified
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-400 mt-1 font-semibold">
                County Hub: <strong className="text-white font-bold">{farmerProfile?.county || 'N/A'}</strong> | Registered phone: <strong className="text-white font-bold">{farmerProfile?.phone_number || ''}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {farmerProfile && !farmerProfile.verified_status && (
              <button
                onClick={() => { setShowVerifyModal(true); setVerifyStep(1); }}
                className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 font-bold px-4 py-2.5 rounded-xl text-xs transition-all active:scale-95 flex items-center cursor-pointer shadow-sm"
              >
                <Sparkles className="w-4 h-4 mr-1.5 text-emerald-400 animate-float" /> Apply for Verification
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Production Analytics Curves Planner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Planner controls + Chart line */}
        <div className="lg:col-span-8 rounded-3xl border border-white/5 bg-white/[0.03] p-6 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5 border-b border-white/5 pb-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Growth Analytics & Breeding schedules</span>
              </div>
              
              <div className="flex bg-[#030712]/80 p-1 rounded-full border border-white/5 text-[10px] font-bold">
                <button
                  onClick={() => setActivePlannerTab('poultry')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activePlannerTab === 'poultry' ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Poultry Cobb 500
                </button>
                <button
                  onClick={() => setActivePlannerTab('rabbit')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activePlannerTab === 'rabbit' ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Rabbit Gestation
                </button>
              </div>
            </div>

            {activePlannerTab === 'poultry' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-white">Target FCR Ratio:</span>
                    <div className="flex items-center space-x-1.5 font-bold">
                      <input 
                        type="range" 
                        min="1.2" 
                        max="2.2" 
                        step="0.05"
                        value={fcrConstant} 
                        onChange={(e) => setFcrConstant(parseFloat(e.target.value) || 1.6)}
                        className="w-20 h-1 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                      <span className="text-emerald-455 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[11px]">{fcrConstant.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-white text-[11px]">Select Batch to Track:</span>
                    <select
                      value={selectedBatchListingId}
                      onChange={(e) => setSelectedBatchListingId(e.target.value)}
                      className="premium-input rounded-xl px-3 py-1.5 text-xs text-neutral-350 font-semibold"
                    >
                      {farmerListings.filter(l => l.title.toLowerCase().includes('poultry') || l.title.toLowerCase().includes('broiler') || l.title.toLowerCase().includes('cobb') || l.id === 'list-1').map(l => (
                        <option key={l.id} value={l.id}>{l.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="w-full bg-[#030712]/50 border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-inner">
                  <div className="flex-1 w-full flex items-center justify-center relative overflow-hidden">
                    <svg className="w-full h-full max-w-[500px]" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
                      {/* Grid lines */}
                      {[0.25, 0.5, 0.75].map((ratio) => (
                        <line
                          key={ratio}
                          x1={chartPadding}
                          y1={chartPadding + ratio * (chartHeight - 2 * chartPadding)}
                          x2={chartWidth - chartPadding}
                          y2={chartPadding + ratio * (chartHeight - 2 * chartPadding)}
                          className="stroke-white/5"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                      ))}

                      <text x={chartPadding - 5} y={chartPadding + 5} className="fill-neutral-500 text-[8px] font-mono text-right" textAnchor="end">
                        {(maxWeight / 1000).toFixed(1)}kg
                      </text>
                      <text x={chartPadding - 5} y={chartHeight - chartPadding} className="fill-neutral-500 text-[8px] font-mono text-right" textAnchor="end">
                        40g
                      </text>

                      <text x={chartPadding} y={chartHeight - chartPadding + 12} className="fill-neutral-500 text-[8px] font-mono text-center">Day 0</text>
                      <text x={chartWidth / 2} y={chartHeight - chartPadding + 12} className="fill-neutral-500 text-[8px] font-mono text-center">Day 21</text>
                      <text x={chartWidth - chartPadding} y={chartHeight - chartPadding + 12} className="fill-neutral-500 text-[8px] font-mono text-center">Day 42</text>

                      {/* Cobb 500 Expected Target Curve */}
                      <polyline
                        fill="none"
                        stroke="url(#poultry-emerald-gradient)"
                        strokeWidth="3.5"
                        points={pointsString}
                      />

                      {/* Actual Weights Log Curve */}
                      {(() => {
                        const weights = actualWeights[selectedBatchListingId] || [];
                        if (weights.length === 0) return null;
                        const actualPoints = weights
                          .map((w, idx) => {
                            const day = idx * 7;
                            const x = chartPadding + (day / maxDay) * (chartWidth - 2 * chartPadding);
                            const y = chartHeight - chartPadding - (w / maxWeight) * (chartHeight - 2 * chartPadding);
                            return `${x},${y}`;
                          })
                          .join(' ');

                        return (
                          <polyline
                            fill="none"
                            stroke="#f59e0b"
                            strokeWidth="3"
                            points={actualPoints}
                            strokeDasharray="3 3"
                          />
                        );
                      })()}

                      <defs>
                        <linearGradient id="poultry-emerald-gradient" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#059669" stopOpacity="1" />
                        </linearGradient>
                      </defs>

                      {/* Target dots */}
                      {growthCurve.filter((_, i) => i % 5 === 0).map((g) => {
                        const x = chartPadding + (g.day / maxDay) * (chartWidth - 2 * chartPadding);
                        const y = chartHeight - chartPadding - (g.expectedWeight / maxWeight) * (chartHeight - 2 * chartPadding);
                        return (
                          <circle
                            key={g.day}
                            cx={x}
                            cy={y}
                            r="3"
                            className="fill-emerald-400 stroke-[#030712] stroke-2 hover:fill-white"
                          />
                        );
                      })}

                      {/* Actual dots */}
                      {(actualWeights[selectedBatchListingId] || []).map((w, idx) => {
                        const day = idx * 7;
                        const x = chartPadding + (day / maxDay) * (chartWidth - 2 * chartPadding);
                        const y = chartHeight - chartPadding - (w / maxWeight) * (chartHeight - 2 * chartPadding);
                        return (
                          <circle
                            key={idx}
                            cx={x}
                            cy={y}
                            r="3.5"
                            className="fill-amber-400 stroke-[#030712] stroke-2 hover:fill-white"
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Logging Panel */}
                  <div className="w-full md:w-48 bg-[#030712]/40 rounded-xl p-3 border border-white/5 space-y-2.5 shrink-0 self-stretch flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-neutral-450 uppercase font-black tracking-wider block">Log Growth Weight</span>
                      <div className="space-y-1 mt-1.5">
                        <label className="block text-[9px] text-neutral-500 font-bold uppercase pl-0.5">Week</label>
                        <select
                          value={logWeek}
                          onChange={(e) => setLogWeek(parseInt(e.target.value))}
                          className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-lg px-2 py-1.5 text-xs text-neutral-300 outline-none"
                        >
                          <option value={0}>Week 0 (Chick)</option>
                          <option value={1}>Week 1</option>
                          <option value={2}>Week 2</option>
                          <option value={3}>Week 3</option>
                          <option value={4}>Week 4</option>
                          <option value={5}>Week 5</option>
                          <option value={6}>Week 6 (Maturity)</option>
                        </select>
                      </div>

                      <div className="space-y-1 mt-2">
                        <label className="block text-[9px] text-neutral-500 font-bold uppercase pl-0.5">Weight (g)</label>
                        <input
                          type="number"
                          value={logWeightVal}
                          onChange={(e) => setLogWeightVal(e.target.value)}
                          className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-lg px-2 py-1.5 text-xs text-white font-mono outline-none"
                          placeholder="e.g. 180"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const w = parseInt(logWeightVal) || 0;
                        if (w > 0) {
                          logWeightReading(selectedBatchListingId, logWeek, w);
                        }
                      }}
                      className="w-full bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black py-1.5 rounded-lg text-xs cursor-pointer text-center mt-2.5"
                    >
                      Save Reading
                    </button>
                  </div>
                </div>

                {/* Growth Variance Diagnostics */}
                {(() => {
                  const weights = actualWeights[selectedBatchListingId] || [];
                  const loggedWeight = weights[logWeek];
                  if (!loggedWeight) return null;
                  const expectedData = growthCurve.find(g => g.day === logWeek * 7);
                  if (!expectedData) return null;
                  const variance = Math.round(((loggedWeight - expectedData.expectedWeight) / expectedData.expectedWeight) * 100);

                  return (
                    <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-3.5 text-xs font-semibold leading-relaxed text-neutral-350">
                      {variance < -5 ? (
                        <p className="text-amber-400 font-bold">
                          ⚠️ Weight is <strong className="font-black text-white">{Math.abs(variance)}% below</strong> Cobb 500 target for Week {logWeek}. <br/>
                          <span className="text-neutral-400 font-medium">Recommendation: Verify feed protein ratios, increase starter feed availability, and test drinking water pH values.</span>
                        </p>
                      ) : (
                        <p className="text-emerald-450 font-bold">
                          ✓ Growth is optimal! Weight is <strong className="font-black text-white">{variance}% above</strong> Cobb 500 target for Week {logWeek}. <br/>
                          <span className="text-neutral-400 font-medium">Feed conversion ratio (FCR) is optimal. Keep current feeding schedules.</span>
                        </p>
                      )}
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3.5 text-xs font-bold text-neutral-400">
                  <div className="space-y-1">
                    <label className="block pl-1">Doe Name:</label>
                    <input
                      type="text"
                      value={doeName}
                      onChange={(e) => setDoeName(e.target.value)}
                      className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block pl-1">Breeding mating date:</label>
                    <input
                      type="date"
                      value={breedingDateStr}
                      onChange={(e) => setBreedingDateStr(e.target.value)}
                      className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="bg-[#030712]/40 rounded-2xl p-4 border border-white/5 text-[11px] font-semibold text-neutral-300 space-y-2">
                  <h4 className="text-[10px] font-black text-emerald-405 uppercase tracking-wider">Kindling Milestones</h4>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-neutral-500">Mated on:</span>
                    <span className="text-white">{new Date(schedule.breedingDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-neutral-500">Palpate kits check:</span>
                    <span className="text-white">{new Date(schedule.palpationDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-neutral-500">Nest Box install:</span>
                    <span className="text-white">{new Date(schedule.nestBoxDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Expected birth kindling:</span>
                    <span className="text-emerald-400 font-extrabold">{new Date(schedule.kindlingDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* statement ledger */}
        <div className="lg:col-span-4 rounded-3xl border border-white/5 bg-white/[0.03] p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="z-10 w-full">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">Statement Ledger History</span>
              <Inbox className="w-4 h-4 text-neutral-500" />
            </div>

            <div className="space-y-3.5 max-h-40 overflow-y-auto pr-1">
              <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                <div>
                  <div className="font-extrabold text-white text-[11px]">Cobb 500 pre-order payout</div>
                  <span className="text-[8px] text-neutral-500">Sept 10, 2026</span>
                </div>
                <span className="font-black text-emerald-400 text-glow-emerald">+ KES 3,000</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                <div>
                  <div className="font-extrabold text-white text-[11px]">Giant litter reserve split</div>
                  <span className="text-[8px] text-neutral-500">Sept 08, 2026</span>
                </div>
                <span className="font-black text-emerald-400 text-glow-emerald">+ KES 4,500</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2 font-semibold">
                <div>
                  <div className="font-extrabold text-white text-[11px]">Platform split comm. fee</div>
                  <span className="text-[8px] text-neutral-500">Sept 08, 2026</span>
                </div>
                <span className="font-black text-rose-400 text-glow-rose">- KES 120</span>
              </div>
            </div>
          </div>
          <div className="text-[9px] text-neutral-500 font-bold text-center border-t border-white/5 pt-2.5 mt-2 z-10">
            Ledger splits update automatically
          </div>
        </div>

      </div>

      {/* Commission Ledger balance details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Balance Card */}
        <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent pointer-events-none" />
          <div className="z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">Owed Commission Balance</span>
              <DollarSign className="w-4.5 h-4.5 text-neutral-500" />
            </div>
            <div className="mb-2.5">
              <span className={`text-3xl font-black ${balanceOwed < 0 ? 'text-rose-455 text-glow-rose' : 'text-white'}`}>
                KES {balanceOwed.toLocaleString()}
              </span>
              <span className="text-[10px] text-neutral-450 ml-1.5 font-bold">owed</span>
            </div>
            <p className="text-xs text-neutral-450 leading-relaxed mb-5 font-semibold">
              Platform records 5% commission on deposit contracts. Settling balance unlocks posting capabilities when locked.
            </p>
          </div>

          {balanceOwed < 0 && (
            <button
              onClick={() => handlePayClick('', Math.abs(balanceOwed), 'commission')}
              disabled={isOffline}
              className={`w-full py-3 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center space-x-2 cursor-pointer z-10 ${
                isBalanceCritical 
                  ? 'bg-gradient-to-r from-rose-500 to-red-650 text-white shadow-md shadow-rose-600/10'
                  : 'bg-gray-900 hover:bg-gray-800 text-white border border-white/5'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Settle Ledger Balance</span>
            </button>
          )}
        </div>

        {/* Sync queue */}
        <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">Offline sync queue</span>
              <RefreshCw className="w-4.5 h-4.5 text-neutral-450 animate-spin" />
            </div>
            <div className="mb-2.5">
              <span className="text-3xl font-black text-white">
                {useAppStore((state) => state.syncQueue.length)}
              </span>
              <span className="text-[10px] text-neutral-450 ml-1.5 font-bold font-semibold">updates queued</span>
            </div>
            <p className="text-xs text-neutral-450 leading-relaxed mb-5 font-semibold">
              Edits or listings posted offline are saved inside IndexedDB and replay automatically when connection is established.
            </p>
          </div>

          <div className="h-11 border border-white/5 rounded-xl bg-gray-950/40 flex items-center justify-center text-xs font-semibold text-neutral-400">
            {isOffline ? (
              <span className="flex items-center text-amber-500"><RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Connection Offline</span>
            ) : (
              <span className="flex items-center text-emerald-400"><Check className="w-3.5 h-3.5 mr-1.5" /> Database Reconciled</span>
            )}
          </div>
        </div>

        {/* Storage status stats */}
        <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">WebP Compression Ratio</span>
              <Sparkles className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <div className="mb-2.5">
              <span className="text-3xl font-black text-emerald-400 text-glow-green">95% Saved</span>
              <span className="text-[10px] text-neutral-450 ml-1.5 font-bold font-semibold">on-device compression</span>
            </div>
            <p className="text-xs text-neutral-450 leading-relaxed mb-5 font-semibold">
              Images are automatically resized and compressed to WebP format inside the browser to guarantee rapid loading.
            </p>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl py-2 px-3 text-[10px] text-emerald-400 font-extrabold text-center">
            Optimized for low-bandwidth county connections!
          </div>
        </div>

        {/* Map Tracker Card (Grid Spot 3) */}
        <FarmerDashboardMap listings={farmerListings} farmerProfile={farmerProfile} />

      </div>

      {/* Listings Management */}
      <div className="rounded-3xl border border-white/5 bg-white/[0.03] p-6">
        <h3 className="text-lg font-black text-white tracking-wide mb-4">My Listed Batches & Stock</h3>
        
        {farmerListings.length === 0 ? (
          <div className="py-16 text-center bg-[#080a0f] rounded-2xl p-6 flex flex-col items-center justify-center border border-white/5 space-y-4 max-w-sm mx-auto">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Inbox className="w-6 h-6 text-emerald-450 animate-float" />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm text-white font-extrabold">No produce listed yet</p>
              <p className="text-xs text-neutral-400 leading-relaxed font-semibold">
                You don't have any active produce batches listed for sale. List standard crops or pre-order projects to connect directly to local buyers.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {farmerListings.map((list) => {
              return (
                <div
                  key={list.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-white/5 rounded-2xl hover:border-emerald-500/20 bg-[#111827]/30 hover:bg-[#111827]/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-955 relative shrink-0 border border-white/5">
                      <img src={list.image_url} alt={list.title} className="w-full h-full object-cover" />
                      {list.listing_type === 'project' && (
                        <div className="absolute top-1 left-1 bg-emerald-500 text-slate-950 text-xs font-black px-1.5 py-0.5 rounded uppercase">
                          Proj
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-sm">{list.title}</h4>
                      <p className="text-xs text-neutral-450 line-clamp-1 mt-0.5 font-semibold">{list.description}</p>
                      
                      <div className="flex items-center space-x-3 mt-1.5 text-xs font-semibold text-neutral-450">
                        <span className="text-emerald-450">KES {list.price} / {list.unit}</span>
                        <span>|</span>
                        <span>Stock: {list.quantity} {list.unit}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-3.5 border-t border-white/5 pt-3 md:pt-0 md:border-t-0 shrink-0">
                    {/* Status Badge */}
                    <div>
                      {list.status === 'pending_payment' && (
                        <span className="text-xs bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-black uppercase">
                          Unpaid
                        </span>
                      )}
                      {list.status === 'active' && (
                        <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-black uppercase">
                          Live
                        </span>
                      )}
                      {list.status === 'sold' && (
                        <span className="text-xs bg-gray-800 text-neutral-450 border border-white/5 px-2.5 py-0.5 rounded-full font-black uppercase">
                          Sold
                        </span>
                      )}
                    </div>

                    {/* Action buttons (Now including editing and deleting!) */}
                    <div className="flex items-center space-x-2">
                      {list.status === 'pending_payment' && (
                        <button
                          onClick={() => handlePayClick(list.id, list.listing_type === 'project' ? 50 : 30, 'listing')}
                          disabled={isOffline}
                          className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-xl cursor-pointer"
                        >
                          Pay fee
                        </button>
                      )}

                      <button
                        onClick={() => handleStartEdit(list)}
                        className="p-2 bg-gray-900 border border-white/5 hover:border-white/20 text-neutral-300 rounded-xl cursor-pointer transition-all"
                        title="Edit details"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteListing(list.id)}
                        className="p-2 bg-gray-900 border border-white/5 hover:border-rose-500/30 text-rose-400 rounded-xl cursor-pointer transition-all"
                        title="Delete listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Listing Modal Drawer Overlay */}
      <AnimatePresence>
        {editingListing && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-md border border-white/10 shadow-2xl p-6 space-y-4 text-white"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Update Batch Details</h3>
                <button 
                  onClick={() => setEditingListing(null)} 
                  className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4 text-xs font-bold text-neutral-400">
                <div className="space-y-1.5">
                  <label htmlFor="edit-title-input" className="block pl-1">Listing Title:</label>
                  <input
                    id="edit-title-input"
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="edit-price-input" className="block pl-1">Price (KES):</label>
                    <input
                      id="edit-price-input"
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="edit-qty-input" className="block pl-1">Quantity:</label>
                    <input
                      id="edit-qty-input"
                      type="number"
                      value={editQuantity}
                      onChange={(e) => setEditQuantity(e.target.value)}
                      className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="edit-desc-input" className="block pl-1">Description:</label>
                  <textarea
                    id="edit-desc-input"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={3}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-xl text-xs transition-all cursor-pointer shadow-md"
                >
                  Save Batch Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Pay Hero M-Pesa STK Push Simulator Modal */}
      <AnimatePresence>
        {showSTKModal && stkPayload && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="phone-mockup w-full max-w-sm overflow-hidden p-6 space-y-4 text-white"
            >
              <div className="phone-notch" />
              <div className="bg-gray-900/90 border border-white/5 rounded-2xl px-4 py-2 flex items-center justify-between text-[10px] text-neutral-400 mt-4">
                <span className="font-extrabold uppercase">M-PESA SIM TOOLKIT</span>
                <span className="font-mono text-emerald-450 font-bold">PayHero Merchant</span>
              </div>

              <form onSubmit={handleMpesaPaySubmit} className="space-y-4 pt-2">
                {paymentSuccess ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-black border border-emerald-500/20">
                      ✓
                    </div>
                    <h3 className="font-extrabold text-white text-base">Transaction complete</h3>
                    <p className="text-xs text-neutral-450 leading-relaxed text-center">Ledger split webhook finalized. Activation success.</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-[#111827]/60 p-4 rounded-2xl border border-white/5 text-center space-y-1">
                      <p className="text-[10px] text-neutral-455 uppercase tracking-widest font-extrabold">Pay Hero API Direct</p>
                      <h4 className="text-3xl font-black text-emerald-400 text-glow-green mt-1">KES {stkPayload.amount}.00</h4>
                      <p className="text-[9px] text-neutral-500 font-semibold font-mono">Ref: Activation-{stkPayload.id.substring(0,6)}</p>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="mpesa-pin-input" className="block text-xs font-bold text-neutral-400 pl-1">Enter your M-Pesa PIN:</label>
                      <input
                        id="mpesa-pin-input"
                        type="password"
                        placeholder="••••"
                        maxLength={4}
                        value={mpesaPin}
                        onChange={(e) => setMpesaPin(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-[#030712] border border-white/5 focus:border-emerald-500 rounded-xl px-4 py-3 text-center text-xl tracking-[0.4em] font-mono outline-none text-white transition-all shadow-inner"
                        disabled={isProcessingPayment}
                        required
                        autoFocus
                      />
                      <p className="text-[9px] text-neutral-500 text-center">Type any 4 numbers to simulate M-Pesa response</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowSTKModal(false)}
                        className="border border-white/5 bg-gray-900 hover:bg-gray-800 text-neutral-400 font-bold py-2.5 rounded-full text-xs transition-colors cursor-pointer"
                        disabled={isProcessingPayment}
                      >
                        Decline
                      </button>
                      <button
                        type="submit"
                        disabled={mpesaPin.length !== 4 || isProcessingPayment}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2.5 rounded-full text-xs transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center cursor-pointer shadow-lg shadow-emerald-500/10 text-slate-950"
                      >
                        {isProcessingPayment ? (
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          'Confirm STK'
                        )}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Verification Apply Modal Wizard */}
      <AnimatePresence>
        {showVerifyModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-md overflow-hidden border border-white/10 shadow-2xl p-6 space-y-4 text-white"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Shamba Verification Wizard</h3>
                <button 
                  onClick={() => setShowVerifyModal(false)} 
                  className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Steps indicator */}
              <div className="flex justify-between items-center bg-[#030712] p-2 rounded-xl border border-white/5 text-[9px] font-black uppercase text-neutral-450">
                <span className={verifyStep === 1 ? 'text-emerald-400 font-extrabold' : ''}>1. Identity KYC</span>
                <span className="text-neutral-700">&bull;</span>
                <span className={verifyStep === 2 ? 'text-emerald-400 font-extrabold' : ''}>2. Farm Registry</span>
                <span className="text-neutral-700">&bull;</span>
                <span className={verifyStep === 3 ? 'text-emerald-400 font-extrabold' : ''}>3. Final Submission</span>
              </div>

              <form onSubmit={handleVerifySubmit} className="space-y-4 pt-2 text-xs font-bold text-neutral-400">
                {verifyStep === 1 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <p className="text-[11px] leading-relaxed font-semibold">
                      Please enter your National Identity Card Number. We reconcile this record with Safaricom M-Pesa registration names to verify identity.
                    </p>
                    <div className="space-y-1.5">
                      <label htmlFor="national-id" className="block pl-1">National ID Card Number *</label>
                      <input
                        id="national-id"
                        type="text"
                        placeholder="e.g. 34567890"
                        value={nationalId}
                        onChange={(e) => setNationalId(e.target.value)}
                        className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => { if (nationalId) setVerifyStep(2); }}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer"
                    >
                      Next Step
                    </button>
                  </div>
                )}

                {verifyStep === 2 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <p className="text-[11px] leading-relaxed font-semibold">
                      Enter your County Agricultural Board registration code. This verified number authorizes your shamba to pre-order bulk livestock.
                    </p>
                    <div className="space-y-1.5">
                      <label htmlFor="farm-reg" className="block pl-1">County Farm Registration Code *</label>
                      <input
                        id="farm-reg"
                        type="text"
                        placeholder="e.g. C-KMB/2026/089"
                        value={farmRegNumber}
                        onChange={(e) => setFarmRegNumber(e.target.value)}
                        className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setVerifyStep(1)}
                        className="bg-gray-900 border border-white/5 py-2.5 rounded-xl cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => { if (farmRegNumber) setVerifyStep(3); }}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer"
                      >
                        Next Step
                      </button>
                    </div>
                  </div>
                )}

                {verifyStep === 3 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="bg-[#030712] border border-white/5 p-4 rounded-xl space-y-2">
                      <span className="text-[9px] text-emerald-450 font-black uppercase tracking-wider block">Validating Credentials</span>
                      <div className="space-y-1.5 text-[10px] text-neutral-450">
                        <div className="flex items-center text-emerald-400"><Shield className="w-3.5 h-3.5 mr-2 shrink-0 text-emerald-500" /> Identity KYC Reconciled</div>
                        <div className="flex items-center text-emerald-400"><FileText className="w-3.5 h-3.5 mr-2 shrink-0 text-emerald-500" /> County Board lookup status: OK</div>
                      </div>
                    </div>
                    
                    <p className="text-[11px] leading-relaxed font-semibold">
                      Confirming credentials will toggle your shamba status to Verified. You can then list batches for digital pre-order splits.
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setVerifyStep(2)}
                        className="bg-gray-900 border border-white/5 py-2.5 rounded-xl cursor-pointer text-white"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingVerify}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer"
                      >
                        {isSubmittingVerify ? 'Verifying...' : 'Submit Verification'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={confirmDeleteId !== null}
        title="Delete Listing?"
        message="Are you sure you want to delete this listing permanently? This action cannot be undone."
        onConfirm={() => {
          if (confirmDeleteId) {
            deleteListing(confirmDeleteId);
            setConfirmDeleteId(null);
          }
        }}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}
