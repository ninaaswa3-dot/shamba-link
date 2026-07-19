import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { 
  Sprout, ShieldCheck, ArrowRight, MapPin, Target, Landmark, 
  Truck, BarChart3, ChevronRight, Users, Globe, BookOpen, 
  HelpCircle, Star, Shield, Lock, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import GlassShineCard from '../components/GlassShineCard';
import SiloFillMeter from '../components/SiloFillMeter';
import { useDeviceTier } from '../utils/useDeviceTier';

/* ─────────────────────────────────────────────────────
   Landing GPS Preview — Leaflet map with Kenyan hubs
   (Kept from original, reskinned for earthy palette)
   ───────────────────────────────────────────────────── */

function LandingGPSPreview() {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const isOffline = useAppStore((state) => state.isOffline);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapRef.current && !leafletMapRef.current) {
        const L = (window as any).L;
        if (L) {
          const map = L.map(mapRef.current, {
            center: [-0.9, 36.6],
            zoom: 8,
            zoomControl: false,
            attributionControl: false,
            scrollWheelZoom: false
          });

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 20
          }).addTo(map);

          const hubIcon = L.divIcon({
            className: 'custom-map-pin',
            html: `<div class="relative w-8 h-8 flex items-center justify-center">
                     <span class="absolute w-6 h-6 bg-emerald-500/20 border border-emerald-400 rounded-full animate-ping"></span>
                     <span class="w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-950 shadow-lg"></span>
                   </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          });

          L.marker([-1.1462, 36.9472], { icon: hubIcon }).addTo(map).bindPopup(
            `<div class="p-3 text-white font-sans text-xs bg-slate-950/95 border border-white/5 rounded-2xl w-44 font-semibold select-none">
              <div class="font-extrabold text-[11px]">Kiambu Hub</div>
              <div class="text-emerald-400 text-[10px] mt-0.5">2 Active Batches</div>
             </div>`
          );
          
          L.marker([-0.3031, 36.0800], { icon: hubIcon }).addTo(map).bindPopup(
            `<div class="p-3 text-white font-sans text-xs bg-slate-950/95 border border-white/5 rounded-2xl w-44 font-semibold select-none">
              <div class="font-extrabold text-[11px]">Nakuru Hub</div>
              <div class="text-emerald-400 text-[10px] mt-0.5">1 Active Batch</div>
             </div>`
          );

          L.marker([-1.2921, 36.8219], { icon: hubIcon }).addTo(map).bindPopup(
            `<div class="p-3 text-white font-sans text-xs bg-slate-950/95 border border-white/5 rounded-2xl w-44 font-semibold select-none">
              <div class="font-extrabold text-[11px]">Nairobi Hub</div>
              <div class="text-emerald-400 text-[10px] mt-0.5">5 Active Batches</div>
             </div>`
          );

          leafletMapRef.current = map;
        }
      }
    }, 100);

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="w-full h-[380px] rounded-[22px] overflow-hidden relative border border-white/5 shadow-2xl bg-gray-950">
      <div className="absolute top-4 left-4 z-40 bg-[#1D1714]/80 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl max-w-[240px] pointer-events-none select-none">
        <h4 className="text-[10px] font-black tracking-widest uppercase" style={{ fontFamily: 'var(--font-sans)', color: 'var(--parchment)' }}>Platform Hub Topology</h4>
        <p className="text-[8px] mt-0.5 leading-normal font-semibold" style={{ color: 'rgba(247,241,228,0.55)' }}>Interactive map representing active smallholder clusters.</p>
      </div>

      <div className="absolute top-4 right-4 z-40 bg-[#1D1714]/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center space-x-1.5 pointer-events-none">
        <span className={`w-1.5 h-1.5 rounded-full ${isOffline ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse`} />
        <span className="text-[8px] font-black uppercase tracking-widest" style={{ color: isOffline ? 'var(--maize)' : 'var(--leaf)' }}>
          {isOffline ? 'Offline Cache Active' : 'Network Live'}
        </span>
      </div>

      <div ref={mapRef} className="w-full h-full" style={{ zIndex: 1 }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   Main Landing Page
   Earthy exterior palette · Fraunces headings · Manrope body
   IBM Plex Mono data · GlassShineCards · SiloFillMeters
   ───────────────────────────────────────────────────── */

export default function Landing() {
  const navigate = useNavigate();
  const setUserRole = useAppStore((state) => state.setUserRole);
  const deviceTier = useDeviceTier();

  const [typedText, setTypedText] = useState('');
  const [typewriterPhase, setTypewriterPhase] = useState<'typing'|'holding'|'deleting'>('typing');
  const [wordIdx, setWordIdx] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const typewriterWords = ['Fresh Tomatoes', 'Kienyeji Eggs', 'Broiler Batches', 'Raw Honey', 'Greenhouse Cabbage', 'Rabbit Litters'];

  useEffect(() => {
    const cursor = setInterval(() => setShowCursor(c => !c), 530);
    return () => clearInterval(cursor);
  }, []);

  useEffect(() => {
    const word = typewriterWords[wordIdx];
    if (typewriterPhase === 'typing') {
      if (typedText.length < word.length) {
        const t = setTimeout(() => setTypedText(word.slice(0, typedText.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTypewriterPhase('deleting'), 2000);
        return () => clearTimeout(t);
      }
    } else if (typewriterPhase === 'deleting') {
      if (typedText.length > 0) {
        const t = setTimeout(() => setTypedText(typedText.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setWordIdx((i) => (i + 1) % typewriterWords.length);
        setTypewriterPhase('typing');
      }
    }
  }, [typedText, typewriterPhase, wordIdx]);

  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [counts, setCounts] = useState({ farmers: 0, escrow: 0, counties: 0 });

  useEffect(() => {
    if (!statsRef.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !statsVisible) {
        setStatsVisible(true);
        // Animate farmers: 0 -> 142
        let start = 0;
        const end = 142;
        const step = () => {
          start += 4;
          if (start >= end) { setCounts(c => ({...c, farmers: end})); return; }
          setCounts(c => ({...c, farmers: start}));
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        // Animate escrow: 0 -> 850
        let s2 = 0;
        const step2 = () => {
          s2 += 25;
          if (s2 >= 850) { setCounts(c => ({...c, escrow: 850})); return; }
          setCounts(c => ({...c, escrow: s2}));
          requestAnimationFrame(step2);
        };
        requestAnimationFrame(step2);
        // Counties count 1..3
        let s3 = 0;
        const step3 = () => {
          s3 += 1;
          if (s3 >= 3) { setCounts(c => ({...c, counties: 3})); return; }
          setCounts(c => ({...c, counties: s3}));
          setTimeout(step3, 400);
        };
        setTimeout(step3, 400);
      }
    }, { threshold: 0.3 });
    obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, [statsVisible]);

  const handleEnterPlatform = (role: 'buyer' | 'farmer' | 'b2b_buyer') => {
    setUserRole(role);
    navigate('/platform/catalog');
  };

  // Carousel slider state for execution mechanics
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselSlides = [
    {
      title: "1. Lock Split Escrow",
      desc: "Buyer commits deposit on secure PayHero contract. Payout is split deterministically (95% farmer / 5% platform) and held locally in virtual Safaricom sandbox wallets.",
      image: "/smart_escrow_mockup.jpg"
    },
    {
      title: "2. Track Production Milestones",
      desc: "Monitor vaccination schedules and Cobb 500 growth weights online. Secure offline sync buffers queue updates without requiring constant network signal.",
      image: "/premium_hero_banner.jpg"
    },
    {
      title: "3. Cold Chain Delivery Release",
      desc: "Once ready date is reached, produce is certified at county hubs, shipped on ice to Nairobi logistics, and funds are automatically released to the farmer.",
      image: "/delivery_fulfillment_flow.jpg"
    }
  ];

  // Accordion state for FAQs
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const faqs = [
    {
      question: "How does ShambaLink protect produce buyers?",
      answer: "Deposits are locked in secure digital escrow. The platform only routes funds to farmers upon verified weight and health inspection certifications at regional county hubs."
    },
    {
      question: "Can I use ShambaLink without internet access?",
      answer: "Yes! Our platform is offline-first. Smallholders can modify listings or register transactions offline. Updates queue inside IndexedDB and sync automatically when signal return."
    },
    {
      question: "What livestock categories are currently supported?",
      answer: "We support bulk Cobb 500 broiler poultry batches, purebred Flemish Giant rabbit weaning litters, and free-range organic Kienyeji egg trays."
    }
  ];

  // Sample projects for the "Projects Closing Soon" section
  const closingProjects = [
    { title: "150 Broilers — Kiambu Batch 4", ready: "Sept 15", pct: 85, r: 128, t: 150, dep: 500 },
    { title: "Rabbit litter × 12 — weaning", ready: "Oct 1", pct: 33, r: 4, t: 12, dep: 300 },
    { title: "60 Kienyeji hens — Nakuru coop", ready: "Sept 28", pct: 61, r: 37, t: 60, dep: 400 },
  ];

  return (
    <div className="landing-earthy min-h-screen relative select-none">
      {/* Grain texture overlay */}
      <div className="grain-overlay" />
      
      {/* ─── Earthy Nav Bar ─── */}
      <header className="sticky top-0 z-30 backdrop-blur-2xl border-b" style={{ 
        backgroundColor: 'rgba(247,241,228,0.055)', 
        borderColor: 'rgba(247,241,228,0.10)' 
      }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, var(--leaf), #5a9362)' }}>
              <Sprout className="w-5.5 h-5.5 text-white font-bold" />
            </div>
            <span style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)', fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
              ShambaLink
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-7 text-[13.5px]" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.65)' }}>
            {["Projects", "Listings", "For Business"].map((l) => (
              <a key={l} className="sl-focusable relative py-1 cursor-pointer transition-colors duration-300 hover:text-[var(--maize)]" style={{ transitionTimingFunction: 'var(--ease-out)' }}>
                {l}
              </a>
            ))}
          </div>

          <button
            onClick={() => handleEnterPlatform('buyer')}
            className="sl-focusable px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] cursor-pointer"
            style={{ 
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'var(--clay)', 
              color: 'var(--parchment)',
              transitionTimingFunction: 'var(--ease-out)',
              boxShadow: 'var(--shadow-glow-clay)' 
            }}
          >
            List your harvest
          </button>
        </div>
      </header>

      {/* ─── Activity Ticker ─── */}
      <div className="overflow-hidden border-b" style={{ backgroundColor: 'rgba(29,23,20,0.95)', borderColor: 'rgba(247,241,228,0.06)' }}>
        <div className="py-2.5 px-0">
          <div className="marquee-track">
            {[
              { icon: '🐔', text: '150 Broilers listed · Kiambu · 2 min ago' },
              { icon: '📦', text: 'Esther Njeri confirmed order · KES 4,500 escrowed' },
              { icon: '🌽', text: 'Maize batch 90kg sold out · Nakuru' },
              { icon: '🐇', text: '12 Rabbit litters pre-order opened · Deposit 30%' },
              { icon: '🥛', text: 'Raw milk 200L — new weekly subscription listed' },
              { icon: '🍅', text: 'Greenhouse Tomatoes Grade A — 7 buyers watching' },
              // duplicate for seamless loop
              { icon: '🐔', text: '150 Broilers listed · Kiambu · 2 min ago' },
              { icon: '📦', text: 'Esther Njeri confirmed order · KES 4,500 escrowed' },
              { icon: '🌽', text: 'Maize batch 90kg sold out · Nakuru' },
              { icon: '🐇', text: '12 Rabbit litters pre-order opened · Deposit 30%' },
              { icon: '🥛', text: 'Raw milk 200L — new weekly subscription listed' },
              { icon: '🍅', text: 'Greenhouse Tomatoes Grade A — 7 buyers watching' },
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-2 px-6 whitespace-nowrap text-xs font-semibold" style={{ color: 'rgba(227,168,87,0.85)', fontFamily: 'var(--font-sans)' }}>
                <span>{item.icon}</span>
                <span>{item.text}</span>
                <span style={{ color: 'rgba(247,241,228,0.15)' }}>·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden" style={{ height: 580 }}>
        {/* Background gradient */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 28%, #3a2e28, var(--soil) 72%)' }} />

        {/* Aurora orbs — cinematic morphing glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="aurora-orb-1 absolute top-[-15%] left-[-10%] w-[55%] h-[55%] rounded-full blur-[100px]" style={{ background: 'radial-gradient(circle, rgba(76,122,82,0.18) 0%, transparent 70%)' }} />
          <div className="aurora-orb-2 absolute top-[10%] right-[-15%] w-[50%] h-[50%] rounded-full blur-[120px]" style={{ background: 'radial-gradient(circle, rgba(181,74,50,0.12) 0%, transparent 70%)' }} />
          <div className="aurora-orb-3 absolute bottom-[-20%] left-[25%] w-[45%] h-[45%] rounded-full blur-[90px]" style={{ background: 'radial-gradient(circle, rgba(227,168,87,0.10) 0%, transparent 70%)' }} />
        </div>
        
        {/* Hero image (subtle) */}
        <div className="absolute inset-0 z-0">
          <img src="/premium_hero_banner.jpg" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--soil), rgba(43,35,32,0.6), rgba(43,35,32,0.3))' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--soil)] via-transparent to-transparent" />
        </div>
        
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--soil)] to-transparent z-[5]" />

        {/* Hero content */}
        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 flex flex-col justify-center">
          <span
            className="text-[11px] font-semibold tracking-[0.22em] uppercase"
            style={{ 
              fontFamily: 'var(--font-sans)', 
              color: 'var(--maize)',
              animation: 'floatUp .6s var(--ease-out) both'
            }}
          >
            Bespoke — not brokered
          </span>

          <h1
            className="font-semibold leading-[1.02] mt-4 max-w-2xl"
            style={{ 
              fontFamily: 'var(--font-serif)',
              color: 'var(--parchment)',
              fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)', 
              letterSpacing: '-0.01em', 
              animation: 'floatUp .75s .05s var(--ease-out) both' 
            }}
          >
            Reserve tomorrow's <span className="text-shimmer">harvest</span>, today.
          </h1>

          <div className="mt-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="text-lg font-semibold" style={{ color: 'rgba(247,241,228,0.5)' }}>Selling:</span>
            <span className="text-xl font-bold" style={{ color: 'var(--maize)' }}>
              {typedText}
              <span style={{ opacity: showCursor ? 1 : 0, color: 'var(--maize)' }}>|</span>
            </span>
          </div>

          <p
            className="mt-5 max-w-md text-[15.5px] leading-relaxed"
            style={{ 
              fontFamily: 'var(--font-sans)',
              color: 'rgba(247,241,228,0.58)',
              animation: 'floatUp .75s .12s var(--ease-out) both'
            }}
          >
            ShambaLink connects verified Kenyan farmers directly to buyers — before the birds are even grown.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4" style={{ animation: 'floatUp .75s .18s var(--ease-out) both' }}>
            <button
              onClick={() => handleEnterPlatform('buyer')}
              className="sl-focusable px-6 py-3.5 rounded-full font-semibold text-[14.5px] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
              style={{ 
                fontFamily: 'var(--font-sans)',
                backgroundColor: 'var(--clay)', 
                color: 'var(--parchment)',
                transitionTimingFunction: 'var(--ease-out)',
                boxShadow: 'var(--shadow-glow-clay)' 
              }}
            >
              Browse projects
            </button>

            <GlassShineCard className="!rounded-full px-5 py-3.5" strength={3}>
              <span className="text-[13px] tabular-nums" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(247,241,228,0.8)' }}>
                1,240 active listings · 312 verified farms
              </span>
            </GlassShineCard>
          </div>
        </div>
      </section>

      {/* Divider line */}
      <div className="h-px max-w-6xl mx-auto" style={{ background: 'linear-gradient(to right, transparent, rgba(247,241,228,0.10), transparent)' }} />

      {/* ─── Main Content ─── */}
      <main className="max-w-6xl mx-auto px-6 space-y-20 relative z-10">

        {/* ─── Projects Closing Soon (NEW — from friend's design) ─── */}
        <section className="pt-16">
          <div className="flex items-baseline justify-between mb-6">
            <h2
              className="text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.60)' }}
            >
              Projects closing soon
            </h2>
            <a
              className="sl-focusable text-[13px] transition-colors duration-300 cursor-pointer"
              onClick={() => handleEnterPlatform('buyer')}
              style={{ fontFamily: 'var(--font-sans)', color: 'var(--water)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--maize)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--water)')}
            >
              View all →
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {closingProjects.map((p) => (
              <GlassShineCard key={p.title} className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ fontFamily: 'var(--font-sans)', color: 'var(--maize)' }}>
                    Project
                  </span>
                  <span className="text-[11px]" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.55)' }}>
                    Ready {p.ready}
                  </span>
                </div>
                <h3 className="text-[19px] leading-snug" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
                  {p.title}
                </h3>
                <SiloFillMeter percent={p.pct} unitsReserved={p.r} unitsTotal={p.t} />
                <button 
                  onClick={() => handleEnterPlatform('buyer')}
                  className="sl-focusable w-full py-3 rounded-[16px] text-[13.5px] font-semibold transition-all duration-300 active:scale-[0.98] cursor-pointer"
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: 'var(--clay)',
                    color: 'var(--parchment)',
                    transitionTimingFunction: 'var(--ease-out)' 
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--clay-bright)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--clay)')}
                >
                  Reserve — KES {p.dep} deposit
                </button>
              </GlassShineCard>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="h-px max-w-6xl mx-auto" style={{ background: 'linear-gradient(to right, transparent, rgba(247,241,228,0.10), transparent)' }} />

        {/* ─── Dynamic Statistics Ribbon ─── */}
        <section ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Users, value: counts.farmers > 0 ? counts.farmers + '+' : '0+', label: "Vetted Farmers" },
            { icon: Landmark, value: counts.escrow > 0 ? 'KES ' + counts.escrow + 'k+' : 'KES 0k+', label: "Escrow Transacted" },
            { icon: Globe, value: counts.counties > 0 ? counts.counties + ' Counties' : '0 Counties', label: "Nairobi, Kiambu, Nakuru" },
          ].map((stat) => (
            <GlassShineCard key={stat.label} className="p-5" strength={4}>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ 
                  backgroundColor: 'rgba(76,122,82,0.15)', 
                  border: '1px solid rgba(76,122,82,0.25)' 
                }}>
                  <stat.icon className="w-5 h-5" style={{ color: 'var(--leaf)' }} />
                </div>
                <div>
                  <h4 className="text-xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
                    {stat.value}
                  </h4>
                  <p className="text-[10px] uppercase font-bold tracking-wider" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
                    {stat.label}
                  </p>
                </div>
              </div>
            </GlassShineCard>
          ))}
        </section>

        {/* ─── Portal Personas Selector ─── */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
              Choose Your Gateway
            </h3>
            <p className="text-xs font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
              ShambaLink serves three distinct agricultural ecosystem participants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: "Produce Consumer", desc: "Forward-buy dressed poultry or rabbit batches, trace exact county coordinates on interactive maps, and purchase via secure M-Pesa STK.", cta: "Launch B2C Portal", role: 'buyer' as const },
              { icon: BarChart3, title: "Wholesale B2B Hub", desc: "Hotel and restaurant procurement networks can broadcast volume RFQ specifications, invite bidding rounds, and contract bulk supply orders.", cta: "Launch B2B Engine", role: 'b2b_buyer' as const },
              { icon: Sprout, title: "Smallholder Farmer", desc: "Register your shamba, list active batches, receive direct SMS/toolkit split M-Pesa payments, and manage orders with offline sync buffers.", cta: "Access Farmer Portal", role: 'farmer' as const, primary: true },
            ].map((persona) => (
              <div key={persona.title} className="premium-card p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ 
                    backgroundColor: 'rgba(76,122,82,0.12)', 
                    border: '1px solid rgba(76,122,82,0.2)' 
                  }}>
                    <persona.icon className="w-5 h-5" style={{ color: 'var(--leaf)' }} />
                  </div>
                  <h4 className="font-bold text-base" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
                    {persona.title}
                  </h4>
                  <p className="text-xs leading-relaxed font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
                    {persona.desc}
                  </p>
                </div>
                <button
                  onClick={() => handleEnterPlatform(persona.role)}
                  className="w-full font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center space-x-1 cursor-pointer"
                  style={persona.primary ? {
                    fontFamily: 'var(--font-sans)',
                    background: 'linear-gradient(135deg, var(--leaf), #5a9362)',
                    color: 'var(--parchment)',
                  } : {
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: 'rgba(43,35,32,0.7)',
                    color: 'var(--parchment)',
                    border: '1px solid rgba(247,241,228,0.08)',
                  }}
                >
                  <span>{persona.cta}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Interactive GPS Teaser Map ─── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[9px] uppercase font-black" style={{ 
              backgroundColor: 'rgba(76,122,82,0.12)', 
              border: '1px solid rgba(76,122,82,0.2)', 
              fontFamily: 'var(--font-sans)', 
              color: 'var(--leaf)' 
            }}>
              <MapPin className="w-3 h-3" />
              <span>County Geolocation</span>
            </div>
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
              Interactive Regional Grid
            </h3>
            <p className="text-xs leading-relaxed font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
              ShambaLink maps regional smallholders into dynamic digital hubs. Click on local active markers on the teaser map layer to preview county supply status and coordinates before accessing the main exchange.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LandingGPSPreview />
          </div>
        </section>

        {/* ─── Immersive Execution Slide Carousel ─── */}
        <section className="space-y-6 p-6 md:p-10 rounded-[22px] border" style={{ 
          backgroundColor: 'rgba(29,23,20,0.4)', 
          borderColor: 'rgba(247,241,228,0.05)' 
        }}>
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
              Interactive Fulfillment Flow
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
              How ShambaLink secures bulk produce and payouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
            {/* Slide Image */}
            <div className="w-full h-64 rounded-[16px] overflow-hidden border border-white/5 relative shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={carouselIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={carouselSlides[carouselIndex].image} 
                  alt="Process slide" 
                  className="w-full h-full object-cover" 
                />
              </AnimatePresence>
            </div>

            {/* Slide Text & Navigation */}
            <div className="space-y-5 flex flex-col justify-between h-full py-2">
              <div className="space-y-3">
                <h4 className="text-lg tracking-tight" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)', fontWeight: 600 }}>
                  {carouselSlides[carouselIndex].title}
                </h4>
                <p className="text-xs leading-relaxed font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
                  {carouselSlides[carouselIndex].desc}
                </p>
              </div>

              {/* Slide Dots */}
              <div className="flex space-x-2.5 pt-4">
                {carouselSlides.map((slide, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCarouselIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      carouselIndex === idx ? 'w-8' : 'w-2.5 hover:opacity-70'
                    }`}
                    style={{ 
                      backgroundColor: carouselIndex === idx ? 'var(--maize)' : 'rgba(247,241,228,0.15)',
                    }}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── Expandable FAQs Accordion ─── */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
              Frequently Asked Questions
            </h3>
            <p className="text-xs font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
              Answers to essential ecosystem and contract inquiries.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-[16px] overflow-hidden transition-all duration-300"
                  style={{ 
                    border: '1px solid rgba(247,241,228,0.06)', 
                    backgroundColor: 'rgba(29,23,20,0.5)' 
                  }}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full px-5 py-4 text-left flex justify-between items-center cursor-pointer transition-colors duration-200"
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(43,35,32,0.5)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--parchment)' }}>
                      {faq.question}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isOpen ? 'rotate-90' : ''
                    }`} style={{ color: 'var(--maize)' }} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 pt-1 text-xs leading-relaxed font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── Customer Trust Stories ─── */}
        <section className="space-y-6 pb-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--parchment)' }}>
              Trust Stories from Shambas
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.45)' }}>
              Vetted customer success highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { quote: "As a buyer in Nairobi, buying Cobb 500 chickens was always high risk. ShambaLink lets me lock deposits under county checks. Payout release is seamless!", name: "John Kamau", role: "Produce Buyer, Nairobi", initial: "J" },
              { quote: "I was skeptical about accepting digital pre-orders. But the M-Pesa STK split payouts have been flawless. I've sold two complete rabbit litters already.", name: "Mama Beatrice", role: "Poultry Smallholder, Kiambu", initial: "B" },
            ].map((t) => (
              <div key={t.name} className="premium-card p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex" style={{ color: 'var(--maize)' }}>
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4" style={{ fill: 'var(--maize)' }} />)}
                  </div>
                  <p className="text-xs leading-relaxed italic font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.65)' }}>
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-2.5 pt-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" style={{ backgroundColor: 'var(--leaf)', color: 'var(--parchment)' }}>
                    {t.initial}
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--parchment)' }}>
                      {t.name}
                    </h5>
                    <span className="text-[9px] font-bold block" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.35)' }}>
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Testimonial Marquee Ribbon ─── */}
        <section className="overflow-hidden py-4 -mx-6">
          {/* Row 1: left scroll */}
          <div className="overflow-hidden mb-3">
            <div className="marquee-track">
              {['"ShambaLink gave me buyers I never had before"', '"Secure M-Pesa escrow changed my business"', '"I found Nairobi buyers in 24 hours"', '"Pre-orders let me plan my farm seasons"', '"The deposit system protects both sides"', '"Grade A certification boosted my prices"',
                '"ShambaLink gave me buyers I never had before"', '"Secure M-Pesa escrow changed my business"', '"I found Nairobi buyers in 24 hours"', '"Pre-orders let me plan my farm seasons"', '"The deposit system protects both sides"', '"Grade A certification boosted my prices"',
              ].map((q, i) => (
                <span key={i} className="inline-flex items-center px-5 py-2.5 mx-2 rounded-full border text-xs font-semibold whitespace-nowrap" style={{ borderColor: 'rgba(247,241,228,0.08)', backgroundColor: 'rgba(43,35,32,0.6)', color: 'rgba(247,241,228,0.7)', fontFamily: 'var(--font-sans)' }}>
                  {q}
                </span>
              ))}
            </div>
          </div>
          {/* Row 2: right scroll (reverse direction) */}
          <div className="overflow-hidden" style={{ direction: 'rtl' }}>
            <div className="marquee-track" style={{ direction: 'ltr' }}>
              {['"Trust is everything in farm commerce"', '"My rabbit litter sold out in 2 days!"', '"Cold chain delivery was seamless"', '"KES 850k transacted and zero disputes"', '"This is the future of Kenyan farming"', '"Best agricultural platform in East Africa"',
                '"Trust is everything in farm commerce"', '"My rabbit litter sold out in 2 days!"', '"Cold chain delivery was seamless"', '"KES 850k transacted and zero disputes"', '"This is the future of Kenyan farming"', '"Best agricultural platform in East Africa"',
              ].map((q, i) => (
                <span key={i} className="inline-flex items-center px-5 py-2.5 mx-2 rounded-full border text-xs font-semibold whitespace-nowrap" style={{ borderColor: 'rgba(227,168,87,0.12)', backgroundColor: 'rgba(43,35,32,0.5)', color: 'rgba(227,168,87,0.65)', fontFamily: 'var(--font-sans)' }}>
                  {q}
                </span>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ─── Footer ─── */}
      <footer className="py-8 mt-12 relative z-10 text-xs" style={{ borderTop: '1px solid rgba(247,241,228,0.06)', backgroundColor: 'var(--soil-deep)' }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4" style={{ fontFamily: 'var(--font-sans)', color: 'rgba(247,241,228,0.35)' }}>
          <span>&copy; 2026 ShambaLink. Vetted local agriculture solutions.</span>
          <div className="flex space-x-4">
            <span className="cursor-pointer transition-colors duration-200" onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--parchment)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(247,241,228,0.35)')}>Security Protocol</span>
            <span>&bull;</span>
            <span className="cursor-pointer transition-colors duration-200" onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--parchment)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(247,241,228,0.35)')}>Offline Sync Mechanics</span>
            <span>&bull;</span>
            <span className="cursor-pointer transition-colors duration-200" onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--parchment)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(247,241,228,0.35)')}>Split Webhooks</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
