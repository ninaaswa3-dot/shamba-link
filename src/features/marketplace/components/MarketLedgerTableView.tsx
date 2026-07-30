import React from 'react';
import { motion } from 'motion/react';
import { Eye, MapPin, Vault, Tag, ChevronRight, CheckCircle2, ShieldCheck, ArrowUpDown } from 'lucide-react';
import KindBadge from '../../../components/KindBadge';
import { PriceSparkline } from './PriceSparkline';
import SiloFillMeter from '../../../components/SiloFillMeter';
import type { Kind } from '../../../lib/catalog';
import type { Listing, Profile } from '../../../types';

import { EinGlassBadge } from '../../../components/ui/ein-glass';

interface MarketLedgerTableViewProps {
  listings: Listing[];
  profiles: Profile[];
  onOpenDetails: (listing: Listing) => void;
  onStartReservation: (listing: Listing, farmer: Profile) => void;
  onContact: (listing: Listing, farmer: Profile) => void;
  onOpenFarmerProfile: (farmer: Profile) => void;
}

export const MarketLedgerTableView: React.FC<MarketLedgerTableViewProps> = ({
  listings,
  profiles,
  onOpenDetails,
  onStartReservation,
  onContact,
  onOpenFarmerProfile,
}) => {
  return (
    <div className="w-full overflow-hidden rounded-3xl border border-emerald-200/60 bg-white/92 backdrop-blur-md shadow-[0_12px_36px_-6px_rgba(15,23,42,0.06),0_4px_12px_rgba(16,185,129,0.08)] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent z-10" />
      <div className="overflow-x-auto custom-scrollbar relative z-20">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-gradient-to-r from-emerald-50/90 via-white/95 to-emerald-50/90 backdrop-blur-sm text-slate-900 text-xs font-mono font-bold uppercase tracking-wider border-b border-emerald-200/60">
              <th className="py-4 px-5">Produce Batch</th>
              <th className="py-4 px-4">Producer &amp; Location</th>
              <th className="py-4 px-4">Price / Unit</th>
              <th className="py-4 px-4">Available Tonnage</th>
              <th className="py-4 px-4">Escrow Status</th>
              <th className="py-4 px-4">Ready Date</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100 dark:divide-slate-800 text-xs sm:text-sm font-medium">
            {listings.map((listing, idx) => {
              const farmer = profiles.find((p) => p.id === listing.farmer_id) || {
                id: listing.farmer_id,
                full_name: 'Verified Farmer',
                county: listing.county || 'Kiambu',
                role: 'farmer' as const,
                verified_status: true,
                phone_number: '254700000000',
                created_at: new Date().toISOString(),
              };

              const isProject = listing.listing_type === 'project';
              const cleanTags = listing.tags || [];
              const kindVal = cleanTags.find((t: string) =>
                ['animal', 'animal_product', 'vegetable', 'fruit', 'grain', 'herb_spice', 'other'].includes(t)
              );

              return (
                <motion.tr
                  key={listing.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="hover:bg-emerald-50/50 transition-colors duration-200 group cursor-pointer"
                  onClick={() => onOpenDetails(listing)}
                >
                  {/* Produce Batch */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-emerald-200">
                        {listing.image_url ? (
                          <img
                            src={listing.image_url.startsWith('[') ? JSON.parse(listing.image_url)[0] : listing.image_url}
                            alt={listing.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        ) : (
                          <div className="w-full h-full bg-emerald-700 flex items-center justify-center text-[10px] text-white font-black">
                            SL
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-extrabold text-slate-950 dark:text-white truncate group-hover:text-emerald-700 transition-colors">
                          {listing.title}
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                            isProject ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          }`}>
                            {isProject ? 'Pre-Order' : 'Storefront'}
                          </span>
                          {kindVal && <KindBadge kind={kindVal as Kind} size="sm" />}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Producer & Location */}
                  <td className="py-4 px-4">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFarmerProfile(farmer);
                      }}
                      className="flex flex-col hover:underline cursor-pointer"
                    >
                      <span className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1">
                        {farmer.full_name}
                        {farmer.verified_status && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-600" />
                        {listing.county || farmer.county || 'Kenya'}
                      </span>
                    </div>
                  </td>

                  {/* Price / Unit */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="font-mono font-extrabold text-emerald-950 dark:text-emerald-300 text-sm">
                        KES {listing.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-500 font-extrabold">per {listing.unit}</span>
                    </div>
                  </td>

                  {/* Available Tonnage */}
                  <td className="py-4 px-4 min-w-[140px]">
                    {isProject ? (
                      <SiloFillMeter
                        percent={Math.min(100, Math.max(5, ((150 - listing.quantity) / 150) * 100))}
                        unitsReserved={150 - listing.quantity}
                        unitsTotal={150}
                        compact
                      />
                    ) : (
                      <div className="flex flex-col">
                        <span className="font-mono font-extrabold text-slate-900 dark:text-white">
                          {listing.quantity.toLocaleString()} {listing.unit}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-extrabold">Ready Tonnage</span>
                      </div>
                    )}
                  </td>

                  {/* Escrow Status */}
                  <td className="py-4 px-4">
                    <EinGlassBadge variant="emerald" className="text-[11px] font-bold shadow-sm">
                      <Vault className="w-3 h-3 text-emerald-300" />
                      <span>M-PESA Protected</span>
                    </EinGlassBadge>
                  </td>

                  {/* Ready Date */}
                  <td className="py-4 px-4 font-mono text-slate-600 dark:text-slate-400 text-xs">
                    {listing.ready_date || 'Immediate'}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onOpenDetails(listing)}
                        className="p-2 rounded-xl bg-white/60 backdrop-blur-md hover:bg-white/90 text-slate-700 border border-emerald-200/50 shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        title="Inspect Batch"
                      >
                        <Eye className="w-4 h-4 text-emerald-700" />
                      </button>
                      {isProject ? (
                        <button
                          onClick={() => onStartReservation(listing, farmer)}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500/90 to-amber-400/90 text-slate-950 hover:from-amber-400 hover:to-amber-300 border border-amber-300/60 shadow-[0_2px_10px_rgba(245,158,11,0.25)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          Book Slot
                        </button>
                      ) : (
                        <button
                          onClick={() => onContact(listing, farmer)}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600/90 to-teal-600/90 text-white hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 shadow-[0_2px_10px_rgba(16,185,129,0.25)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          Contact
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
