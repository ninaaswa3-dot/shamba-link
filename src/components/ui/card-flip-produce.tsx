import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Eye, Lock, ShieldCheck, QrCode } from "lucide-react";
import { cn } from "../../lib/utils";
import type { Listing, Profile } from "../../types";

export interface CardFlipProduceProps {
  listing: Listing;
  farmer: Profile;
  onOpenDetails: (listing: Listing) => void;
  onContact: (listing: Listing, farmer: Profile) => void;
  className?: string;
}

export function CardFlipProduce({
  listing,
  farmer,
  onOpenDetails,
  onContact,
  className,
}: CardFlipProduceProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  let coverUrl = listing.image_url;
  if (listing.image_url && listing.image_url.startsWith('[') && listing.image_url.endsWith(']')) {
    try {
      const parsed = JSON.parse(listing.image_url);
      coverUrl = parsed[0];
    } catch (e) {}
  }

  return (
    <div className={cn("w-full h-[420px] [perspective:1000px]", className)}>
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 w-full h-full rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-white/95 to-emerald-50/80 p-5 backdrop-blur-2xl shadow-xl flex flex-col justify-between dark:from-slate-900/90 dark:to-[#042417]/90 [backface-visibility:hidden]">
          <div>
            <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-4 bg-slate-950 group">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={listing.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-emerald-900 to-slate-900 flex items-center justify-center text-xs font-black text-emerald-400">
                  ShambaLink Organic Produce
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 border border-emerald-400/40 text-xs font-mono font-black text-emerald-300 shadow-md">
                KES {listing.price.toLocaleString()} / {listing.unit}
              </div>
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white font-bold bg-slate-950/80 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{farmer?.county || listing.county || 'Kenya'}</span>
              </div>
            </div>

            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-black text-slate-900 dark:text-white text-base truncate">
                {listing.title}
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-emerald-100/70 line-clamp-2 leading-relaxed font-medium">
              {listing.description || 'Fresh produce harvested directly from verified local smallholder.'}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between pt-3 border-t border-emerald-500/20 text-xs">
              <span className="font-bold text-slate-700 dark:text-emerald-200">{farmer?.full_name || 'Verified Farmer'}</span>
              <button
                onClick={() => setIsFlipped(true)}
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>View Provenance</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onOpenDetails(listing)}
                className="py-2.5 px-3 rounded-xl text-xs font-bold bg-white/70 dark:bg-slate-800/70 text-slate-900 dark:text-white border border-emerald-500/20 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-emerald-500" />
                <span>Inspect</span>
              </button>
              <button
                onClick={() => onContact(listing, farmer)}
                className="py-2.5 px-3 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Order Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* BACK SIDE (180 Flip Reveal) */}
        <div className="absolute inset-0 w-full h-full rounded-3xl border border-emerald-400/40 bg-gradient-to-br from-[#042417] to-slate-950 p-6 backdrop-blur-2xl shadow-2xl text-white flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-emerald-500/30">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-sm text-emerald-300">Escrow Provenance Log</span>
              </div>
              <button
                onClick={() => setIsFlipped(false)}
                className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer px-2 py-1 bg-white/10 rounded-lg"
              >
                Flip Back ↩
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="bg-black/50 p-3 rounded-xl border border-emerald-500/20">
                <span className="text-[10px] text-emerald-400 block font-sans font-bold uppercase mb-1">Contract Address</span>
                <span className="text-emerald-200 break-all text-[11px]">0x982f...shamba_escrow</span>
              </div>

              <div className="bg-black/50 p-3 rounded-xl border border-emerald-500/20">
                <span className="text-[10px] text-amber-400 block font-sans font-bold uppercase mb-1">M-PESA Settlement Lock</span>
                <span className="text-white text-xs font-sans font-bold">100% Payout Guaranteed on QR Scan</span>
              </div>

              <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-500/30 flex items-center justify-between text-sans text-xs">
                <span className="text-slate-300 font-medium">Quality Grade:</span>
                <span className="font-bold text-emerald-400">Class A Certified</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenDetails(listing)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Verify Contract Ledger</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
