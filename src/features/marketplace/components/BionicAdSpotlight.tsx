import React from 'react';
import { Sparkles, ShieldCheck, ArrowRight, Zap, Award, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { KineticGlassCard } from '../../../components/ui/kinetic-glass-card';
import { LiquidButton } from '../../../components/ui/liquid-glass';

interface BionicAdSpotlightProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export const BionicAdSpotlight: React.FC<BionicAdSpotlightProps> = ({
  title = 'Verified Harvest Direct Escrow Deal',
  subtitle = 'Lock in pre-order prices with 0% risk. Payment held securely in M-PESA escrow until physical delivery verification.',
  badge = 'VERIFIED SPOTLIGHT',
  ctaText = 'Explore Featured Batches',
  onCtaClick,
}) => {
  const expandedContent = (
    <div className="space-y-2 text-xs">
      <div className="flex items-center gap-2 pb-1.5 border-b border-white/10">
        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
        <h4 className="font-extrabold text-white text-xs">M-PESA Smart Escrow Protocol Details</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-semibold text-emerald-200">
        <div className="flex items-center gap-2 bg-black/40 p-2 rounded-xl border border-white/10">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>0% Transaction Risk Guarantee</span>
        </div>
        <div className="flex items-center gap-2 bg-black/40 p-2 rounded-xl border border-white/10">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>GPS Geofenced Verified Producer</span>
        </div>
      </div>
    </div>
  );

  const actions = (
    <div className="flex items-center justify-between gap-3 w-full">
      <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
        Direct Producer Link
      </span>
      <LiquidButton
        onClick={onCtaClick}
        variant="amber"
        className="!py-2.5 !px-5 !text-xs !font-black"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-4 h-4" />
      </LiquidButton>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full my-3"
    >
      <KineticGlassCard
        layout="horizontal"
        headerBadges={
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex items-center space-x-1.5 bg-emerald-600 text-white px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
              <span>{badge}</span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-300/60 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> M-PESA Escrow
            </span>
          </div>
        }
        title={
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center border border-emerald-300/60 shrink-0">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              {title}
            </h3>
          </div>
        }
        description={subtitle}
        specsSummary={
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-slate-800 dark:text-emerald-200">
            <div className="bg-emerald-50 dark:bg-slate-800 p-2 rounded-xl border border-emerald-200/60 flex items-center gap-2 shadow-xs">
              <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Instant M-PESA</span>
            </div>
            <div className="bg-emerald-50 dark:bg-slate-800 p-2 rounded-xl border border-emerald-200/60 flex items-center gap-2 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>GPS Geofence</span>
            </div>
          </div>
        }
        expandedContent={expandedContent}
        actions={actions}
      />
    </motion.div>
  );
};
