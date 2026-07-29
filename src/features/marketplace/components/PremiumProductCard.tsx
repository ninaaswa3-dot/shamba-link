import React from 'react';
import { MapPin, Calendar, Eye, ShieldCheck, Tag, Sparkles, UserCheck, CheckCircle2, Lock } from 'lucide-react';
import { PriceSparkline } from './PriceSparkline';
import SiloFillMeter from '../../../components/SiloFillMeter';
import KindBadge from '../../../components/KindBadge';
import { Kind } from '../../../lib/catalog';
import { Listing, Profile } from '../../../types';
import { KineticGlassCard } from '../../../components/ui/kinetic-glass-card';
import { LiquidButton } from '../../../components/ui/liquid-glass';

import { EinGlassBadge } from '../../../components/ui/ein-glass';

interface PremiumProductCardProps {
  listing: Listing;
  farmer: Profile;
  onOpenDetails: (listing: Listing) => void;
  onStartReservation: (listing: Listing, farmer: Profile) => void;
  onContact: (listing: Listing, farmer: Profile) => void;
  onOpenFarmerProfile: (farmer: Profile) => void;
}

export const PremiumProductCard: React.FC<PremiumProductCardProps> = ({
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
    <div className="relative w-full h-56 bg-slate-900 group">
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-emerald-900 to-slate-900 flex items-center justify-center text-xs font-black text-emerald-400">
          ShambaLink Farm Produce
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/30" />

      {/* Top Badges */}
      <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 items-start z-10">
        <EinGlassBadge variant={isProject ? "amber" : "emerald"} className="font-extrabold uppercase tracking-wider text-[10px] shadow-lg">
          {isProject ? 'Pre-Order Project' : 'Immediate Harvest'}
        </EinGlassBadge>
        {kindVal && <KindBadge kind={kindVal as Kind} size="sm" variant="overlay" />}
      </div>

      {/* Hologram Price Capsule */}
      <div className="absolute top-3.5 right-3.5 z-10">
        <div className="px-3.5 py-1 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-emerald-400/40 text-xs font-mono font-extrabold text-white shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.2)]">
          KES {listing.price.toLocaleString()} <span className="text-[9px] font-sans font-bold text-emerald-300">/ {listing.unit}</span>
        </div>
      </div>

      {/* Location Footer */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-extrabold text-white bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 shadow-md z-10">
        <span className="flex items-center gap-1.5 truncate max-w-[60%]">
          <div className="w-4 h-4 rounded-md bg-emerald-500/20 flex items-center justify-center shrink-0">
            <MapPin className="w-3 h-3 text-emerald-400" />
          </div>
          <span className="truncate">{farmer?.county || listing.county || 'Kiambu'}</span>
        </span>
        <span className="flex items-center gap-1 text-[10px] font-mono shrink-0">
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
      className="flex items-center space-x-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border-[1.5px] border-emerald-200/50 dark:border-emerald-500/20 p-2 rounded-2xl cursor-pointer hover:bg-white/90 dark:hover:bg-slate-700 transition-all duration-300 shadow-[0_1px_4px_rgba(16,185,129,0.05)] hover:shadow-[0_4px_12px_rgba(16,185,129,0.1)]"
    >
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-xs font-black text-white shrink-0 shadow-sm">
        {farmer?.full_name?.charAt(0).toUpperCase() || 'F'}
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate block">
          {farmer?.full_name || 'Verified Farmer'}
        </span>
        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
          {farmer?.county || 'Kenya'} • {farmer?.verified_status ? 'Verified' : 'Seller'}
        </span>
      </div>
    </div>
  );

  // 3. SPECS SUMMARY
  const specsSummary = isProject ? (
    <div className="bg-emerald-50/70 dark:bg-emerald-950/50 backdrop-blur-sm rounded-2xl p-2 border-[1.5px] border-emerald-200/60 dark:border-emerald-500/30 space-y-1 text-[10px] shadow-[inset_0_1px_2px_rgba(16,185,129,0.06)]">
      <div className="flex justify-between items-center">
        <span className="text-slate-600 dark:text-slate-300 font-extrabold">Dep ({listing.deposit_percentage || 20}%):</span>
        <span className="font-extrabold font-mono text-emerald-900 dark:text-emerald-300">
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
    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-2xl p-2 border-[1.5px] border-emerald-200/50 dark:border-emerald-500/20 flex items-center justify-between px-3 shadow-[0_1px_4px_rgba(16,185,129,0.05)]">
      <span className="text-[10px] text-slate-500 font-bold">Stock:</span>
      <span className="text-xs font-extrabold text-emerald-950 dark:text-emerald-400 font-mono">{listing.quantity} {listing.unit}</span>
    </div>
  );

  // 4. EXPANDABLE CONTENT
  const expandedContent = (
    <div className="space-y-2 text-xs">
      <div className="flex items-center gap-1.5 pb-1 border-b border-white/10">
        <Lock className="w-3.5 h-3.5 text-amber-400" />
        <h4 className="font-extrabold text-white text-xs">M-PESA Smart Escrow Terms</h4>
      </div>
      <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
        Payment held securely in M-PESA escrow until physical delivery verification and QR scan.
      </p>
    </div>
  );

  // 5. ACTION TRIGGERS
  const actions = (
    <div className="grid grid-cols-2 gap-2.5 w-full">
      <button
        onClick={() => onOpenDetails(listing)}
        className="py-2.5 px-3 rounded-2xl text-xs font-bold bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-slate-800 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700 border-[1.5px] border-emerald-200/50 dark:border-slate-700 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_2px_8px_rgba(16,185,129,0.06)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.12)] hover:scale-[1.02] active:scale-[0.97]"
      >
        <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
        <span>Inspect</span>
      </button>

      {isProject ? (
        <button
          onClick={() => onStartReservation(listing, farmer)}
          className="py-2.5 px-3 rounded-2xl text-xs font-black bg-gradient-to-r from-amber-500/90 to-amber-400/90 backdrop-blur-md text-slate-950 hover:from-amber-400 hover:to-amber-300 border-[1.5px] border-amber-300/60 shadow-[0_4px_16px_rgba(245,158,11,0.25)] hover:shadow-[0_6px_24px_rgba(245,158,11,0.4)] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.97]"
        >
          <Tag className="w-3.5 h-3.5" />
          <span>Book Slot</span>
        </button>
      ) : (
        <button
          onClick={() => onContact(listing, farmer)}
          className="py-2.5 px-3 rounded-2xl text-xs font-black bg-gradient-to-r from-emerald-600/90 to-teal-600/90 backdrop-blur-md text-white hover:from-emerald-500 hover:to-teal-500 border-[1.5px] border-emerald-400/40 shadow-[0_4px_16px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_24px_rgba(16,185,129,0.5)] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.97]"
        >
          <span>Contact</span>
        </button>
      )}
    </div>
  );

  return (
    <KineticGlassCard
      layout="vertical"
      media={mediaContent}
      title={
        <div className="flex items-start justify-between gap-2 w-full">
          <h3 
            onClick={() => onOpenDetails(listing)}
            className="font-black text-slate-950 dark:text-white text-base line-clamp-1 group-hover:text-emerald-700 transition-colors cursor-pointer tracking-tight"
          >
            {listing.title}
          </h3>
          <PriceSparkline price={listing.price} />
        </div>
      }
      description={listing.description || 'Fresh produce harvested directly from local verified producer.'}
      producerChip={producerChip}
      specsSummary={specsSummary}
      expandedContent={expandedContent}
      actions={actions}
    />
  );
};
