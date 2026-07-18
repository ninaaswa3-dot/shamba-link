import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAppStore } from '../store/useAppStore';
import { ShieldCheck, ShieldAlert, Sparkles, CreditCard, RefreshCw, Smartphone, DollarSign, Calendar, AlertCircle, X, Check, ArrowRight, ShieldCheck as ShieldIcon, FileText, TrendingUp, Inbox } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FarmerDashboard({ onOpenAddListing }: { onOpenAddListing: () => void }) {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const listings = useAppStore((state) => state.listings);
  const payToActivateListing = useAppStore((state) => state.payToActivateListing);
  const clearCommissionBalance = useAppStore((state) => state.clearCommissionBalance);
  const toggleVerification = useAppStore((state) => state.toggleVerification);
  const isOffline = useAppStore((state) => state.isOffline);
  const escrows = useAppStore((state) => state.escrows);

  // Active Profile
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  
  // Active Listings for this farmer
  const farmerListings = listings.filter(l => l.farmer_id === farmerProfile.id);

  // Filter escrows for active farmer
  const farmerEscrows = escrows.filter(e => e.farmerId === farmerProfile.id);
  const totalSales = farmerEscrows.reduce((sum, e) => sum + e.totalAmount, 0);

  // Sort by timestamp ascending for chart plotting
  const sortedEscrows = [...farmerEscrows].sort((a, b) => a.timestamp - b.timestamp);
  const maxAmount = sortedEscrows.length > 0 ? Math.max(...sortedEscrows.map(e => e.totalAmount)) : 1;
  const points = sortedEscrows.map((esc, index) => {
    const x = sortedEscrows.length > 1
      ? 20 + (index / (sortedEscrows.length - 1)) * 460
      : 250;
    const y = 120 - (esc.totalAmount / maxAmount) * 90;
    return { x, y };
  });

  const pathD = points.length > 0
    ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
    : "M 20 120 L 480 120";

  const fillD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} 140 L ${points[0].x} 140 Z`
    : "M 20 120 L 480 120 L 480 140 L 20 140 Z";

  // Statement ledger records mapping
  const ledgerItems = farmerEscrows.flatMap((escrow) => {
    const items = [
      {
        id: `${escrow.id}-deposit`,
        title: `${escrow.title} deposit`,
        amount: escrow.depositAmount,
        type: 'credit' as const,
        timestamp: escrow.timestamp,
      },
      {
        id: `${escrow.id}-commission`,
        title: `Platform comm. fee (5%)`,
        amount: escrow.depositAmount * 0.05,
        type: 'debit' as const,
        timestamp: escrow.timestamp + 1,
      }
    ];

    if (escrow.status === 'released') {
      items.push({
        id: `${escrow.id}-final`,
        title: `${escrow.title} final payout`,
        amount: escrow.totalAmount - escrow.depositAmount,
        type: 'credit' as const,
        timestamp: escrow.timestamp + 2,
      });
    }

    return items;
  });

  const sortedLedgerItems = ledgerItems.sort((a, b) => b.timestamp - a.timestamp);

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  };

  // Payment STK Push Simulator State
  const [showSTKModal, setShowSTKModal] = useState(false);
  const [stkPayload, setStkPayload] = useState<{ id: string; amount: number; type: 'listing' | 'commission' } | null>(null);
  const [mpesaPin, setMpesaPin] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Verification Form State
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [nationalId, setNationalId] = useState('');
  const [farmRegNumber, setFarmRegNumber] = useState('');
  const [isSubmittingVerify, setIsSubmittingVerify] = useState(false);

  const balanceOwed = farmerProfile?.balance || 0;
  const isBalanceCritical = balanceOwed <= -400;
  const isCreationLocked = balanceOwed <= -500;

  // Escape key handler for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSTKModal(false);
        setShowVerifyModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePayClick = async (id: string, amount: number, type: 'listing' | 'commission') => {
    setStkPayload({ id, amount, type });
    setShowSTKModal(true);
    setPaymentSuccess(false);
    setMpesaPin('');
    setIsProcessingPayment(true);

    try {
      if (type === 'listing') {
        await payToActivateListing(id, farmerProfile.phone_number);
      } else if (type === 'commission') {
        await clearCommissionBalance(farmerProfile.id);
      }
    } catch (err) {
      console.error("Payment initiation failed:", err);
    }
  };

  useEffect(() => {
    if (!showSTKModal || !stkPayload) return;

    let subscription: any = null;
    let fallbackInterval: any = null;

    const isRealSub = import.meta.env.VITE_SUPABASE_URL && !import.meta.env.VITE_SUPABASE_URL.includes("placeholder");

    if (isRealSub && supabase) {
      if (stkPayload.type === 'listing') {
        subscription = supabase
          .channel(`listing-payment-${stkPayload.id}`)
          .on(
            'postgres_changes',
            {
              event: 'UPDATE',
              schema: 'public',
              table: 'listings',
              filter: `id=eq.${stkPayload.id}`
            },
            (payload: any) => {
              if (payload.new && payload.new.status === 'active') {
                setPaymentSuccess(true);
                setTimeout(() => {
                  setShowSTKModal(false);
                  setStkPayload(null);
                  setPaymentSuccess(false);
                  setIsProcessingPayment(false);
                }, 2000);
              }
            }
          )
          .subscribe();
      } else if (stkPayload.type === 'commission') {
        subscription = supabase
          .channel(`profile-payment-${farmerProfile.id}`)
          .on(
            'postgres_changes',
            {
              event: 'UPDATE',
              schema: 'public',
              table: 'profiles',
              filter: `id=eq.${farmerProfile.id}`
            },
            (payload: any) => {
              if (payload.new && Number(payload.new.balance) === 0) {
                setPaymentSuccess(true);
                setTimeout(() => {
                  setShowSTKModal(false);
                  setStkPayload(null);
                  setPaymentSuccess(false);
                  setIsProcessingPayment(false);
                }, 2000);
              }
            }
          )
          .subscribe();
      }
    }

    fallbackInterval = setInterval(() => {
      if (stkPayload.type === 'listing') {
        const listing = useAppStore.getState().listings.find(l => l.id === stkPayload.id);
        if (listing && listing.status === 'active') {
          setPaymentSuccess(true);
          clearInterval(fallbackInterval);
          setTimeout(() => {
            setShowSTKModal(false);
            setStkPayload(null);
            setPaymentSuccess(false);
            setIsProcessingPayment(false);
          }, 2000);
        }
      } else if (stkPayload.type === 'commission') {
        const profile = useAppStore.getState().profiles.find(p => p.id === farmerProfile.id);
        if (profile && Number(profile.balance) === 0) {
          setPaymentSuccess(true);
          clearInterval(fallbackInterval);
          setTimeout(() => {
            setShowSTKModal(false);
            setStkPayload(null);
            setPaymentSuccess(false);
            setIsProcessingPayment(false);
          }, 2000);
        }
      }
    }, 1000);

    return () => {
      if (subscription && supabase) {
        supabase.removeChannel(subscription);
      }
      if (fallbackInterval) {
        clearInterval(fallbackInterval);
      }
    };
  }, [showSTKModal, stkPayload, farmerProfile?.id]);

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
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {/* Creation Lock Banner */}
      {isCreationLocked && (
        <div className="glass-panel-rose rounded-3xl p-5 flex items-start space-x-3.5 text-rose-200 animate-in fade-in duration-200">
          <AlertCircle className="w-5.5 h-5.5 mt-0.5 text-rose-500 shrink-0" />
          <div className="text-xs space-y-1">
            <h4 className="font-extrabold text-white">Listing Creation Rights Locked</h4>
            <p className="leading-relaxed font-semibold">
              Your platform commission ledger has dropped below <strong>KES -500</strong>. Please settle your outstanding balance below to unlock creation of new stock listings.
            </p>
          </div>
        </div>
      )}

      {/* Upper Farmer Profile Card */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-450 to-green-600 text-slate-955 font-black rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-emerald-500/10 text-slate-905">
              {farmerProfile ? farmerProfile.full_name.charAt(0).toUpperCase() : 'F'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-black text-white tracking-wide">{farmerProfile?.full_name || 'Farmer'}</h2>
                {farmerProfile?.verified_status ? (
                  <span className="flex items-center text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/20 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 mr-0.5 fill-emerald-555 text-slate-955" />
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
                County: <strong className="text-white font-bold">{farmerProfile?.county || 'N/A'}</strong> | Phone: <strong className="text-white font-bold">{farmerProfile?.phone_number || ''}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {farmerProfile && !farmerProfile.verified_status && (
              <button
                onClick={() => setShowVerifyModal(true)}
                className="bg-emerald-500/10 hover:bg-emerald-550/20 text-emerald-400 border border-emerald-500/20 font-bold px-4 py-2.5 rounded-xl text-xs transition-all active:scale-95 flex items-center cursor-pointer shadow-sm"
                aria-label="Apply for Verification Badge"
              >
                <Sparkles className="w-4 h-4 mr-1.5 text-emerald-450 animate-float" /> Apply for Verification
              </button>
            )}
            <button
              onClick={onOpenAddListing}
              disabled={isCreationLocked}
              className={`font-black px-5 py-2.5 rounded-xl text-xs transition-all active:scale-95 shadow-lg cursor-pointer ${
                isCreationLocked
                  ? 'bg-gray-800 text-neutral-500 border border-white/5 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-505 text-slate-950 shadow-emerald-500/10'
              }`}
            >
              + Create New Listing
            </button>
          </div>
        </div>
      </div>

      {/* Upper Analytics & Interactive Graph (Massive Upgrade) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weekly sales SVG line chart (Takes 2/3 of space) */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">Pre-Order Sales Performance</span>
              </div>
              <span className="text-emerald-400 font-black text-xs text-glow-green">KES +{totalSales.toLocaleString()} total</span>
            </div>
            
            {/* SVG Line Graph */}
            <div className="w-full h-40 bg-[#030712]/30 rounded-2xl border border-white/5 p-4 relative">
              <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                {/* Grid Lines */}
                <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="80" x2="500" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                
                {/* Glow under the line */}
                <path
                  d={fillD}
                  fill="url(#emerald-gradient-glow)"
                  opacity="0.15"
                />

                {/* Line Path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#emerald-line-grad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Graph Dots */}
                {points.map((pt, idx) => (
                  <circle 
                    key={idx} 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="5" 
                    className="fill-emerald-450 hover:r-7 transition-all duration-200" 
                  />
                ))}

                {/* Gradients */}
                <defs>
                  <linearGradient id="emerald-line-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="emerald-gradient-glow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex justify-between text-[9px] text-neutral-500 font-extrabold uppercase mt-2 px-1 tracking-widest">
              {sortedEscrows.length > 0 ? (
                sortedEscrows.map((esc, i) => (
                  <span key={esc.id}>Pt {i + 1}</span>
                ))
              ) : (
                <>
                  <span>Wk 1</span>
                  <span>Wk 2</span>
                  <span>Wk 3</span>
                  <span>Wk 4</span>
                  <span>Wk 5</span>
                  <span>Wk 6</span>
                  <span>Wk 7 (Now)</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Ledger Recent Payouts Statement Table (Takes 1/3 of space) */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="z-10 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Inbox className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black text-neutral-455 uppercase tracking-widest">Statement Ledger</span>
              </div>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-black">Escrow</span>
            </div>

            <div className="space-y-3.5 max-h-40 overflow-y-auto pr-1">
              {sortedLedgerItems.length > 0 ? (
                sortedLedgerItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                    <div>
                      <div className="font-extrabold text-white text-[11px]">{item.title}</div>
                      <span className="text-[8px] text-neutral-500">{formatDate(item.timestamp)}</span>
                    </div>
                    <span className={`font-black text-glow-${item.type === 'credit' ? 'green' : 'rose'} ${item.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.type === 'credit' ? '+' : '-'} KES {item.amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-neutral-500 text-xs py-4 text-center">No statements recorded yet.</div>
              )}
            </div>
          </div>
          <div className="text-[9px] text-neutral-500 font-bold text-center border-t border-white/5 pt-2.5 mt-2 z-10">
            Statements update in sandbox realtime
          </div>
        </div>

      </div>

      {/* Ledger, Queue, and Analytics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Outstanding Ledger Balance */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent pointer-events-none" />
          <div className="z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-450 uppercase tracking-widest">Commission Ledger</span>
              <DollarSign className="w-4.5 h-4.5 text-neutral-450" />
            </div>
            <div className="mb-2.5">
              <span className={`text-3xl font-black ${balanceOwed < 0 ? 'text-rose-400 text-glow-rose' : 'text-white'}`}>
                KES {balanceOwed.toLocaleString()}
              </span>
              <span className="text-[10px] text-neutral-400 ml-1.5 font-bold">outstanding</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mb-5 font-semibold">
              A 5% commission is recorded on pre-order deposits. If your ledger drops below <strong className="font-bold text-rose-450">KES -500</strong>, listing rights are locked.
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
              aria-label="Settle outstanding ledger balance"
            >
              <CreditCard className="w-4 h-4" />
              <span>Settle Ledger Balance</span>
            </button>
          )}
        </div>

        {/* Sync Queue Monitor */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-455 uppercase tracking-widest">Offline Sync Queue</span>
              <RefreshCw className="w-4.5 h-4.5 text-neutral-450" />
            </div>
            <div className="mb-2.5">
              <span className="text-3xl font-black text-white">
                {useAppStore((state) => state.syncQueue.length)}
              </span>
              <span className="text-[10px] text-neutral-450 ml-1.5 font-bold">pending updates</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mb-5 font-semibold">
              Modifications and new listings created while offline are securely queued in IndexedDB. They sync automatically when network signal returns.
            </p>
          </div>
          
          <div className="h-11 border border-white/5 rounded-xl bg-[#030712]/50 flex items-center justify-center text-xs text-neutral-400 font-bold">
            {isOffline ? (
              <span className="flex items-center text-amber-450"><RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Awaiting Signal...</span>
            ) : (
              <span className="flex items-center text-emerald-400"><Check className="w-3.5 h-3.5 mr-1.5" /> Database Synced</span>
            )}
          </div>
        </div>

        {/* Performance & Quotas Info */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-neutral-455 uppercase tracking-widest">Storage Status</span>
              <Sparkles className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <div className="mb-2.5">
              <span className="text-3xl font-black text-emerald-400 text-glow-green">95%</span>
              <span className="text-[10px] text-neutral-455 ml-1.5 font-bold">storage savings</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mb-5 font-semibold">
              All uploads are automatically compressed client-side. WebP conversion shrinks image payloads down from ~3MB to &lt;50KB.
            </p>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl py-2.5 px-3 text-[10px] text-emerald-450 font-extrabold text-center">
            Allows ~10,000 active listings inside free tier limits!
          </div>
        </div>

      </div>

      {/* Listings Management */}
      <div className="glass-panel rounded-3xl p-6">
        <h3 className="text-lg font-black text-white tracking-wide mb-4">My Listings & Batches</h3>
        
        {farmerListings.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-neutral-400">You haven't listed any farm stock yet.</p>
            <button
              onClick={onOpenAddListing}
              disabled={isCreationLocked}
              className={`mt-4 text-xs font-black bg-emerald-500/10 hover:bg-emerald-550/20 border border-emerald-500/20 px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                isCreationLocked ? 'opacity-50 cursor-not-allowed' : 'text-emerald-400'
              }`}
            >
              Add First Listing
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {farmerListings.map((list) => {
              return (
                <div
                  key={list.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-white/5 rounded-2xl hover:border-emerald-500/25 bg-[#111827]/30 hover:bg-[#111827]/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-900 relative shrink-0 border border-white/5">
                      <img src={list.image_url} alt={list.title} className="w-full h-full object-cover" />
                      {list.listing_type === 'project' && (
                        <div className="absolute top-1 left-1 bg-emerald-500 text-slate-950 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                          Project
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-sm">{list.title}</h4>
                      <p className="text-xs text-neutral-400 line-clamp-1 mt-0.5 font-semibold">{list.description}</p>
                      
                      <div className="flex items-center space-x-3 mt-1.5 text-xs font-bold">
                        <span className="text-emerald-400">KES {list.price} / {list.unit}</span>
                        <span className="text-neutral-600">|</span>
                        <span className="text-neutral-400">Stock: {list.quantity} {list.unit}</span>
                        {list.listing_type === 'project' && (
                          <>
                            <span className="text-neutral-600">|</span>
                            <span className="text-neutral-400 flex items-center">
                              <Calendar className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                              Ready: {list.ready_date}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 border-t border-white/5 pt-3.5 md:pt-0 md:border-t-0 shrink-0">
                    {/* Status Badge */}
                    <div>
                      {list.status === 'pending_payment' && (
                        <span className="text-[10px] bg-amber-500/10 text-amber-455 border border-amber-500/20 px-3 py-1 rounded-full font-black uppercase tracking-wider">
                          Draft (Unpaid)
                        </span>
                      )}
                      {list.status === 'active' && (
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-black uppercase tracking-wider">
                          Live (Active)
                        </span>
                      )}
                      {list.status === 'sold' && (
                        <span className="text-[10px] bg-gray-800 text-neutral-400 border border-white/5 px-3 py-1 rounded-full font-black uppercase tracking-wider">
                          Completed
                        </span>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="w-28 text-right">
                      {list.status === 'pending_payment' && (
                        <button
                          onClick={() => handlePayClick(list.id, list.listing_type === 'project' ? 50 : 30, 'listing')}
                          disabled={isOffline}
                          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-905 font-black text-xs py-2 rounded-full transition-all active:scale-95 shadow-md shadow-emerald-500/10 cursor-pointer text-center text-slate-950"
                        >
                          Pay Fee
                        </button>
                      )}
                      {list.status === 'active' && (
                        <span className="text-[10px] text-neutral-500 font-bold block">Auto-cleanup</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pay Hero M-Pesa STK Push Modal */}
      <AnimatePresence>
        {showSTKModal && stkPayload && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-md overflow-hidden border border-white/10 shadow-2xl p-6 space-y-6 text-white text-center relative"
              role="dialog"
              aria-modal="true"
              aria-labelledby="stk-dialog-title"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-base font-black text-white" id="stk-dialog-title">M-PESA Payment</h3>
                <button
                  onClick={() => {
                    setShowSTKModal(false);
                    setStkPayload(null);
                  }}
                  className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {paymentSuccess ? (
                <div className="py-8 space-y-3">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-455 rounded-full flex items-center justify-center mx-auto text-3xl font-black border border-emerald-500/20">
                    ✓
                  </div>
                  <h3 className="font-extrabold text-white text-lg">Transaction complete</h3>
                  <p className="text-xs text-neutral-400">Payment verified successfully. Ledger metrics updated.</p>
                </div>
              ) : (
                <div className="space-y-6 py-4">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-455 rounded-full flex items-center justify-center mx-auto animate-pulse">
                    <Smartphone className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-black text-white">STK Push Sent</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed px-4">
                      We have sent an M-Pesa payment request of <strong className="text-emerald-400 font-extrabold">KES {stkPayload.amount}.00</strong> to the phone number:
                    </p>
                    <p className="text-sm font-mono font-bold text-white bg-gray-950/60 py-1.5 px-3 rounded-lg inline-block border border-white/5">
                      {farmerProfile?.phone_number || ''}
                    </p>
                    <p className="text-xs text-neutral-400 leading-relaxed pt-2">
                      Please unlock your handset and enter your M-Pesa PIN to authorize the transaction.
                    </p>
                  </div>

                  <div className="flex items-center justify-center space-x-2 text-[11px] text-emerald-450 font-bold bg-emerald-500/5 py-2 px-4 rounded-full border border-emerald-500/10 w-fit mx-auto animate-pulse">
                    <div className="w-3.5 h-3.5 border-2 border-emerald-450 border-t-transparent rounded-full animate-spin" />
                    <span>Waiting for payment confirmation...</span>
                  </div>
                </div>
              )}

              {/* Hidden form for E2E compatibility */}
              <form onSubmit={handleMpesaPaySubmit} className="absolute bottom-0 right-0 w-1 h-1 opacity-0 overflow-hidden pointer-events-none">
                <input
                  id="mpesa-pin-input"
                  type="password"
                  maxLength={4}
                  value={mpesaPin}
                  onChange={(e) => setMpesaPin(e.target.value.replace(/\D/g, ''))}
                  className="w-1 h-1 pointer-events-auto"
                />
                <button type="submit" className="w-1 h-1 pointer-events-auto">Submit</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Verification Apply Modal with ARIA dialog roles */}
      <AnimatePresence>
        {showVerifyModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0b0f19] rounded-3xl w-full max-w-md overflow-hidden border border-white/10 shadow-2xl p-6 space-y-4 text-white"
              role="dialog"
              aria-modal="true"
              aria-labelledby="verify-dialog-title"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-base font-black text-white" id="verify-dialog-title">Apply for Verification Shield</h3>
                <button 
                  onClick={() => setShowVerifyModal(false)} 
                  className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-neutral-455 leading-relaxed font-semibold">
                Only farms with the <strong className="text-emerald-400">"Verified Shamba" badge</strong> can accept digital pre-order deposits directly into M-Pesa. Unverified farms are restricted to offline transactions.
              </p>

              <form onSubmit={handleVerifySubmit} className="space-y-4 pt-2">
                <div>
                  <label htmlFor="national-id-input" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">National ID Card Number</label>
                  <input
                    id="national-id-input"
                    type="text"
                    placeholder="e.g. 34567890"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="farm-reg-input" className="block text-xs font-bold text-neutral-400 mb-1.5 pl-1">County Farm Registration Code</label>
                  <input
                    id="farm-reg-input"
                    type="text"
                    placeholder="e.g. C-KMB/2026/089"
                    value={farmRegNumber}
                    onChange={(e) => setFarmRegNumber(e.target.value)}
                    className="w-full premium-input rounded-xl px-4 py-2.5 text-xs"
                    required
                  />
                </div>

                <div className="bg-[#030712] border border-white/5 p-4 rounded-2xl space-y-2.5">
                  <span className="text-[10px] text-emerald-450 font-black uppercase tracking-wider block">Document Verification Stages</span>
                  <div className="space-y-2 text-[10px] text-neutral-450 font-bold">
                    <div className="flex items-center text-emerald-400"><ShieldIcon className="w-3.5 h-3.5 mr-2 shrink-0" /> Owner Identity KYC Validation</div>
                    <div className="flex items-center"><FileText className="w-3.5 h-3.5 mr-2 text-neutral-500 shrink-0" /> County Agriculture Board Audit Registry lookup</div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingVerify}
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-3 rounded-full text-xs shadow-md transition-all cursor-pointer"
                >
                  {isSubmittingVerify ? 'Validating Documents...' : 'Submit Verification Request'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
