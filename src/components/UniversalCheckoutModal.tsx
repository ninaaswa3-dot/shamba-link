import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ShieldCheck, CreditCard, Smartphone, Truck, CheckCircle2, 
  ArrowRight, Lock, MapPin, Sparkles, AlertCircle, RefreshCw 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { KENYA_COUNTIES } from '../utils/counties';

export const UniversalCheckoutModal: React.FC = () => {
  const navigate = useNavigate();
  const checkoutListing = useAppStore((state) => state.checkoutListing);
  const setCheckoutListing = useAppStore((state) => state.setCheckoutListing);
  const createEscrowOrderFromCheckout = useAppStore((state) => state.createEscrowOrderFromCheckout);
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);

  if (!checkoutListing) return null;

  const farmer = profiles.find((p) => p.id === checkoutListing.farmer_id) || {
    id: checkoutListing.farmer_id || 'farmer-1',
    full_name: 'Mama Beatrice',
    county: checkoutListing.county || 'Kiambu',
    phone_number: '0712345678',
    verified_status: true
  };

  const isProject = checkoutListing.listing_type === 'project';
  const defaultDepositPct = checkoutListing.deposit_percentage || (isProject ? 20 : 100);

  const [quantity, setQuantity] = useState<number>(Math.min(checkoutListing.quantity, 10));
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'crypto'>('mpesa');
  const [phone, setPhone] = useState<string>('0712345678');
  const [county, setCounty] = useState<string>(checkoutListing.county || 'Nairobi');
  const [step, setStep] = useState<'details' | 'confirm' | 'processing' | 'success'>('details');
  const [createdEscrowId, setCreatedEscrowId] = useState<string | null>(null);

  const unitPrice = checkoutListing.price;
  const totalPrice = unitPrice * quantity;
  const depositAmount = Math.round((totalPrice * defaultDepositPct) / 100);
  const remainingBalance = totalPrice - depositAmount;

  const handleProceedToPayment = () => {
    setStep('confirm');
  };

  const handleExecutePayment = () => {
    setStep('processing');

    setTimeout(() => {
      const createdEscrow = createEscrowOrderFromCheckout({
        listing: checkoutListing,
        quantity,
        totalAmount: totalPrice,
        depositAmount,
        buyerPhone: phone,
        paymentMethod,
        deliveryCounty: county
      });

      setCreatedEscrowId(createdEscrow.id);
      setStep('success');
    }, 2200);
  };

  const handleClose = () => {
    setCheckoutListing(null);
    setStep('details');
  };

  const handleJumpToFleet = () => {
    setCrossTabContext({
      mapLocation: {
        latitude: checkoutListing.latitude || -1.15,
        longitude: checkoutListing.longitude || 36.85,
        title: checkoutListing.title,
        subtitle: `Escrow Order #${createdEscrowId}`
      },
      escrowId: createdEscrowId || undefined
    });
    handleClose();
    navigate('/platform/logistics/fleet');
  };

  const handleJumpToEscrow = () => {
    setCrossTabContext({
      escrowId: createdEscrowId || undefined
    });
    handleClose();
    navigate('/platform/wallet');
  };

  const handleJumpToChat = () => {
    setCrossTabContext({
      listingId: checkoutListing.id,
      farmerId: farmer.id
    });
    handleClose();
    navigate('/platform/farmer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-40"
      />

      {/* Main Modal Window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative z-50 w-full max-w-xl bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-emerald-500/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-3.5 z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
              <ShieldCheck className="w-7 h-7 text-emerald-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest bg-emerald-950/40 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-400/30">
                  Universal Escrow
                </span>
                <span className="text-[11px] font-semibold text-emerald-100">
                  Safeguard Protected
                </span>
              </div>
              <h3 className="text-xl font-black text-white tracking-tight mt-0.5">
                {checkoutListing.title}
              </h3>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar">
          {step === 'details' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Product & Seller Quick Summary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {checkoutListing.image_url && (
                    <img 
                      src={checkoutListing.image_url} 
                      alt={checkoutListing.title} 
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-white/10 shadow-sm"
                    />
                  )}
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
                      Farmer: <strong className="text-slate-800 dark:text-slate-200">{farmer.full_name}</strong> ({farmer.county})
                    </span>
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                      KES {checkoutListing.price.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ {checkoutListing.unit}</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Available</span>
                  <span className="text-sm font-black text-slate-700 dark:text-slate-300">
                    {checkoutListing.quantity} {checkoutListing.unit}
                  </span>
                </div>
              </div>

              {/* Order Quantity Selector */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Select Order Quantity ({checkoutListing.unit})
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 text-slate-700 dark:text-slate-200 font-black text-lg transition-all"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={checkoutListing.quantity}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(checkoutListing.quantity, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="flex-1 text-center py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl font-black text-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                  <button
                    onClick={() => setQuantity((q) => Math.min(checkoutListing.quantity, q + 1))}
                    className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 text-slate-700 dark:text-slate-200 font-black text-lg transition-all"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Delivery County */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  Delivery County Destination
                </label>
                <select
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c} value={c}>{c} County</option>
                  ))}
                </select>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Select Escrow Payment Provider
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mpesa')}
                    className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'mpesa'
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 shadow-md'
                        : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      MP
                    </div>
                    <div>
                      <span className="font-extrabold text-sm block leading-none">M-PESA STK</span>
                      <span className="text-[10px] opacity-75 mt-0.5 block">Direct Mobile Push</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'crypto'
                        ? 'border-teal-500 bg-teal-500/10 text-teal-900 dark:text-teal-200 shadow-md'
                        : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                      ALGO
                    </div>
                    <div>
                      <span className="font-extrabold text-sm block leading-none">Smart Ledger</span>
                      <span className="text-[10px] opacity-75 mt-0.5 block">Algorand Escrow</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Price Calculation Card */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-500/20 space-y-2.5">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <span>Subtotal ({quantity} x KES {unitPrice.toLocaleString()}):</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">KES {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                  <span>Escrow Lock Deposit ({defaultDepositPct}%):</span>
                  <span>KES {depositAmount.toLocaleString()}</span>
                </div>
                {remainingBalance > 0 && (
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Balance payable on delivery inspection:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">KES {remainingBalance.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-emerald-200/60 dark:border-emerald-500/30 pt-2 flex justify-between items-center">
                  <span className="text-xs font-black uppercase text-slate-800 dark:text-white">Amount Due Now</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                    KES {depositAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleProceedToPayment}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-base py-3.5 rounded-2xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
              >
                <span>Proceed to Lock Escrow</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 'confirm' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                  {paymentMethod === 'mpesa' ? <Smartphone className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
                </div>
                <h4 className="text-lg font-black text-slate-900 dark:text-white">
                  Confirm {paymentMethod === 'mpesa' ? 'M-PESA Express STK Push' : 'Algorand Smart Contract'}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {paymentMethod === 'mpesa'
                    ? `An STK PIN prompt will be sent to ${phone} to lock KES ${depositAmount.toLocaleString()} into ShambaLink Escrow.`
                    : `Your Algorand wallet will sign an escrow contract for ${depositAmount.toLocaleString()} ALGO-Equivalent.`}
                </p>
              </div>

              {paymentMethod === 'mpesa' && (
                <div className="space-y-2 max-w-sm mx-auto">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    M-PESA Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0712345678"
                    className="w-full py-2.5 px-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl text-center font-bold text-slate-900 dark:text-white text-base focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="w-1/3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm py-3.5 rounded-2xl hover:bg-slate-200 transition-all"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleExecutePayment}
                  className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Authorize & Lock Deposit</span>
                  <ShieldCheck className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-200 dark:border-emerald-950 animate-ping opacity-75" />
                <div className="relative w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-xl">
                  <RefreshCw className="w-9 h-9 animate-spin" />
                </div>
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">
                  Securing Escrow Funds...
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                  Communicating withSafeguard node, locking deposit into multi-sig smart escrow...
                </p>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[11px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full">
                  Escrow Contract Locked
                </span>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white mt-2">
                  Order Successfully Placed!
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  KES {depositAmount.toLocaleString()} deposit is securely locked in escrow. The seller ({farmer.full_name}) and logistics hub have been notified.
                </p>
              </div>

              {/* Cross-Tab Jump Buttons */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-black text-slate-400 uppercase tracking-wider text-left pl-1">
                  Connected Tab Actions
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={handleJumpToFleet}
                    className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-500/20 hover:bg-emerald-100 transition-all text-left flex flex-col justify-between group"
                  >
                    <Truck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 block">Fleet Logistics</span>
                      <span className="text-[10px] text-slate-500 block">Track Dispatch</span>
                    </div>
                  </button>

                  <button
                    onClick={handleJumpToEscrow}
                    className="p-3.5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-500/20 hover:bg-teal-100 transition-all text-left flex flex-col justify-between group"
                  >
                    <Lock className="w-5 h-5 text-teal-600 dark:text-teal-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 block">Escrow Ledger</span>
                      <span className="text-[10px] text-slate-500 block">View Contract</span>
                    </div>
                  </button>

                  <button
                    onClick={handleJumpToChat}
                    className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 hover:bg-slate-200 transition-all text-left flex flex-col justify-between group"
                  >
                    <Sparkles className="w-5 h-5 text-slate-600 dark:text-slate-300 mb-2 group-hover:scale-110 transition-transform" />
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 block">Farmer Chat</span>
                      <span className="text-[10px] text-slate-500 block">Discuss Delivery</span>
                    </div>
                  </button>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-sm py-3 rounded-2xl transition-all"
              >
                Close & Return to Platform
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
