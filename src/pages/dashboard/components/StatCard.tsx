import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number; // percentage, positive or negative
  trendLabel?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendLabel }) => {
  return (
    <div className="ledger-card p-6 flex flex-col justify-between transition-all hover:border-emerald-500">
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 border border-emerald-300 flex items-center justify-center text-emerald-800 shadow-sm">
          <Icon className="w-5.5 h-5.5" />
        </div>
        {trend !== undefined && (
          <div
            className={`flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
              trend >= 0
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-rose-100 text-rose-800 border border-rose-200'
            }`}
          >
            {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">{title}</h4>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold font-mono text-slate-900 tracking-tight">{value}</span>
          {trendLabel && <span className="text-xs text-slate-500 font-medium">{trendLabel}</span>}
        </div>
      </div>
    </div>
  );
};
