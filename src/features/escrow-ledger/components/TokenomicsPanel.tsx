import React from 'react';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { Coins, TrendingUp, Lock, PieChart, Activity } from 'lucide-react';

export const TokenomicsPanel: React.FC = () => {
  return (
    <FreshCard className="h-full flex flex-col" variant="glass">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            Platform Tokenomics & Staking
          </h3>
          <p className="text-xs text-neutral-400">Total Value Locked (TVL) and yield analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-600/5 border border-amber-500/20 rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <Lock className="w-24 h-24 text-amber-500" />
          </div>
          <span className="text-xs text-amber-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4" /> Total Value Locked
          </span>
          <span className="text-3xl font-black text-white font-mono">$4,250,000</span>
          <span className="text-xs text-neutral-400 mt-2">Across 1,240 active escrow contracts</span>
        </div>

        <div className="bg-gradient-to-br from-emerald-500/10 to-teal-600/5 border border-emerald-500/20 rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <TrendingUp className="w-24 h-24 text-emerald-500" />
          </div>
          <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Avg Yield (APY)
          </span>
          <span className="text-3xl font-black text-white font-mono">12.4%</span>
          <span className="text-xs text-neutral-400 mt-2">Based on platform staking rewards</span>
        </div>

        <div className="col-span-2 bg-black/40 border border-white/10 rounded-2xl p-4">
          <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-4 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-purple-400" /> Liquidity Pool Distribution
          </h4>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white font-bold">Mavuno Treasury (KES)</span>
                <span className="text-neutral-400 font-mono">60%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white font-bold">USDC Liquidity Pair</span>
                <span className="text-neutral-400 font-mono">25%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white font-bold">Community Staking</span>
                <span className="text-neutral-400 font-mono">15%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FreshCard>
  );
};
