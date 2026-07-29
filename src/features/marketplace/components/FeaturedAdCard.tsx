import React from 'react';
import { Sparkles, ShieldCheck, ArrowRight, Zap, Award, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { KineticGlassCard } from '../../../components/ui/kinetic-glass-card';
import { LiquidButton } from '../../../components/ui/liquid-glass';

interface FeaturedAdCardProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export const FeaturedAdCard: React.FC<FeaturedAdCardProps> = ({
  title = 'Verified Harvest Direct Escrow Deal',
  subtitle = 'Lock in pre-order prices with 0% risk. Payment held securely in M-PESA escrow until physical delivery verification.',
  badge = 'VERIFIED SPOTLIGHT',
  ctaText = 'Explore Featured Batches',
  onCtaClick,
}) => {
  const expandedContent = (
    <div className="space-y-2 text-xs">
      <div className="flex items-center gap-1.5 pb-1 border-b border-white/10">
        <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <h4 className="font-extrabold text-white text-xs">Smart Escrow Protection</h4>
      </div>
      <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
        Funds released to farmer only upon QR delivery confirmation.
      </p>
    </div>
  );

  const actions = (
    <div className="flex items-center justify-between w-full">
      <span className="text-[10px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
        Direct Producer Link
      </span>
      <LiquidButton
        onClick={onCtaClick}
        variant="amber"
        className="!py-2 !px-4 !text-xs !font-extrabold"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </LiquidButton>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full my-2"
    >
      <KineticGlassCard
        layout="vertical"
        headerBadges={
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3 h-3 text-amber-300 animate-spin-slow" />
              <span>{badge}</span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-300/60 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
              <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> 100% Escrow
            </span>
          </div>
        }
        title={
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center border border-emerald-300/60 shrink-0">
              <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight">
              {title}
            </h3>
          </div>
        }
        description={subtitle}
        specsSummary={
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-extrabold text-slate-800 dark:text-emerald-200">
            <div className="bg-emerald-50 dark:bg-slate-800 p-1.5 rounded-xl border border-emerald-200/60 flex items-center gap-1.5 shadow-xs">
              <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Instant M-PESA</span>
            </div>
            <div className="bg-emerald-50 dark:bg-slate-800 p-1.5 rounded-xl border border-emerald-200/60 flex items-center gap-1.5 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>GPS Verified</span>
            </div>
          </div>
        }
        expandedContent={expandedContent}
        actions={actions}
      />
    </motion.div>
  );
};
