import React from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { FreshButton } from '../../../core/design-system/fresh/FreshButton';
import { ArrowRight, Leaf, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const DashboardHero: React.FC = () => {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const farmerProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  
  // Guaranteed 4K high-definition authentic agriculture background photo
  const HERO_FARM_PHOTO = "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=90";
  const FALLBACK_FARM_PHOTO = "https://images.unsplash.com/photo-1595844730298-b960fad973d4?auto=format&fit=crop&w=2000&q=90";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full min-h-[380px] sm:min-h-[420px] rounded-[2.5rem] overflow-hidden mb-10 border border-emerald-200/90 shadow-2xl group agri-glass-card flex items-center p-6 sm:p-10"
    >
      {/* Full-Bleed 4K HD Background Image */}
      <img 
        src={HERO_FARM_PHOTO} 
        alt="Kenyan agricultural landscape" 
        onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_FARM_PHOTO; }}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
      />

      {/* Advanced Gradient Masking Overlay Layer */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a1b]/90 via-[#0d2a1b]/70 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a1b]/80 via-transparent to-transparent z-10" />

      {/* Ambient Green Mesh Glow Overlay */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none z-10" />

      {/* Content Layout floating over full image with frosted glass panel */}
      <div className="relative z-20 h-full flex flex-col justify-center max-w-2xl">
        <div className="p-6 sm:p-10 rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/30 shadow-2xl space-y-5">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-extrabold text-xs tracking-wider uppercase backdrop-blur-md shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ShambaLink Verified Farmer</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md"
          >
            Karibu, {farmerProfile?.full_name?.split(' ')[0] || 'Mkulima'}!
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-emerald-50/95 text-base sm:text-lg font-medium leading-relaxed drop-shadow-sm"
          >
            Your digital farm is looking incredibly vibrant today. Monitor your produce listings, track fleet logistics, and connect directly with verified Kenyan produce buyers.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <FreshButton size="lg" className="glass-glow-button text-white font-extrabold rounded-xl px-8 py-4 flex items-center gap-2 shadow-xl shadow-emerald-500/30">
              Access Marketplace <ArrowRight className="w-5 h-5" />
            </FreshButton>
            <button className="text-white hover:text-emerald-200 font-bold transition-all px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md shadow-sm">
              View Analytics
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating Live Telemetry Pill on Bottom-Right */}
      <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-xl text-white text-xs font-bold">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Kiambu Hub • +14% Yield</span>
      </div>
    </motion.div>
  );
};
