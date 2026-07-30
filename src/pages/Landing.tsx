import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { 
  Wheat, Vault, Fingerprint, Scan, Activity, Waypoints, Network, 
  TrendingUp, Gauge, BadgeCheck, Scale, Coins, Boxes, ArrowRight,
  Zap, Sparkles, Star, ShieldCheck, RefreshCw, Sliders,
  Compass, Layers, Droplets, Feather, FileKey, Crown, CheckCircle2, ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CountUp from '../components/reactbits/CountUp';

// KokonutUI & Liquid Glass Components
import SpotlightCards from '../components/kokonutui/SpotlightCards';
import SmoothTab from '../components/kokonutui/SmoothTab';
import BackgroundPaths from '../components/kokonutui/BackgroundPaths';
import ShapeHero from '../components/kokonutui/shape-hero';
import ParticleButton from '../components/kokonutui/particle-button';
import { LiquidGlassCard, LiquidButton } from '../components/kokonutui/liquid-glass-card';

// Next-Gen 3.0 Frosty Liquid Glass & 3D Component Suite
import { CardContainer, CardBody, CardItem } from '../components/ui/3d-card';
import { GlareCard } from '../components/ui/glare-card';
import { WobbleCard } from '../components/ui/wobble-card';
import { BorderBeam } from '../components/ui/border-beam';
import { NeonGradientCard } from '../components/ui/neon-gradient-card';
import { GlassParticlesContainer } from '../components/ui/glass-particles';
import { AttractButton } from '../components/kokonutui/attract-button';
import { MorphicNavbar } from '../components/kokonutui/morphic-navbar';
import FlowField from '../components/kokonutui/flow-field';
import { BklitLiveLineChart } from '../components/ui/bklit-charts';


const LIVE_TICKERS = [
  "🌾 40 Tons Organic Maize • Eldoret Hub → Escrow Locked (KES 380,000)",
  "🥑 12 Tons Hass Avocados • Murang'a Hub → M-PESA Released to Farmer",
  "🥛 2,500 L Fresh Milk • Nyandarua Hub → In Transit (GPS Active)",
  "🐔 500 Kienyeji Chickens • Machakos → Verified Seller Match"
];

export default function Landing() {
  const navigate = useNavigate();
  const setUserRole = useAppStore((state) => state.setUserRole);
  const [isScrolled, setIsScrolled] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  // Micro-widget Interactive States
  const [isScanning, setIsScanning] = useState(false);
  const [scanHealth, setScanHealth] = useState(96);
  const [bulkTons, setBulkTons] = useState(15);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % LIVE_TICKERS.length);
    }, 4000);
    return () => clearInterval(tickerInterval);
  }, []);

  const handleEnterPlatform = (role: 'buyer' | 'farmer' | 'b2b_buyer') => {
    setUserRole(role);
    navigate('/platform/catalog');
  };

  const handleScanLeaf = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScanHealth(Math.floor(Math.random() * 8) + 92);
      setIsScanning(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen relative bg-[#02140d] text-white overflow-hidden font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* Dynamic Floating Glass Island Header */}
      <motion.header 
        animate={{
          y: isScrolled ? 16 : 0,
          width: isScrolled ? '720px' : '100%',
          borderRadius: isScrolled ? '9999px' : '0px',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-0 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#042015]/80 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.3)]' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className={`mx-auto flex items-center justify-between ${isScrolled ? 'px-6 py-3' : 'max-w-7xl px-6 py-6'}`}>
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/30 border border-white/20">
              <Wheat className="w-5 h-5 text-slate-950" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-serif text-xl font-black tracking-tight text-white block leading-none">ShambaLink</span>
              <span className="text-[10px] text-emerald-400 tracking-wider uppercase font-semibold">Digital Escrow Hub</span>
            </div>
          </div>

          {!isScrolled && (
            <MorphicNavbar
              items={[
                { id: 'marketplace', label: 'Marketplace', icon: Layers },
                { id: 'farmer', label: 'Farmer Hub', icon: Wheat },
                { id: 'b2b', label: 'B2B Procurement', icon: Boxes },
                { id: 'escrow', label: 'Escrow Vault', icon: Vault },
              ]}
              activeId="marketplace"
              onSelect={(id) => {
                if (id === 'farmer') handleEnterPlatform('farmer');
                else if (id === 'marketplace') handleEnterPlatform('buyer');
                else if (id === 'b2b') handleEnterPlatform('b2b_buyer');
                else navigate('/platform/escrow');
              }}
            />
          )}

          <button
            onClick={() => handleEnterPlatform('farmer')}
            className="px-6 py-2.5 rounded-full text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-emerald-500/25 hover:scale-105 active:scale-95 flex items-center space-x-2"
          >
            <span>Karibu Hub</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      {/* Hero Section — Biophilic Digital Escrow */}
      <ShapeHero>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto pt-16 md:pt-24"
        >
          {/* Live Trade Ticker Pill */}
          <div className="inline-flex items-center space-x-3 bg-emerald-950/80 border border-emerald-500/30 backdrop-blur-2xl rounded-full px-5 py-2.5 mb-8 shadow-xl shadow-emerald-900/30">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <motion.span
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 shadow-[0_0_8px_#10b981]"
              />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <div className="h-5 overflow-hidden text-xs font-semibold text-emerald-200 min-w-[280px] md:min-w-[420px] text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tickerIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="truncate"
                >
                  {LIVE_TICKERS[tickerIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-black leading-[1.1] tracking-tight mb-8 text-white drop-shadow-md">
            Empowering Kenya's Next Generation of <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">Agripreneurs</span>
          </h1>

          <p className="text-lg md:text-xl text-emerald-100/70 font-sans max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Direct farmer-to-market trading, guaranteed by instant M-PESA escrow protection and AI-driven crop intelligence across all 47 counties.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-4">
            <AttractButton
              className="px-10 py-5 text-lg font-bold rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-xl shadow-emerald-500/30"
              onClick={() => handleEnterPlatform('farmer')}
            >
              <span>Enter Mkulima Portal</span>
              <ArrowRight className="w-5 h-5" />
            </AttractButton>
            
            <LiquidButton
              className="px-10 py-5 text-lg font-bold rounded-2xl bg-white/10 text-white border-white/20 hover:bg-white/20 transition-all backdrop-blur-xl"
              onClick={() => handleEnterPlatform('buyer')}
            >
              Explore Market
            </LiquidButton>
          </div>
        </motion.div>
      </ShapeHero>

      {/* Bento Grid 2.0 — Precision Intelligence Grid */}
      <section className="py-24 relative z-20 -mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento 1: M-PESA Escrow Vault Core (2 Cols) */}
            <LiquidGlassCard
              glassEffect={true}
              className="md:col-span-2 bg-gradient-to-br from-emerald-950/90 via-[#042417]/90 to-slate-950/90 rounded-[2.5rem] p-8 md:p-12 text-white relative group shadow-2xl shadow-emerald-950/80 border-emerald-500/20"
            >
              {/* Continuous Traveling Magic UI Border Beam */}
              <BorderBeam size={280} duration={12} colorFrom="#10b981" colorTo="#f59e0b" borderWidth={1.5} />

              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 blur-[100px] rounded-full group-hover:bg-emerald-400/25 transition-colors duration-700 -z-10" />
              
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Vault className="w-7 h-7 text-emerald-400" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20 flex items-center space-x-1.5">
                  <Fingerprint className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Smart Settlement</span>
                </span>
              </div>

              <h3 className="text-5xl md:text-6xl font-black tracking-tight mb-4 text-white">
                <CountUp to={42} prefix="KES " suffix="M+" decimals={0} duration={2} />
              </h3>
              <p className="text-emerald-100/70 text-lg font-medium max-w-md mb-8">
                Protected daily transactions held safely in automated M-PESA escrow vaults until physical delivery verification.
              </p>

              {/* Escrow Workflow Indicator */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-emerald-800/40">
                {[
                  { step: "01", label: "Vault Lock" },
                  { step: "02", label: "Hub Telemetry" },
                  { step: "03", label: "Instant Settlement" },
                ].map((s, idx) => (
                  <div key={idx} className="bg-emerald-900/30 border border-emerald-500/10 rounded-2xl p-3 text-center">
                    <span className="text-[10px] font-black text-emerald-400 block mb-1">{s.step}</span>
                    <span className="text-xs text-emerald-200/80 font-medium block leading-tight">{s.label}</span>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>

            {/* Bento 2: Interactive Mkulima AI Diagnostic Micro-Terminal */}
            <LiquidGlassCard
              glassEffect={true}
              className="bg-gradient-to-br from-[#062c1e]/90 to-[#031c13]/90 rounded-[2.5rem] p-8 shadow-xl border-emerald-500/20 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                    <Scan className="w-6 h-6 text-teal-400" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20 flex items-center space-x-1">
                    <Activity className="w-3 h-3" strokeWidth={1.5} />
                    <span>Neural Sensor</span>
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white mb-2">Crop Health Telemetry</h4>
                <p className="text-xs text-emerald-200/60 leading-relaxed mb-6">
                  Real-time spectral analysis for early blight detection and leaf moisture index.
                </p>

                {/* Laser Scan Canvas Simulator */}
                <div className="relative bg-black/40 border border-emerald-500/30 rounded-2xl p-4 overflow-hidden mb-6">
                  <div className={`absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_15px_#10b981] transition-all duration-1000 ${isScanning ? 'top-full' : 'top-0'}`} />
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <Wheat className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Maize Sample #882</span>
                      <span className="text-[11px] text-emerald-400 font-semibold">Health Score: {scanHealth}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleScanLeaf}
                disabled={isScanning}
                className="w-full py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition-all font-bold text-xs flex items-center justify-center space-x-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} strokeWidth={1.5} />
                <span>{isScanning ? 'Scanning Crop...' : 'Simulate AI Leaf Scan'}</span>
              </button>
            </LiquidGlassCard>

            {/* Bento 3: County Logistics Network */}
            <LiquidGlassCard
              glassEffect={true}
              className="bg-gradient-to-br from-[#082a1d]/90 to-[#021710]/90 rounded-[2.5rem] p-8 shadow-xl border-emerald-500/20 group hover:-translate-y-1 transition-transform duration-500"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500">
                <Waypoints className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-black text-white tracking-tight mb-2">
                <CountUp to={99.9} suffix="%" decimals={1} duration={2} />
              </h3>
              <p className="text-amber-200/70 font-bold text-xs uppercase tracking-wider mb-4">Precision Transit Precision</p>
              <p className="text-xs text-emerald-100/60 leading-relaxed">
                Geographic dispatch matrix connecting 47 county hubs to Nairobi and regional markets.
              </p>
            </LiquidGlassCard>

            {/* Bento 4: Verified Farmers Network (2 Cols) */}
            <LiquidGlassCard
              glassEffect={true}
              className="md:col-span-2 bg-gradient-to-br from-[#063021]/90 to-[#041c14]/90 rounded-[2.5rem] p-8 shadow-xl border-emerald-500/20 flex flex-col md:flex-row items-center justify-between group"
            >
              <div className="mb-6 md:mb-0">
                <div className="flex items-center space-x-2 mb-4">
                  <Network className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
                  <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Verified Smallholder Mesh</span>
                </div>
                <h3 className="text-4xl font-black text-white tracking-tight mb-2">
                  <CountUp to={12402} suffix="+" duration={2} /> Active Farmers
                </h3>
                <p className="text-emerald-100/70 font-medium text-sm max-w-sm">
                  Certified young farmers earning fair direct prices in Nakuru, Eldoret, Meru, and Machakos.
                </p>
              </div>

              {/* Stacked Farmer Badge Badges */}
              <div className="flex items-center -space-x-3 bg-emerald-950/60 border border-emerald-500/20 p-4 rounded-3xl backdrop-blur-md">
                {['Nakuru', 'Meru', 'Eldoret', 'Nyeri'].map((county, i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 border-2 border-[#02140d] flex items-center justify-center text-slate-950 font-black text-xs shadow-lg">
                    {county[0]}
                  </div>
                ))}
                <div className="pl-6 text-left">
                  <span className="text-xs font-bold text-white block">4.9 ★★★★★</span>
                  <span className="text-[10px] text-emerald-400 font-semibold block">Trust Rating</span>
                </div>
              </div>
            </LiquidGlassCard>

          </div>

          {/* Bklit UI Live Streaming Commodity Market Ticker */}
          <div className="mt-12 p-8 rounded-[2.5rem] bg-slate-950/85 border border-emerald-500/30 backdrop-blur-2xl shadow-2xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-1">
                  Bklit UI Analytics Stream
                </span>
                <h3 className="text-2xl font-bold text-white">Live Commodity Price Index (KES / Bag)</h3>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-emerald-300">
                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full">Organic Maize +4.2%</span>
                <span className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full">Hass Avocado +8.1%</span>
              </div>
            </div>
            <BklitLiveLineChart
              data={[
                { time: '10:00', price: 3400 },
                { time: '10:15', price: 3420 },
                { time: '10:30', price: 3390 },
                { time: '10:45', price: 3450 },
                { time: '11:00', price: 3480 },
                { time: '11:15', price: 3510 },
                { time: '11:30', price: 3540 },
              ]}
              index="time"
              category="price"
              color="#10b981"
              height={220}
            />
          </div>
        </div>
      </section>

      {/* Platform Ecosystem — Interactive SmoothTab */}
      <section className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-5 py-2 mb-6">
              <Zap className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Platform Matrix</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-4 text-white">Engineered for Kenya's Agriculture</h2>
            <p className="text-emerald-100/70 max-w-2xl mx-auto font-sans text-base font-medium">
              Discover dedicated toolsets for smallholders, wholesale buyers, and institutional logistics.
            </p>
          </div>

          <SmoothTab
            items={[
              {
                id: 'marketplace',
                title: 'Fresh Produce Hub',
                icon: Layers,
                color: 'bg-emerald-500',
                content: (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: Wheat, label: 'Crops & Grains', desc: 'Fresh maize, wheat, beans, and seasonal vegetables from verified farms across 47 counties.', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                      { icon: Feather, label: 'Poultry & Eggs', desc: 'Free-range chickens, organic eggs, and poultry products from certified smallholders.', color: 'text-amber-400', bg: 'bg-amber-500/10' },
                      { icon: Droplets, label: 'Dairy & Livestock', desc: 'Fresh milk, artisanal cheese, and livestock directly from Kenya\'s pastoral regions.', color: 'text-teal-400', bg: 'bg-teal-500/10' },
                    ].map((item, i) => (
                      <LiquidGlassCard glassEffect={true} key={i} className="p-8 bg-[#042217]/80 border border-emerald-500/20 rounded-3xl shadow-xl hover:border-emerald-500/40 transition-colors">
                        <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                          <item.icon className={`w-6 h-6 ${item.color}`} strokeWidth={1.5} />
                        </div>
                        <h4 className="font-bold text-white text-lg mb-2">{item.label}</h4>
                        <p className="text-xs text-emerald-100/70 leading-relaxed mb-6">{item.desc}</p>
                        <div className="flex items-center text-xs font-bold text-emerald-400 space-x-1 cursor-pointer hover:underline">
                          <span>Browse Catalog</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </div>
                      </LiquidGlassCard>
                    ))}
                  </div>
                ),
              },
              {
                id: 'dashboard',
                title: 'Farmer Telemetry',
                icon: Gauge,
                color: 'bg-teal-500',
                content: (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: TrendingUp, label: 'Revenue Dashboard', desc: 'Track daily sales trends, seasonal market prices, and inventory turnover with live graphs.', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                      { icon: FileKey, label: 'Audit Escrow Trail', desc: 'Full transparency over all pending M-PESA escrow payouts and verified deliveries.', color: 'text-blue-400', bg: 'bg-blue-500/10' },
                      { icon: Crown, label: 'Verification Badge', desc: 'Unlock verified status to attract high-volume corporate hotel and supermarket buyers.', color: 'text-purple-400', bg: 'bg-purple-500/10' },
                    ].map((item, i) => (
                      <LiquidGlassCard glassEffect={true} key={i} className="p-8 bg-[#042217]/80 border border-emerald-500/20 rounded-3xl shadow-xl hover:border-emerald-500/40 transition-colors">
                        <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                          <item.icon className={`w-6 h-6 ${item.color}`} strokeWidth={1.5} />
                        </div>
                        <h4 className="font-bold text-white text-lg mb-2">{item.label}</h4>
                        <p className="text-xs text-emerald-100/70 leading-relaxed mb-6">{item.desc}</p>
                        <div className="flex items-center text-xs font-bold text-emerald-400 space-x-1 cursor-pointer hover:underline">
                          <span>View Features</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </div>
                      </LiquidGlassCard>
                    ))}
                  </div>
                ),
              },
              {
                id: 'b2b',
                title: 'B2B Bulk Savings Calculator',
                icon: Scale,
                color: 'bg-amber-500',
                content: (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Interactive Savings Estimator Widget */}
                    <LiquidGlassCard glassEffect={true} className="md:col-span-2 p-8 bg-[#042217]/90 border border-amber-500/30 rounded-3xl shadow-xl">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Bulk Pricing Matrix</span>
                        <Sliders className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2">Estimate Institutional Procurement Payouts</h4>
                      <p className="text-xs text-emerald-100/70 mb-8">
                        Slide to see estimated direct-from-farm escrow savings compared to middleman pricing.
                      </p>

                      <div className="space-y-6">
                        <div>
                          <div className="flex justify-between text-xs font-bold mb-2">
                            <span className="text-emerald-200">Order Quantity:</span>
                            <span className="text-amber-300 font-mono text-sm">{bulkTons} Metric Tons</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="100"
                            value={bulkTons}
                            onChange={(e) => setBulkTons(Number(e.target.value))}
                            className="w-full h-2 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                          />
                        </div>

                        <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/20 flex items-center justify-between">
                          <div>
                            <span className="text-[11px] text-emerald-300/70 block">Estimated Savings</span>
                            <span className="text-2xl font-black text-emerald-400 font-mono">
                              KES {(bulkTons * 12500).toLocaleString()}
                            </span>
                          </div>
                          <button 
                            onClick={() => handleEnterPlatform('b2b_buyer')}
                            className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all shadow-lg"
                          >
                            Create B2B RFQ
                          </button>
                        </div>
                      </div>
                    </LiquidGlassCard>

                    {/* Fleet Card */}
                    <LiquidGlassCard glassEffect={true} className="p-8 bg-[#042217]/80 border border-emerald-500/20 rounded-3xl shadow-xl">
                      <div className="w-12 h-12 rounded-2xl bg-teal-500/10 flex items-center justify-center mb-6">
                        <Boxes className="w-6 h-6 text-teal-400" strokeWidth={1.5} />
                      </div>
                      <h4 className="font-bold text-white text-lg mb-2">Freight Matrix</h4>
                      <p className="text-xs text-emerald-100/70 leading-relaxed mb-6">
                        Cold-chain trucks and temperature-controlled trailers for bulk perishables.
                      </p>
                      <div className="flex items-center text-xs font-bold text-teal-400 space-x-1 cursor-pointer hover:underline">
                        <span>Track Logistics</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </div>
                    </LiquidGlassCard>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {/* Feature Showcase — 3D Spotlight Tilt Cards */}
      <section className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-5 py-2 mb-6">
              <Star className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Built for Kenyan Agriculture</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-4 text-white">Trust, Transparency & Speed</h2>
            <p className="text-emerald-100/70 max-w-2xl mx-auto font-sans text-base font-medium">
              Eliminating exploitation with automated payment guarantees and direct farmer empowerment.
            </p>
          </div>

          <SpotlightCards
            items={[
              {
                icon: Vault,
                title: 'M-PESA Automated Escrow',
                description: 'Buyers reserve harvests securely with M-PESA. Funds are safely locked in smart escrow and released instantly upon physical delivery verification.',
                color: '#10b981',
              },
              {
                icon: Waypoints,
                title: 'County Aggregation Hubs',
                description: 'Local county hubs consolidate harvests from smallholders to reduce transit costs, optimize cold-chain logistics, and accelerate market arrival.',
                color: '#14b8a6',
              },
              {
                icon: Sparkles,
                title: 'Mkulima AI Companion',
                description: 'Personalized agricultural advice in Swahili and English. Get instant crop disease diagnoses, local weather tips, and market price trends.',
                color: '#f59e0b',
              },
            ]}
          />
        </div>
      </section>

      {/* Footer Call-to-Action */}
      <BackgroundPaths className="py-32 border-t border-emerald-900/40 relative z-20 bg-[#010e09]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(16,185,129,0.25)]"
          >
            <Wheat className="w-10 h-10 text-emerald-400" strokeWidth={1.5} />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-black mb-6 text-white"
          >
            Ready to evolve your farming business?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-emerald-100/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Join over 12,000 verified Kenyan young farmers and institutional buyers trading directly on ShambaLink.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-8"
          >
            <ParticleButton
              onClick={() => handleEnterPlatform('farmer')}
              className="w-full sm:w-auto px-10 py-5 text-lg font-bold rounded-2xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xl shadow-emerald-500/30 transition-all"
            >
              Get Started on ShambaLink
            </ParticleButton>
            <LiquidButton
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="w-full sm:w-auto px-10 py-5 text-lg font-bold rounded-2xl bg-white/10 text-white border-white/20 hover:bg-white/20 transition-all backdrop-blur-xl"
            >
              Back to Top
            </LiquidButton>
          </motion.div>
        </div>
      </BackgroundPaths>

    </div>
  );
}

