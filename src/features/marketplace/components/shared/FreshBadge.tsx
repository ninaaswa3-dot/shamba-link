import React from 'react';

export interface FreshBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  pill?: boolean;
}

export const FreshBadge: React.FC<FreshBadgeProps> = ({
  children,
  variant = 'neutral',
  pill = true,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center text-[10px] font-black uppercase tracking-wider border';
  const pillStyles = pill ? 'rounded-full px-2.5 py-0.5' : 'rounded px-2 py-0.5';

  const variants = {
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
    danger: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
    info: 'bg-teal-500/15 text-teal-700 border-teal-500/25',
    neutral: 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10',
  };

  return (
    <span
      className={`${baseStyles} ${pillStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
