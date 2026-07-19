import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderAction {
  label: string;
  onClick: () => void;
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary';
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  primaryAction?: PageHeaderAction;
  /** Extra buttons/controls rendered next to the primary action */
  secondaryContent?: ReactNode;
}

/**
 * Standard header for a workspace page (Marketplace, Dashboard, Wallet, B2B
 * Hub...). Reserves the serif display font for exactly one place per page —
 * the title — so it reads as an intentional premium touch rather than
 * bleeding into every label on the screen.
 */
export default function PageHeader({
  title,
  subtitle,
  icon: Icon,
  primaryAction,
  secondaryContent,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-emerald-400" />
          </div>
        )}
        <div>
          <h1
            className="text-2xl font-black text-white tracking-tight leading-tight"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-neutral-400 font-semibold mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {(primaryAction || secondaryContent) && (
        <div className="flex items-center gap-2 shrink-0">
          {secondaryContent}
          {primaryAction && (
            <button
              onClick={primaryAction.onClick}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                primaryAction.variant === 'secondary'
                  ? 'bg-white/[0.05] border border-white/10 text-white hover:bg-white/[0.08]'
                  : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 shadow-lg shadow-emerald-500/10'
              }`}
            >
              {primaryAction.icon && <primaryAction.icon className="w-3.5 h-3.5" />}
              {primaryAction.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
