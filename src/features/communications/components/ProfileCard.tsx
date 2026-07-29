import React, { useEffect, useState } from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { 
  UserCircle2, MapPin, Phone, Award, ShieldCheck, 
  ShoppingBag, Star, Mail, Calendar, MessageSquare, X,
  Zap, CheckCircle2, Shield
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';

interface ProfileCardProps {
  userId: string;
  onClose?: () => void;
  onStartDM?: (userId: string, name: string) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ userId, onClose, onStartDM }) => {
  const profiles = useAppStore((state) => state.profiles);
  const profile = profiles.find((p) => p.id === userId);

  // 3D Tilt Effect State with Mouse Shimmer
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);
  const shimmerX = useTransform(x, [-100, 100], ['0%', '100%']);

  // Counting Stats State
  const [displayRating, setDisplayRating] = useState(0);
  const [displayDeals, setDisplayDeals] = useState(0);
  
  useEffect(() => {
    const controls1 = animate(0, profile?.rating || 4.9, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(value) {
        setDisplayRating(Number(value.toFixed(1)));
      }
    });

    const controls2 = animate(0, profile?.successful_deals || 38, {
      duration: 2,
      ease: "easeOut",
      onUpdate(value) {
        setDisplayDeals(Math.round(value));
      }
    });

    return () => {
      controls1.stop();
      controls2.stop();
    };
  }, [profile]);

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3 bg-white">
        <UserCircle2 size={40} className="opacity-20" />
        <span className="text-sm font-medium">Profile not found</span>
      </div>
    );
  }

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const staggerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        type: "spring",
        damping: 22
      }
    })
  };

  return (
    <div className="h-full flex flex-col bg-white text-slate-900 overflow-y-auto custom-scrollbar relative border-l border-slate-200/80 shadow-2xl">
      
      {/* Sticky Top Header */}
      <div className="sticky top-0 w-full flex justify-between items-center p-4 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-emerald-600" />
          <span className="text-xs font-black uppercase tracking-wider font-mono text-slate-700">Trader Profile</span>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Hero Section with 3D Cyber Shimmer Card */}
      <div className="px-6 pt-6 flex flex-col items-center">
        
        <motion.div
          style={{ x: 0, y: 0, rotateX, rotateY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-36 h-36 rounded-3xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-500 shadow-xl shadow-emerald-600/20 flex items-center justify-center font-black text-6xl text-white mb-6 border-4 border-white transform-gpu cursor-grab active:cursor-grabbing overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Specular Shimmer overlay */}
          <motion.div 
            style={{ left: shimmerX }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"
          />

          <span>{profile.full_name.charAt(0)}</span>
          
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-2 shadow-lg border border-slate-100">
            {profile.verified_status ? (
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-emerald-400 opacity-75"></span>
                <ShieldCheck size={20} className="text-emerald-600 relative z-10" />
              </div>
            ) : (
              <UserCircle2 size={20} className="text-slate-400" />
            )}
          </div>
        </motion.div>

        <motion.div custom={0} initial="hidden" animate="visible" variants={staggerVariants} className="text-center w-full">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-2">
            {profile.full_name}
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[10px] font-bold uppercase tracking-widest mt-2">
            <Zap size={12} className="text-emerald-600" />
            <span>{profile.role.replace('_', ' ')}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-medium mt-3">
            <MapPin size={14} className="text-emerald-600" /> {profile.county}, Kenya
          </div>
        </motion.div>

        {onStartDM && (
          <motion.button
            custom={1} initial="hidden" animate="visible" variants={staggerVariants}
            onClick={() => onStartDM(profile.id, profile.full_name)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer tracking-wide"
          >
            <MessageSquare size={16} /> Direct Message
          </motion.button>
        )}
      </div>

      {/* Cyber Stats Grid */}
      <div className="px-6 py-6 grid grid-cols-2 gap-3.5">
        <motion.div custom={2} initial="hidden" animate="visible" variants={staggerVariants} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center justify-center gap-1.5 shadow-sm relative overflow-hidden">
          <Star size={20} className="text-amber-500 fill-amber-500/20" />
          <span className="text-2xl font-black text-slate-900 tabular-nums tracking-tight">{displayRating}</span>
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-widest">Reputation</span>
        </motion.div>
        
        <motion.div custom={3} initial="hidden" animate="visible" variants={staggerVariants} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center justify-center gap-1.5 shadow-sm relative overflow-hidden">
          <ShoppingBag size={20} className="text-emerald-600" />
          <span className="text-2xl font-black text-slate-900 tabular-nums tracking-tight">{displayDeals}</span>
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-widest">Escrow Deals</span>
        </motion.div>
      </div>

      {/* Details List Cards */}
      <motion.div custom={4} initial="hidden" animate="visible" variants={staggerVariants} className="px-6 pb-6 space-y-3">
        <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">Verified Credentials</h3>
        
        <div className="flex items-center gap-3 bg-white border border-slate-200/60 p-3.5 rounded-2xl shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 shrink-0 border border-slate-100">
            <Phone size={15} />
          </div>
          <div>
            <div className="text-[9px] font-mono font-bold text-slate-400 uppercase">M-Pesa Contact</div>
            <div className="text-xs font-extrabold text-slate-800">{profile.phone_number}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white border border-slate-200/60 p-3.5 rounded-2xl shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 shrink-0 border border-slate-100">
            <Mail size={15} />
          </div>
          <div>
            <div className="text-[9px] font-mono font-bold text-slate-400 uppercase">Registered Email</div>
            <div className="text-xs font-semibold text-slate-700">{profile.email || `${profile.full_name.toLowerCase().replace(' ', '.')}@shambalink.co.ke`}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-emerald-50/60 border border-emerald-200/60 p-3.5 rounded-2xl shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
            <Award size={15} />
          </div>
          <div>
            <div className="text-[9px] font-mono font-bold text-slate-500 uppercase">KYC Verification</div>
            <div className="text-xs font-black text-emerald-800 flex items-center gap-1">
              <CheckCircle2 size={12} />
              <span>{profile.verified_status ? 'Verified Agricultural Trader' : 'Standard Member'}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-white border border-slate-200/60 p-3.5 rounded-2xl shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 border border-slate-100">
            <Calendar size={15} />
          </div>
          <div>
            <div className="text-[9px] font-mono font-bold text-slate-400 uppercase">Member Since</div>
            <div className="text-xs font-semibold text-slate-700">
              {new Date(profile.created_at).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
