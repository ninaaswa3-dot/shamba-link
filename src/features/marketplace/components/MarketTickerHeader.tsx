import React from 'react';
import { TrendingUp, TrendingDown, Vault, Activity, MapPin, ShieldCheck, Sparkles } from 'lucide-react';

interface TickerItem {
  id: string;
  crop: string;
  location: string;
  price: string;
  change: string;
  isUp: boolean;
}

const TICKER_ITEMS: TickerItem[] = [
  { id: '1', crop: 'Yellow Maize', location: 'Nakuru', price: 'KES 3,400 / 90kg', change: '+2.4%', isUp: true },
  { id: '2', crop: 'Hass Avocados', location: "Murang'a", price: 'KES 150 / kg', change: '+4.1%', isUp: true },
  { id: '3', crop: 'Fresh Cow Milk', location: 'Kiambu', price: 'KES 65 / L', change: '0.0%', isUp: true },
  { id: '4', crop: 'Shangi Potatoes', location: 'Nyandarua', price: 'KES 2,800 / bag', change: '+1.8%', isUp: true },
  { id: '5', crop: 'Dry Beans (Wairimu)', location: 'Machakos', price: 'KES 8,500 / 90kg', change: '-1.2%', isUp: false },
  { id: '6', crop: 'Red Bulb Onions', location: 'Kajiado', price: 'KES 120 / kg', change: '+5.3%', isUp: true },
  { id: '7', crop: 'French Beans (Export)', location: 'Kirinyaga', price: 'KES 220 / kg', change: '+3.0%', isUp: true },
];

export const MarketTickerHeader: React.FC = () => {
  return (
    <div className="w-full rounded-2xl bg-slate-950/90 text-white p-2.5 sm:p-3 border border-emerald-500/30 backdrop-blur-xl shadow-lg relative overflow-hidden mb-6 group">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent z-10" />
      <div className="absolute -top-4 left-1/3 w-64 h-16 bg-emerald-500/10 blur-2xl rounded-full pointer-events-none" />
      {/* Ambient background light beam */}
      <div className="absolute top-0 left-1/4 w-64 h-full bg-emerald-500/10 blur-xl pointer-events-none -z-10" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        
        {/* Left Telemetry Badges */}
        <div className="flex items-center gap-3 shrink-0 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-mono font-bold shrink-0">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>LIVE TELEMETRY</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-300 shrink-0">
            <span className="flex items-center gap-1 text-emerald-400">
              <Vault className="w-3.5 h-3.5" />
              <span>Escrow Vaults:</span>
            </span>
            <span className="font-mono text-white font-extrabold">KES 14.8M</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] font-bold text-slate-300 shrink-0">
            <span className="flex items-center gap-1 text-amber-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>Active Hubs:</span>
            </span>
            <span className="font-mono text-white font-extrabold">47 Counties</span>
          </div>
        </div>

        {/* Right Live Scrolling Ticker */}
        <div className="flex-1 overflow-hidden relative w-full md:max-w-3xl">
          <div className="flex items-center gap-6 animate-scroll-ticker whitespace-nowrap">
            {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="inline-flex items-center gap-2 text-[11px] font-medium bg-slate-900/80 hover:bg-slate-800/90 hover:border-emerald-500/50 transition-all duration-300 px-3 py-1 rounded-xl border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] shrink-0 cursor-pointer">
                <span className="font-bold text-white">{item.crop}</span>
                <span className="text-slate-400 text-[10px]">({item.location})</span>
                <span className="font-mono text-emerald-300 font-extrabold">{item.price}</span>
                <span className={`inline-flex items-center text-[10px] font-mono font-bold ${item.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {item.isUp ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
