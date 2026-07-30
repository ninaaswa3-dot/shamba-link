import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { z } from 'zod';
import { 
  ShieldCheck, ShieldAlert, Sparkles, CreditCard, RefreshCw, 
  Edit3, Trash2, MapPin, AlertCircle, X, Activity
} from 'lucide-react';
import { generatePoultryGrowthCurve, calculateGestationSchedule } from '../utils/analytics';
import SiloFillMeter from '../components/SiloFillMeter';
import WeatherInsights from '../components/WeatherInsights';
import AIAgronomist from '../components/AIAgronomist';
import { BklitGauge, BklitAreaChart, BklitHeatmapGrid } from '../components/ui/bklit-charts';

/* ─────────────────────────────────────────────────────
   Zod Schemas for Secure Validation
   ───────────────────────────────────────────────────── */
const editListingSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  price: z.number().min(1, "Price must be greater than 0"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  description: z.string().min(10, "Provide a more detailed description"),
});

const verifyFarmSchema = z.object({
  nationalId: z.string().min(6, "Invalid National ID").max(10),
  farmRegNumber: z.string().min(5, "Invalid Registration Number"),
});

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

  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const farmerListings = listings.filter(l => l.farmer_id === farmerProfile.id);

  const broilerListings = farmerListings.filter(l => l.title.toLowerCase().includes('broiler') || l.title.toLowerCase().includes('poultry') || l.title.toLowerCase().includes('cobb') || l.id === 'list-1');
  const [selectedBatchListingId, setSelectedBatchListingId] = useState<string>(broilerListings[0]?.id || 'list-1');
  
  const [logWeek, setLogWeek] = useState(0);
  const [logWeightVal, setLogWeightVal] = useState('42');

  const [activePlannerTab, setActivePlannerTab] = useState<'poultry' | 'rabbit'>('poultry');
  const [fcrConstant, setFcrConstant] = useState(1.6);
  const growthCurve = generatePoultryGrowthCurve(fcrConstant);

  const [breedingDateStr, setBreedingDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [doeName, setDoeName] = useState('Bella Flemish');
  const schedule = calculateGestationSchedule(breedingDateStr ? new Date(breedingDateStr).getTime() : Date.now());

  // Payments & Modals
  const [showSTKModal, setShowSTKModal] = useState(false);
  const [stkPayload, setStkPayload] = useState<{ id: string; amount: number; type: 'listing' | 'commission' } | null>(null);
  const [mpesaPin, setMpesaPin] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Verification
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyForm, setVerifyForm] = useState({ nationalId: '', farmRegNumber: '' });
  const [verifyErrors, setVerifyErrors] = useState<Record<string, string>>({});
  const [isSubmittingVerify, setIsSubmittingVerify] = useState(false);

  // Editing
  const [editingListing, setEditingListing] = useState<any | null>(null);
  const [editForm, setEditForm] = useState({ title: '', price: '', quantity: '', description: '' });
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  const balanceOwed = farmerProfile?.balance || 0;
  const isCreationLocked = balanceOwed <= -500;

  // Chart Config
  const chartWidth = 500, chartHeight = 180, chartPadding = 25;
  const maxWeight = Math.max(...growthCurve.map((g) => g.expectedWeight));
  const pointsString = growthCurve.map((g) => {
    const x = chartPadding + (g.day / 42) * (chartWidth - 2 * chartPadding);
    const y = chartHeight - chartPadding - (g.expectedWeight / maxWeight) * (chartHeight - 2 * chartPadding);
    return `${x},${y}`;
  }).join(' ');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setShowSTKModal(false); setShowVerifyModal(false); setEditingListing(null); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePayClick = (id: string, amount: number, type: 'listing' | 'commission') => {
    setStkPayload({ id, amount, type });
    setShowSTKModal(true);
    setMpesaPin('');
  };

  const handleMpesaPaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mpesaPin.length !== 4) return;
    setIsProcessingPayment(true);
    
    if (stkPayload?.type === 'listing') await payToActivateListing(stkPayload.id, farmerProfile.phone_number);
    else if (stkPayload?.type === 'commission') await clearCommissionBalance(farmerProfile.id);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowSTKModal(false);
      setStkPayload(null);
    }, 1200);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = verifyFarmSchema.safeParse(verifyForm);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach(i => errs[String(i.path[0])] = i.message);
      setVerifyErrors(errs);
      return;
    }
    setVerifyErrors({});
    setIsSubmittingVerify(true);
    setTimeout(() => {
      toggleVerification(farmerProfile.id);
      setIsSubmittingVerify(false);
      setShowVerifyModal(false);
    }, 1500);
  };

  const handleStartEdit = (list: any) => {
    setEditingListing(list);
    setEditForm({ title: list.title, price: list.price.toString(), quantity: list.quantity.toString(), description: list.description || '' });
    setEditErrors({});
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedData = { title: editForm.title, price: parseFloat(editForm.price), quantity: parseInt(editForm.quantity), description: editForm.description };
    const result = editListingSchema.safeParse(parsedData);
    
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach(i => errs[String(i.path[0])] = i.message);
      setEditErrors(errs);
      return;
    }

    updateListing(editingListing.id, result.data);
    setEditingListing(null);
  };

  return (
    <div className="space-y-8 animate-slide-up font-sans">
      
      {isCreationLocked && (
        <div className="agri-glass-card border-rose-300 bg-rose-50/80 p-5 flex items-start space-x-4 shadow-md">
          <AlertCircle className="w-6 h-6 mt-0.5 text-rose-600 shrink-0" />
          <div>
            <h4 className="font-bold text-rose-900 text-sm">Listing Creation Rights Locked</h4>
            <p className="text-xs text-rose-800 mt-1 font-medium leading-relaxed">
              Your platform commission ledger has dropped below <strong>KES -500</strong>. Please settle your outstanding balance below to unlock the creation of new stock listings.
            </p>
          </div>
        </div>
      )}

      {/* Hero Profile Banner */}
      <div className="agri-glass-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center space-x-5 z-10">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg">
            {farmerProfile?.full_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">{farmerProfile?.full_name}</h2>
              {farmerProfile?.verified_status ? (
                <span className="farmer-tag shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Farm
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
                  <ShieldAlert className="w-3.5 h-3.5 text-slate-500" />
                  Unverified
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              County: <strong className="text-slate-900">{farmerProfile?.county}</strong> • Phone: <strong className="text-slate-900 font-mono">{farmerProfile?.phone_number}</strong>
            </p>
          </div>
        </div>
        
        {farmerProfile && !farmerProfile.verified_status && (
          <button
            onClick={() => setShowVerifyModal(true)}
            className="z-10 glass-glow-button px-6 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-white" /> Request Farm Verification
          </button>
        )}
      </div>

      {/* Bklit UI Analytics Dials & County Harvest Heatmap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BklitGauge value={88} title="Soil Moisture Index" unit="%" />
        <BklitGauge value={94} title="Silo Storage Capacity" unit="%" />
        <div className="bg-slate-900/80 rounded-3xl p-4 border border-white/10">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block mb-2">Regional County Yield Density</span>
          <BklitHeatmapGrid
            data={[
              { label: 'Nakuru', value: 92 },
              { label: 'Meru', value: 78 },
              { label: 'Eldoret', value: 85 },
              { label: 'Nyeri', value: 64 },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Core Planner */}
        <div className="lg:col-span-8 agri-glass-card p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 border-b border-emerald-100 pb-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Growth &amp; Breeding Analytics</span>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200 text-xs font-bold">
              <button
                onClick={() => setActivePlannerTab('poultry')}
                className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${activePlannerTab === 'poultry' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Poultry Cobb 500
              </button>
              <button
                onClick={() => setActivePlannerTab('rabbit')}
                className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${activePlannerTab === 'rabbit' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Rabbit Gestation
              </button>
            </div>
          </div>

          {activePlannerTab === 'poultry' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-emerald-200">
                  <span className="font-bold text-slate-800 text-xs">Target FCR Ratio:</span>
                  <div className="flex items-center space-x-3">
                    <input type="range" min="1.2" max="2.2" step="0.05" value={fcrConstant} onChange={(e) => setFcrConstant(parseFloat(e.target.value))} className="w-24 accent-emerald-600 cursor-pointer" />
                    <span className="text-emerald-800 font-mono font-bold bg-emerald-100 border border-emerald-300 px-2 py-1 rounded text-xs">{fcrConstant.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-emerald-200">
                  <span className="font-bold text-slate-800 text-xs">Track Batch:</span>
                  <select value={selectedBatchListingId} onChange={(e) => setSelectedBatchListingId(e.target.value)} className="fresh-input text-xs font-bold w-44">
                    {broilerListings.map(l => <option key={l.id} value={l.id}>{l.title}</option>)}
                  </select>
                </div>
              </div>

              <div className="w-full bg-white border border-emerald-200/80 rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm items-center">
                <div className="flex-1 w-full relative">
                  <svg className="w-full h-full max-w-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
                    {[0.25, 0.5, 0.75].map((r) => (
                      <line key={r} x1={chartPadding} y1={chartPadding + r * (chartHeight - 2 * chartPadding)} x2={chartWidth - chartPadding} y2={chartPadding + r * (chartHeight - 2 * chartPadding)} className="stroke-slate-200" strokeDasharray="4 4" />
                    ))}
                    <text x={chartPadding - 5} y={chartPadding + 5} className="fill-slate-500 text-[10px] font-mono font-bold text-right" textAnchor="end">{(maxWeight / 1000).toFixed(1)}kg</text>
                    <text x={chartPadding - 5} y={chartHeight - chartPadding} className="fill-slate-500 text-[10px] font-mono font-bold text-right" textAnchor="end">40g</text>
                    
                    <polyline fill="none" stroke="#10b981" strokeWidth="3.5" points={pointsString} className="drop-shadow-sm" />

                    {(actualWeights[selectedBatchListingId] || []).length > 0 && (
                      <polyline
                        fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 4"
                        points={(actualWeights[selectedBatchListingId] || []).map((w, idx) => `${chartPadding + (idx*7 / 42) * (chartWidth - 2 * chartPadding)},${chartHeight - chartPadding - (w / maxWeight) * (chartHeight - 2 * chartPadding)}`).join(' ')}
                      />
                    )}
                  </svg>
                </div>
                
                <div className="w-full md:w-56 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Log Reading</h4>
                  <select value={logWeek} onChange={(e) => setLogWeek(parseInt(e.target.value))} className="fresh-input w-full text-xs font-bold">
                    {[0,1,2,3,4,5,6].map(w => <option key={w} value={w}>Week {w}</option>)}
                  </select>
                  <input type="number" value={logWeightVal} onChange={(e) => setLogWeightVal(e.target.value)} className="fresh-input w-full text-xs font-mono font-bold" placeholder="Weight (g)" />
                  <button onClick={() => { if(parseInt(logWeightVal) > 0) logWeightReading(selectedBatchListingId, logWeek, parseInt(logWeightVal)) }} className="w-full glass-glow-button font-bold py-2 rounded-xl text-xs transition-all shadow-sm cursor-pointer">Save Weight</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-emerald-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Doe Name</label>
                  <input type="text" value={doeName} onChange={(e) => setDoeName(e.target.value)} className="fresh-input w-full text-xs font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Mating Date</label>
                  <input type="date" value={breedingDateStr} onChange={(e) => setBreedingDateStr(e.target.value)} className="fresh-input w-full text-xs font-bold" />
                </div>
              </div>
              <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 text-xs font-bold text-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider border-b border-emerald-200 pb-2">Gestation Milestones</h4>
                <div className="flex justify-between"><span>Mated:</span><span className="text-slate-900 font-mono">{new Date(schedule.breedingDate).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span>Palpate:</span><span className="text-slate-900 font-mono">{new Date(schedule.palpationDate).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span>Nest Box:</span><span className="text-slate-900 font-mono">{new Date(schedule.nestBoxDate).toLocaleDateString()}</span></div>
                <div className="flex justify-between pt-2 border-t border-emerald-200">
                  <span className="font-bold text-slate-900">Expected Birth:</span><span className="text-emerald-800 font-mono font-black">{new Date(schedule.kindlingDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Financial & Sync Stack */}
        <div className="lg:col-span-4 space-y-6">
          <div className="ledger-card p-6 border-t-4 border-t-rose-500">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Owed Ledger Balance</h3>
            <div className="text-3xl font-display font-black text-slate-900 mb-2">KES {balanceOwed.toLocaleString()}</div>
            <p className="text-xs text-slate-600 font-medium mb-5 leading-relaxed">Platform commission ledger balance. Settle owed balances via M-PESA.</p>
            {balanceOwed < 0 && (
              <button onClick={() => handlePayClick('', Math.abs(balanceOwed), 'commission')} className="w-full glass-glow-button py-3 rounded-xl text-xs font-bold shadow-md transition-all flex justify-center items-center gap-2 cursor-pointer">
                <CreditCard className="w-4 h-4 text-white" /> Settle Owed Balance
              </button>
            )}
          </div>

          <div className="ledger-card p-6 border-t-4 border-t-emerald-500">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Local Sync Queue</h3>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-display font-black text-slate-900">{useAppStore((state) => state.syncQueue.length)}</div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Items Pending Sync</p>
              </div>
              <RefreshCw className={`w-8 h-8 text-emerald-600 ${isOffline ? 'animate-spin opacity-50' : ''}`} />
            </div>
          </div>
        </div>
      </div>

      <WeatherInsights location={farmerProfile.county} />
      <AIAgronomist />

      {/* Inventory */}
      <div className="agri-glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-display font-bold text-slate-900 tracking-tight">My Farm Stock Inventory</h3>
          <span className="text-xs font-bold text-slate-600">{farmerListings.length} Active Batches</span>
        </div>
        
        <div className="space-y-4">
          {farmerListings.map(list => {
            const reservedPercent = Math.min(100, Math.round(((list.quantity - (list.quantity > 10 ? 5 : 0)) / list.quantity) * 100));

            return (
              <div key={list.id} className="ledger-card p-4 flex flex-col lg:flex-row lg:items-center justify-between border border-emerald-200/80 rounded-2xl hover:border-emerald-500 transition-all gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm relative shrink-0">
                    <img src={list.image_url} alt={list.title} className="w-full h-full object-cover" />
                    {list.listing_type === 'project' && <div className="absolute top-1 left-1 bg-amber-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">PROJ</div>}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-base">{list.title}</h4>
                    <p className="text-xs font-mono font-bold text-emerald-700">
                      KES {list.price.toLocaleString()} / {list.unit} • Stock: {list.quantity} {list.unit}
                    </p>
                  </div>
                </div>

                {/* Grounded Agricultural Metaphor: Silo Storage Meter */}
                <div className="px-3 py-2 bg-emerald-50/50 rounded-xl border border-emerald-200 shrink-0">
                  <SiloFillMeter
                    percent={reservedPercent}
                    unitsReserved={list.quantity > 10 ? list.quantity - 5 : list.quantity}
                    unitsTotal={list.quantity}
                    compact={true}
                  />
                </div>
                
                {/* Cross-Tab Action Toolbar */}
                <div className="flex flex-wrap items-center gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-emerald-100">
                  <button
                    onClick={() => {
                      useAppStore.getState().setCrossTabContext({
                        aiPrompt: `I am managing batch "${list.title}" in ${list.county}. Current stock: ${list.quantity} ${list.unit} priced at KES ${list.price}. Please provide optimal health checks, feed conversion ratios, and market pricing tips.`,
                        listingId: list.id
                      });
                      window.location.href = '/platform/ai';
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold text-xs flex items-center gap-1.5 border border-emerald-300 transition-all cursor-pointer min-h-[36px]"
                    title="Ask AI Agronomist about this batch"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>AI Diagnose</span>
                  </button>

                  <button
                    onClick={() => {
                      useAppStore.getState().setCrossTabContext({
                        mapLocation: {
                          latitude: list.latitude || -1.15,
                          longitude: list.longitude || 36.85,
                          title: list.title,
                          subtitle: `${farmerProfile.full_name} (${list.county})`
                        },
                        listingId: list.id
                      });
                      window.location.href = '/platform/logistics/fleet';
                    }}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 hover:bg-teal-100 font-bold text-xs flex items-center gap-1.5 border border-teal-300 transition-all cursor-pointer min-h-[36px]"
                    title="Inspect farm pickup on logistics map"
                  >
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    <span>Fleet Route</span>
                  </button>

                  <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${list.status === 'active' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-200 text-slate-700'}`}>
                    {list.status}
                  </span>
                  
                  <button onClick={() => handleStartEdit(list)} className="p-2 text-slate-600 hover:text-emerald-700 bg-white border border-slate-200 rounded-xl transition-all cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => deleteListing(list.id)} className="p-2 text-slate-600 hover:text-rose-600 bg-white border border-slate-200 rounded-xl transition-all cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingListing && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="agri-glass-card rounded-3xl w-full max-w-md shadow-2xl p-6">
              <div className="flex justify-between items-center mb-6 border-b border-emerald-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900">Edit Produce Batch</h3>
                <button onClick={() => setEditingListing(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700">Produce Title</label>
                  <input type="text" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} className="fresh-input w-full mt-1 text-xs font-medium" />
                  {editErrors.title && <p className="text-rose-600 text-[10px] font-bold mt-1">{editErrors.title}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700">Price (KES)</label>
                    <input type="number" value={editForm.price} onChange={(e) => setEditForm({...editForm, price: e.target.value})} className="fresh-input w-full mt-1 text-xs font-mono font-bold" />
                    {editErrors.price && <p className="text-rose-600 text-[10px] font-bold mt-1">{editErrors.price}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Quantity</label>
                    <input type="number" value={editForm.quantity} onChange={(e) => setEditForm({...editForm, quantity: e.target.value})} className="fresh-input w-full mt-1 text-xs font-mono font-bold" />
                    {editErrors.quantity && <p className="text-rose-600 text-[10px] font-bold mt-1">{editErrors.quantity}</p>}
                  </div>
                </div>
                <button type="submit" className="w-full glass-glow-button text-white font-bold py-3 rounded-xl mt-4 cursor-pointer">Save Changes</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Verify Modal */}
      <AnimatePresence>
        {showVerifyModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="agri-glass-card rounded-3xl w-full max-w-md shadow-2xl p-6">
              <div className="flex justify-between items-center mb-6 border-b border-emerald-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900">Verify Farm Identity</h3>
                <button onClick={() => setShowVerifyModal(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleVerifySubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700">National ID</label>
                  <input type="text" value={verifyForm.nationalId} onChange={(e) => setVerifyForm({...verifyForm, nationalId: e.target.value})} className="fresh-input w-full mt-1 text-xs font-medium" />
                  {verifyErrors.nationalId && <p className="text-rose-600 text-[10px] font-bold mt-1">{verifyErrors.nationalId}</p>}
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Farm Registration Number</label>
                  <input type="text" value={verifyForm.farmRegNumber} onChange={(e) => setVerifyForm({...verifyForm, farmRegNumber: e.target.value})} className="fresh-input w-full mt-1 text-xs font-medium" />
                  {verifyErrors.farmRegNumber && <p className="text-rose-600 text-[10px] font-bold mt-1">{verifyErrors.farmRegNumber}</p>}
                </div>
                <button type="submit" disabled={isSubmittingVerify} className="w-full glass-glow-button text-white font-bold py-3 rounded-xl mt-4 transition-all flex justify-center items-center cursor-pointer">
                  {isSubmittingVerify ? <RefreshCw className="w-5 h-5 animate-spin" /> : "Submit for Verification"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
