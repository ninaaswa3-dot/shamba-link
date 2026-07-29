import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProcurementHero } from '../features/b2b-procurement/components/ProcurementHero';
import { B2BDataGrid } from '../features/b2b-procurement/components/B2BDataGrid';
import { TrendingUp, TrendingDown, Minus, Crown, ArrowRight, Home, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const B2BHub: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative font-sans max-w-[1800px] mx-auto pb-20">
      
      {/* Breadcrumb Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex text-xs text-slate-600 font-bold mb-6 items-center bg-white/90 backdrop-blur-md w-max px-4 py-2 rounded-xl shadow-sm border border-emerald-100/80"
      >
        <ol className="flex items-center space-x-2.5">
          <li><button onClick={() => navigate('/platform')} className="hover:text-emerald-700 transition-colors flex items-center gap-1.5 cursor-pointer"><Home className="w-3.5 h-3.5" /> Platform</button></li>
          <li><ChevronRight className="w-3.5 h-3.5 text-slate-300" /></li>
          <li><span className="text-slate-500 font-medium">Enterprise Division</span></li>
          <li><ChevronRight className="w-3.5 h-3.5 text-slate-300" /></li>
          <li className="text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-lg font-mono font-bold">B2B Procurement Hub</li>
        </ol>
      </motion.nav>

      {/* Procurement Hero Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <ProcurementHero />
      </motion.div>
      
      {/* Grid and Market Pulse Area */}
      <div className="mt-8 flex flex-col xl:flex-row gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ delay: 0.2 }}
          className="w-full xl:w-[75%] 2xl:w-[80%]"
        >
          <B2BDataGrid />
        </motion.div>
        
        <div className="w-full xl:w-[25%] 2xl:w-[20%] flex flex-col gap-6">
          
          {/* Live Market Pulse Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: 0.3 }}
            className="agri-glass-card p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-display font-bold text-slate-900 tracking-tight">Live Market Pulse</h3>
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
            </div>
            
            <div className="space-y-4">
              {[
                { label: "Maize Index (MT)", price: "$340.50", icon: TrendingUp, color: "text-emerald-600", bar: "bg-emerald-500", width: "75%", note: "High demand in East Africa" },
                { label: "Wheat Premium (MT)", price: "$290.10", icon: TrendingDown, color: "text-rose-600", bar: "bg-rose-500", width: "45%", note: "Supply surplus detected" },
                { label: "Logistics Cost Index", price: "Stable", icon: Minus, color: "text-teal-600", bar: "bg-teal-500", width: "60%", note: "Fuel prices steady" }
              ].map((item, i) => (
                <div key={i} className="group cursor-pointer p-3 -mx-2 rounded-2xl hover:bg-emerald-50/60 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-700">{item.label}</span>
                    <span className={`text-xs font-mono font-bold flex items-center gap-1 ${item.color}`}>
                      <item.icon className="w-3.5 h-3.5" /> {item.price}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200/50 rounded-full h-1.5 overflow-hidden shadow-inner">
                    <div className={`${item.bar} h-full rounded-full`} style={{ width: item.width }}></div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1.5 tracking-wider">{item.note}</p>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-5 py-3 bg-white text-emerald-800 font-bold rounded-xl border border-emerald-200 hover:bg-emerald-50 transition-all text-xs shadow-sm cursor-pointer min-h-[44px]">
              View Full Market Report
            </button>
          </motion.div>

          {/* Premium Enterprise CTA Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: 0.4 }}
            className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-teal-800 to-slate-900 p-6 rounded-[2rem] shadow-xl text-white group"
          >
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 mb-4 shadow-inner">
                <Crown className="w-6 h-6 text-amber-300 drop-shadow-md" />
              </div>
              <h3 className="text-xl font-display font-bold mb-2 leading-tight tracking-tight">Unlock Agri-Premium</h3>
              <p className="text-xs text-emerald-100 mb-6 font-medium leading-relaxed opacity-90">
                Get a dedicated account manager, AI-driven price prediction, automated smart contracts, and priority routing across Africa.
              </p>
              <button className="w-full glass-glow-button text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-xs min-h-[44px] cursor-pointer">
                Upgrade Account
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-[9px] uppercase tracking-widest text-emerald-200/60 mt-3 font-mono font-bold">
                Cancel Anytime. No hidden fees.
              </p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default B2BHub;
