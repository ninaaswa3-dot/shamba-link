import type { ReactNode } from 'react';

interface WorkspaceSectionAction {
  label: string;
  onClick: () => void;
}

interface WorkspaceSectionProps {
  title?: string;
  action?: WorkspaceSectionAction;
  children: ReactNode;
  /** Set false for sections that provide their own container styling */
  bordered?: boolean;
  className?: string;
}

export default function WorkspaceSection({
  title,
  action,
  children,
  bordered = true,
  className = '',
}: WorkspaceSectionProps) {
  return (
    <section className={`mb-6 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-3">
          {title && <h3 className="text-sm font-black text-white tracking-wide">{title}</h3>}
          {action && (
            <button
              onClick={action.onClick}
              className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              {action.label}
            </button>
          )}
        </div>
      )}
      <div
        className={
          bordered
            ? 'rounded-2xl border border-white/5 bg-white/[0.02] p-5'
            : ''
        }
      >
        {children}
      </div>
    </section>
  );
}
