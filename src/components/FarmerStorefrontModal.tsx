import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, MapPin, Phone, Star, Sprout, ShoppingBag, X, MessageSquare, Shield, CheckCircle2 
} from 'lucide-react';
import type { Profile, Listing } from '../types';
import KindBadge from './KindBadge';
import type { Kind } from '../lib/catalog';

interface FarmerStorefrontModalProps {
  farmer: Profile;
  listings: Listing[];
  isOpen: boolean;
  onClose: () => void;
  onSelectListing: (listing: Listing) => void;
  onContact: (farmer: Profile) => void;
}

export const FarmerStorefrontModal: React.FC<FarmerStorefrontModalProps> = ({
  farmer,
  listings,
  isOpen,
  onClose,
  onSelectListing,
  onContact,
}) => {
  if (!isOpen) return null;

  const farmerListings = listings.filter((l) => l.farmer_id === farmer.id && (l.status === 'active' || l.status === 'pending_payment'));

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto font-sans">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="agri-glass-card rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl relative text-slate-900"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-emerald-100/60 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Storefront Hero Header */}
        <div className="relative bg-gradient-to-br from-emerald-800 via-teal-800 to-slate-900 p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 z-10 relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-500 p-1 shadow-xl shrink-0">
              <div className="w-full h-full rounded-[22px] bg-white text-emerald-800 flex items-center justify-center font-display font-black text-3xl shadow-inner">
                {farmer.full_name.charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-display font-bold text-white tracking-tight">{farmer.full_name}</h2>
                {farmer.verified_status ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-500/30 border border-emerald-300/40 text-emerald-200 px-3 py-1 rounded-full text-xs font-mono font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Verified Producer
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-white/10 text-emerald-100 px-3 py-1 rounded-full text-xs font-medium">
                    Community Farmer
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-100/90 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-300" /> {farmer.county} County
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-300" /> {farmer.phone_number}
                </span>
                <span className="flex items-center gap-1 text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-300" /> 4.9 (48 trades)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Storefront Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          
          {/* Trust Guarantee Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-center">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-800 block">Verified Location</span>
              <span className="text-[9px] text-slate-500 font-mono block">GPS Pin Validated</span>
            </div>
            <div className="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-800 block">M-PESA Safeguard</span>
              <span className="text-[9px] text-slate-500 font-mono block">Escrow Protected</span>
            </div>
            <div className="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-center">
              <Sprout className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-800 block">Direct Produce</span>
              <span className="text-[9px] text-slate-500 font-mono block">Zero Middleman</span>
            </div>
          </div>

          {/* Active Listings Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-600" /> Active Farm Batches ({farmerListings.length})
              </h3>
            </div>

            {farmerListings.length === 0 ? (
              <div className="text-center py-8 text-slate-500 space-y-2">
                <Sprout className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-700">No active stock listings right now.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {farmerListings.map((listing) => {
                  const primaryTag = (listing.tags && listing.tags[0]) as Kind || 'vegetable';

                  return (
                    <div
                      key={listing.id}
                      onClick={() => {
                        onClose();
                        onSelectListing(listing);
                      }}
                      className="ledger-card p-3 rounded-2xl flex items-center gap-3 hover:border-emerald-500 cursor-pointer transition-all group"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        <img src={listing.image_url} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <div className="space-y-1 flex-1 min-w-0">
                        <KindBadge kind={primaryTag} variant="soft" size="sm" />
                        <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-emerald-700 transition-colors">
                          {listing.title}
                        </h4>
                        <span className="price-tag text-[10px]">
                          KES {listing.price}/{listing.unit}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Direct Action Footer */}
          <div className="pt-4 border-t border-emerald-100 flex items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onContact(farmer);
              }}
              className="w-full glass-glow-button py-3 rounded-xl text-xs font-bold flex justify-center items-center gap-2 cursor-pointer shadow-md min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4 text-white" /> Direct Message Producer
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default FarmerStorefrontModal;
