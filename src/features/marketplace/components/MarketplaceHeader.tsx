import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowRight, Leaf } from 'lucide-react';
import { useMarketplace } from './MarketplaceContext';
import { FreshButton } from './shared/FreshButton';
import { motion, AnimatePresence } from 'motion/react';

const IMAGES = [
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop', // beautiful crops
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop', // farm landscape
  'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=2070&auto=format&fit=crop' // agriculture tech
];

export const MarketplaceHeader: React.FC = () => {
  const { setActiveMarketTab } = useMarketplace();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative rounded-3xl p-6 md:p-12 overflow-hidden agri-glass-card min-h-[360px] flex items-center shadow-lg border-emerald-100/50">
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden rounded-3xl">
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            src={IMAGES[currentImageIndex]} 
            alt="Premium Agricultural background" 
            className="absolute inset-0 w-full h-full object-cover object-center" 
          />
        </AnimatePresence>
        
        {/* Premium Light/Emerald Glass Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-emerald-500/10 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-50/50 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 space-y-5 max-w-2xl">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full text-[11px] text-emerald-700 font-extrabold tracking-widest uppercase shadow-sm"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Escrow Guarantee System Enabled</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight drop-shadow-sm"
        >
          Vetted Farm Gate <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 flex items-center gap-3 mt-1">
            Produce Exchange <Leaf className="w-8 h-8 text-emerald-500" />
          </span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="text-sm md:text-base text-slate-800 leading-relaxed max-w-xl font-bold text-contrast-pop"
        >
          Lock in high-quality poultry batches, purebred rabbit weaning projects, and premium crops on split M-Pesa escrow guarantees. 
          Vetted milestones protect buyers until delivery confirmation.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 pt-4"
        >
          <button
            onClick={() => setActiveMarketTab('projects')}
            className="flex items-center justify-center space-x-2 px-8 py-3.5 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 hover:-translate-y-0.5 transition-all"
          >
            <span>Explore Pre-Orders</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveMarketTab('standard')}
            className="flex items-center justify-center space-x-2 px-8 py-3.5 bg-white text-slate-700 border border-slate-200 font-bold rounded-xl shadow-sm hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-all"
          >
            Shop Immediate Storefront
          </button>
        </motion.div>
      </div>
    </section>
  );
};
