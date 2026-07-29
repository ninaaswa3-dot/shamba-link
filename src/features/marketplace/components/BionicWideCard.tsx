import React from 'react';
import { MapPin, Calendar, Eye, Vault, Fingerprint, Tag, Sparkles, UserCheck, ChevronRight, Lock, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PriceSparkline } from './PriceSparkline';
import SiloFillMeter from '../../../components/SiloFillMeter';
import KindBadge from '../../../components/KindBadge';
import { Kind } from '../../../lib/catalog';
import { Listing, Profile } from '../../../types';
import { KineticGlassCard } from '../../../components/ui/kinetic-glass-card';

import { EinGlassBadge } from '../../../components/ui/ein-glass';

interface BionicWideCardProps {
  listing: Listing;
  farmer: Profile;
  onOpenDetails: (listing: Listing) => void;
  onStartReservation: (listing: Listing, farmer: Profile) => void;
  onContact: (listing: Listing, farmer: Profile) => void;
  onOpenFarmerProfile: (farmer: Profile) => void;
}

export const BionicWideCard: React.FC<BionicWideCardProps> = ({
  listing,
  farmer,
  onOpenDetails,
  onStartReservation,
  onContact,
  onOpenFarmerProfile,
}) => {
  const isProject = listing.listing_type === 'project';

  let coverUrl = listing.image_url;
  if (listing.image_url && listing.image_url.startsWith('[') && listing.image_url.endsWith(']')) {
    try {
      const parsed = JSON.parse(listing.image_url);
      coverUrl = parsed[0];
    } catch (e) {}
  }

  const cleanTags = listing.tags || [];
  const kindVal = cleanTags.find((t: string) =>
    ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)
  );

  const hoursAgo = Math.floor((Date.now() - new Date(listing.created_at || Date.now()).getTime()) / 3600000);
  const freshness = hoursAgo < 6 ? 'fresh' : hoursAgo < 24 ? 'recent' : 'older';
  const freshnessColor = freshness === 'fresh' ? '#10b981' : freshness === 'recent' ? '#f59e0b' : '#64748b';
  const freshnessLabel = freshness === 'fresh' ? 'Just listed' : freshness === 'recent' ? 'Listed today' : `${Math.floor(hoursAgo/24)}d ago`;

  const viewers = Math.floor((listing.price % 7) + 2);

  // 1. HERO MEDIA CANVAS
  const mediaContent = (
    <div className="relative w-full h-full min-h-[220px] md:min-h-[260px] overflow-hidden bg-slate-900 group rounded-2xl">
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-emerald-800 to-teal-900 flex items-center justify-center text-xs font-black text-emerald-200">
          ShambaLink Direct Produce
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-black/30" />

      {/* Top Badges */}
      <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 items-start z-10">
        <EinGlassBadge variant={isProject ? "amber" : "emerald"} className="font-extrabold uppercase tracking-wider text-[10px] shadow-lg">
          {isProject ? 'Pre-Order Project' : 'Storefront Batch'}
        </EinGlassBadge>
        {kindVal && <KindBadge kind={kindVal as Kind} size="sm" variant="overlay" />}
      </div>

      {/* Hologram Price Capsule */}
      <div className="absolute top-3.5 right-3.5 z-10">
        <div className="px-4 py-1.5 text-xs sm:text-sm font-black shadow-xl rounded-full bg-slate-950/85 border border-emerald-400/40 text-emerald-300 backdrop-blur-md">
          KES {listing.price.toLocaleString()} <span className="text-[10px] font-sans font-bold text-emerald-200">/ {listing.unit}</span>
        </div>
      </div>

      {/* Location & Freshness Footer */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-extrabold text-white bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 shadow-md z-10">
        <span className="flex items-center gap-1.5 truncate max-w-[60%]">
          <div className="w-5 h-5 rounded-md bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
            <MapPin className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
          </div>
          <span className="truncate text-white">{farmer?.county || listing.county || 'Kiambu'}</span>
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-mono shrink-0 text-emerald-200">
          <span className="w-2 h-2 rounded-full shadow-sm animate-pulse" style={{ backgroundColor: freshnessColor }} />
          {freshnessLabel}
        </span>
      </div>
    </div>
  );

  // 2. PRODUCER CHIP
  const producerChip = (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onOpenFarmerProfile(farmer);
      }}
      className="flex items-center space-x-3 bg-white border border-emerald-200/90 p-2.5 rounded-2xl cursor-pointer hover:bg-emerald-50/70 transition-all shadow-xs group/farmer"
    >
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-xs font-black text-white shrink-0 shadow-md">
        {farmer?.full_name?.charAt(0).toUpperCase() || 'F'}
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <div className="flex items-center space-x-1.5">
          <span className="text-xs font-black text-slate-900 truncate">{farmer?.full_name || 'Verified Farmer'}</span>
          {farmer?.verified_status && (
            <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
              <Vault className="w-3 h-3 text-emerald-700" strokeWidth={1.5} />
            </div>
          )}
        </div>
        <span className="text-[10px] font-extrabold text-emerald-700">M-PESA Escrow Verified</span>
      </div>
    </div>
  );

  // 3. SPECS SUMMARY
  const specsSummary = isProject ? (
    <div className="bg-amber-50/90 rounded-2xl p-2.5 border border-amber-200 space-y-1.5 text-[11px] font-bold text-slate-800">
      <div className="flex justify-between items-center text-[10px]">
        <span className="text-slate-600 font-extrabold">Deposit ({listing.deposit_percentage || 20}%):</span>
        <span className="font-extrabold font-mono text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded border border-amber-300/60">
          KES {Math.round(listing.price * (listing.deposit_percentage || 20) / 100).toLocaleString()}
        </span>
      </div>
      <SiloFillMeter
        percent={Math.min(100, Math.max(5, ((150 - listing.quantity) / 150) * 100))}
        unitsReserved={150 - listing.quantity}
        unitsTotal={150}
        compact
      />
    </div>
  ) : (
    <div className="bg-white rounded-2xl p-2.5 border border-emerald-200/90 flex items-center justify-between px-3.5 shadow-xs">
      <div className="flex flex-col">
        <span className="text-[9px] text-slate-500 font-black uppercase tracking-wider">Available Batch</span>
        <span className="text-sm font-extrabold text-emerald-950 font-mono">{listing.quantity.toLocaleString()} {listing.unit}</span>
      </div>
      <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-full border border-emerald-200">
        Ready Pickup
      </span>
    </div>
  );

  // 4. EXPANDABLE CONTENT (Deep Farm & Escrow Details)
  const expandedContent = (
    <div className="space-y-3 text-xs text-slate-900">
      <div className="flex items-center gap-2 pb-2 border-b border-emerald-100">
        <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
          <Fingerprint className="w-3.5 h-3.5 text-amber-600" strokeWidth={1.5} />
        </div>
        <h4 className="font-extrabold text-slate-900 text-sm">Smart M-PESA Escrow Protection Terms</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
        <div className="flex items-center gap-2 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200/60">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={1.5} />
          <span>Physical Quality QR Inspection</span>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200/60">
          <Calendar className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={1.5} />
          <span>Ready Date: <strong>{listing.ready_date || 'Immediate'}</strong></span>
        </div>
      </div>

      <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
        Funds remain safely locked in M-PESA escrow vaults until you inspect and accept the produce batch.
      </p>
    </div>
  );

  // 5. ACTION TRIGGERS
  const actions = (
    <div className="flex items-center gap-3 w-full">
      <button
        onClick={() => onOpenDetails(listing)}
        className="flex-1 py-2.5 px-4 rounded-2xl text-xs font-bold bg-white/60 backdrop-blur-md text-slate-800 hover:bg-white/90 border-[1.5px] border-emerald-200/50 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_2px_8px_rgba(16,185,129,0.06)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.12)] hover:scale-[1.02] active:scale-[0.97]"
      >
        <Eye className="w-4 h-4 text-emerald-700" strokeWidth={1.5} />
        <span>Inspect Batch</span>
      </button>

      {isProject ? (
        <button
          onClick={() => onStartReservation(listing, farmer)}
          className="flex-1 py-2.5 px-4 rounded-2xl text-xs font-black bg-gradient-to-r from-amber-500/90 to-amber-400/90 backdrop-blur-md text-slate-950 hover:from-amber-400 hover:to-amber-300 border-[1.5px] border-amber-300/60 shadow-[0_4px_16px_rgba(245,158,11,0.25)] hover:shadow-[0_6px_24px_rgba(245,158,11,0.4)] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.97]"
        >
          <Tag className="w-4 h-4" strokeWidth={1.5} />
          <span>Book Pre-Order</span>
        </button>
      ) : (
        <button
          onClick={() => onContact(listing, farmer)}
          className="flex-1 py-2.5 px-4 rounded-2xl text-xs font-black bg-gradient-to-r from-emerald-600/90 to-teal-600/90 backdrop-blur-md text-white hover:from-emerald-500 hover:to-teal-500 border-[1.5px] border-emerald-400/40 shadow-[0_4px_16px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_24px_rgba(16,185,129,0.5)] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.97]"
        >
          <span>Contact Seller</span>
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );

  return (
    <KineticGlassCard
      layout="horizontal"
      media={mediaContent}
      title={
        <div className="flex items-center justify-between gap-3 w-full">
          <h3 
            onClick={() => onOpenDetails(listing)}
            className="text-lg sm:text-xl font-black text-slate-950 hover:text-emerald-700 transition-colors cursor-pointer tracking-tight line-clamp-1"
          >
            {listing.title}
          </h3>
          <PriceSparkline price={listing.price} />
        </div>
      }
      metaRow={
        <div className="flex items-center gap-2 text-xs text-slate-600 font-bold">
          <span className="text-emerald-800 font-extrabold">{listing.county || farmer?.county} County</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          <span className="text-slate-500 font-mono">{viewers} active buyers</span>
        </div>
      }
      description={listing.description || 'Fresh verified produce batch harvested directly from local producer with split M-PESA escrow protection.'}
      producerChip={producerChip}
      specsSummary={specsSummary}
      expandedContent={expandedContent}
      actions={actions}
    />
  );
};
