import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Landmark, ShieldCheck, DollarSign, ArrowUpRight, ArrowDownRight, Clock, 
  CheckCircle, FileText, Download, Play, ShieldAlert, Sliders, Receipt, X
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

export default function WalletPortal() {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const listings = useAppStore((state) => state.listings);
  const blockchain = useAppStore((state) => state.blockchain);
  const isOffline = useAppStore((state) => state.isOffline);

  // Active Profile
  const activeProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const isFarmer = activeProfile.role === 'farmer';

  // Receipt Simulator state
  const [selectedReceiptTx, setSelectedReceiptTx] = useState<any | null>(null);
  
  // Custom calculator state
  const [calcVolume, setCalcVolume] = useState('10');
  const [calcPrice, setCalcPrice] = useState('600');

  // Global Escrow transactions list
  const escrows = useAppStore((state) => state.escrows);
  const releaseEscrow = useAppStore((state) => state.releaseEscrow);

  const [confirmReleaseId, setConfirmReleaseId] = useState<string | null>(null);

  // Release Escrow action
  const handleReleaseEscrow = (escId: string) => {
    setConfirmReleaseId(escId);
  };

  const farmerProfile = profiles.find(p => p.id === 'farmer-1') || profiles[0];
  
  // Calculate aggregate stats
  const totalLocked = escrows.filter(e => e.status === 'locked').reduce((acc, c) => acc + c.depositAmount, 0);
  const totalReleased = escrows.filter(e => e.status === 'released').reduce((acc, c) => acc + c.depositAmount, 0);

  // Compute calculated split commissions
  const compVolume = parseInt(calcVolume) || 0;
  const compPrice = parseFloat(calcPrice) || 0;
  const compTotal = compVolume * compPrice;
  const compFarmerShare = Math.round(compTotal * 0.95);
  const compPlatformFee = Math.round(compTotal * 0.05);

  return (
    <div className="space-y-6 text-white select-none animate-in fade-in duration-500">
      
      {/* Overview Dashboard Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Landmark className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">Locked in Escrow</span>
          </div>
          <h4 className="text-3xl font-black text-white">KES {totalLocked.toLocaleString()}</h4>
          <p className="text-[9px] text-neutral-450 font-bold">Funds held securely in Safaricom Sandbox</p>
        </div>

        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-450">
            <CheckCircle className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">Released Payouts</span>
          </div>
          <h4 className="text-3xl font-black text-white">KES {totalReleased.toLocaleString()}</h4>
          <p className="text-[9px] text-neutral-450 font-bold">Successfully completed splits</p>
        </div>

        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-450">
            <DollarSign className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">My Wallet Balance</span>
          </div>
          <h4 className="text-3xl font-black text-emerald-400 text-glow-green">
            KES {Math.max(0, Math.round(activeProfile.balance || 0)).toLocaleString()}
          </h4>
          <p className="text-[9px] text-neutral-455 font-bold">Cleared funds ready for M-Pesa cashout</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Escrow Contracts List */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-black text-white tracking-wide">Digital Booking Escrow Accounts</h3>
          
          <div className="space-y-4">
            {escrows.map((esc) => {
              const matchesMyRole = isFarmer ? (esc.farmerId === activeProfile.id) : (esc.buyerId === activeProfile.id);
              const isLocked = esc.status === 'locked';

              return (
                <div 
                  key={esc.id} 
                  className={`premium-card p-4 border transition-all duration-300 ${
                    isLocked ? 'border-emerald-500/10' : 'border-white/5 opacity-80'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-extrabold text-sm text-white">{esc.title}</h4>
                      <p className="text-xs text-neutral-400 mt-1 font-semibold">
                        Ready Date: <strong className="text-white">{esc.readyDate}</strong> | Total Batch value: <strong>KES {esc.totalAmount.toLocaleString()}</strong>
                      </p>
                    </div>

                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider ${
                      isLocked 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-gray-900 text-neutral-500 border border-white/5'
                    }`}>
                      {esc.status}
                    </span>
                  </div>

                  <div className="bg-[#030712]/50 rounded-xl p-3 border border-white/5 flex justify-between items-center text-xs mt-3 font-semibold text-neutral-300">
                    <div>
                      <span className="text-xs text-neutral-500 uppercase tracking-widest block font-black mb-0.5">locked deposit</span>
                      <strong className="text-emerald-450 font-mono text-glow-emerald">KES {esc.depositAmount.toLocaleString()}</strong>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedReceiptTx(esc)}
                        className="p-2 bg-gray-900 border border-white/5 hover:border-white/20 rounded-lg text-neutral-400 hover:text-white transition-all cursor-pointer"
                        title="View printable bill receipt"
                      >
                        <FileText className="w-3.5 h-3.5" />
                      </button>

                      {isLocked && !isFarmer && (
                        <button
                          onClick={() => handleReleaseEscrow(esc.id)}
                          className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black px-3.5 py-1.5 rounded-lg text-xs flex items-center space-x-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 text-slate-950 fill-slate-950" />
                          <span>Release Payout</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Calculator & Printable Invoice Simulator */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Commission split calculator */}
          <div className="premium-card p-5 space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center">
              <Sliders className="w-4 h-4 mr-1 text-emerald-405" /> Commission Split Estimator
            </h4>

            <div className="space-y-3.5 text-xs font-bold text-neutral-400">
              <div className="space-y-1">
                <label className="block pl-0.5">Product Quantity:</label>
                <input
                  type="number"
                  value={calcVolume}
                  onChange={(e) => setCalcVolume(e.target.value)}
                  className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block pl-0.5">Unit Price (KES):</label>
                <input
                  type="number"
                  value={calcPrice}
                  onChange={(e) => setCalcPrice(e.target.value)}
                  className="w-full premium-input rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>

            <div className="border-t border-white/5 pt-3.5 space-y-2 text-[11px] font-semibold text-neutral-400 leading-normal bg-gray-950/40 p-3 rounded-xl">
              <div className="flex justify-between">
                <span>Gross Value:</span>
                <span className="text-white font-extrabold">KES {compTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Farmer Share (95%):</span>
                <span className="text-emerald-400 font-extrabold">KES {compFarmerShare.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Platform Commission (5%):</span>
                <span className="text-rose-455 font-extrabold">KES {compPlatformFee.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Simulated M-Pesa STK Logs */}
          <div className="premium-card p-5 space-y-3">
            <span className="text-[10px] font-black text-white uppercase tracking-widest block">Simulated M-Pesa Logs</span>
            <div className="bg-[#030712] border border-white/5 rounded-2xl p-3 h-28 overflow-y-auto font-mono text-[9px] text-emerald-450 space-y-1 select-text">
              <div>[M-Pesa API] Callback webhook received on token 8728...</div>
              <div>[Escrow] Lock deposit tx-810a9c successful. KES 3,600 held.</div>
              <div>[Logistics] Registered Kiambu County Hub routing webhook.</div>
            </div>
          </div>

        </div>

      </div>

      {/* Printable Receipt Modal Overlay */}
      <AnimatePresence>
        {selectedReceiptTx && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="receipt-card w-full max-w-sm overflow-hidden p-6 space-y-5 text-white rounded-3xl"
            >
              <div className="flex justify-between items-start border-b border-white/5 pb-3">
                <div className="flex items-center space-x-1.5 text-emerald-400">
                  <Receipt className="w-5 h-5" />
                  <span className="font-black text-xs uppercase tracking-wider">Escrow Invoice Receipt</span>
                </div>
                <button 
                  onClick={() => setSelectedReceiptTx(null)}
                  className="p-1 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Receipt Info */}
              <div className="space-y-3 font-semibold text-xs text-neutral-350">
                <div className="text-center py-2 border-b border-white/5">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-black block">transaction reference</span>
                  <div className="font-mono text-sm font-extrabold text-white">TX-{selectedReceiptTx.id.toUpperCase()}</div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Produce:</span>
                    <span className="text-white font-extrabold">{selectedReceiptTx.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Escrow Status:</span>
                    <span className="text-emerald-450 font-extrabold capitalize">{selectedReceiptTx.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Deposit Locked:</span>
                    <strong className="text-white">KES {selectedReceiptTx.depositAmount.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Maturity Date:</span>
                    <strong className="text-white">{selectedReceiptTx.readyDate}</strong>
                  </div>
                </div>

                <div className="border-t border-dashed border-white/10 pt-3 text-[10px] text-neutral-500 leading-normal">
                  Invoice compiled detemistically by local Proof-of-Work blockchain node. Locked splits are subject to County Agricultural board weight certifications.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedReceiptTx(null)}
                  className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-2 rounded-xl text-[10.5px] border border-white/5 cursor-pointer text-center"
                >
                  Close Receipt
                </button>
                <button
                  type="button"
                  onClick={() => { alert('Receipt print script simulated. Saved TX receipt locally.'); setSelectedReceiptTx(null); }}
                  className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2 rounded-xl text-[10.5px] cursor-pointer flex items-center justify-center space-x-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download receipt</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={confirmReleaseId !== null}
        title="Release Escrow Funds?"
        message="Are you sure you want to release these deposit funds? This automatically routes 95% of the locked escrow to the smallholder farmer's phone and 5% platform commission."
        onConfirm={() => {
          if (confirmReleaseId) {
            releaseEscrow(confirmReleaseId);
            setConfirmReleaseId(null);
          }
        }}
        onCancel={() => setConfirmReleaseId(null)}
      />
    </div>
  );
}
