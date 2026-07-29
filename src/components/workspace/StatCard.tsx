import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export type StatTone = 'neutral' | 'success' | 'warning' | 'danger';

export interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  /** Small helper text under the value, e.g. "Last 30 days" */
  hint?: string;
  tone?: StatTone;
  trend?: {
    direction: 'up' | 'down';
    value: string;
  };
  /**
   * Optional custom visual (e.g. a sparkline) rendered where the trend
   * chip would normally sit. Lets a page keep a richer per-metric detail
   * without abandoning the shared card frame.
   */
  chart?: ReactNode;
  key?: string;
}

const TONE_STYLES: Record<StatTone, { iconBg: string; iconText: string; ring: string }> = {
  neutral: {
    iconBg: 'bg-white/[0.06]',
    iconText: 'text-neutral-300',
    ring: 'border-white/5',
  },
  success: {
    iconBg: 'bg-emerald-500/10',
    iconText: 'text-emerald-400',
    ring: 'border-emerald-500/15',
  },
  warning: {
    iconBg: 'bg-amber-500/10',
    iconText: 'text-amber-400',
    ring: 'border-amber-500/15',
  },
  danger: {
    iconBg: 'bg-rose-500/10',
    iconText: 'text-rose-400',
    ring: 'border-rose-500/15',
  },
};

export default function StatCard({ icon: Icon, label, value, hint, tone = 'neutral', trend, chart }: StatCardProps) {
  const styles = TONE_STYLES[tone];

  return (
    <div className={`rounded-2xl border ${styles.ring} bg-white/[0.03] p-4 flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 rounded-xl ${styles.iconBg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${styles.iconText}`} />
        </div>
        {chart}
        {!chart && trend && (
          <span
            className={`flex items-center gap-0.5 text-[10px] font-black ${
              trend.direction === 'up' ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {trend.direction === 'up' ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {trend.value}
          </span>
        )}
      </div>
      <div>
        <p className="text-xl font-black text-white leading-none">{value}</p>
        <p className="text-[11px] text-neutral-400 font-bold uppercase tracking-wide mt-1.5">{label}</p>
        {hint && <p className="text-[10px] text-neutral-600 font-semibold mt-0.5">{hint}</p>}
      </div>
    </div>
  );
}
