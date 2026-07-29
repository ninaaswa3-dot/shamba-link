import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from './Button';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'outline' | 'glass';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLMotionProps<"span"> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  pulse?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/25 font-bold',
  warning: 'bg-amber-500/15 text-amber-800 border border-amber-500/25 font-bold',
  danger: 'bg-rose-500/15 text-rose-800 border border-rose-500/25 font-bold',
  info: 'bg-teal-500/15 text-teal-800 border border-teal-500/25 font-bold',
  neutral: 'bg-slate-100 text-slate-700 border border-slate-200 font-semibold',
  outline: 'bg-transparent text-slate-700 border border-slate-300 font-semibold',
  glass: 'bg-white/80 text-slate-800 backdrop-blur-md border border-emerald-100 shadow-sm font-bold',
};

const dotColors: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  info: 'bg-teal-500',
  neutral: 'bg-slate-400',
  outline: 'bg-slate-400',
  glass: 'bg-emerald-500',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px] font-semibold',
  md: 'px-2.5 py-1 text-xs font-medium',
  lg: 'px-3 py-1.5 text-sm font-medium',
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'neutral',
      size = 'md',
      dot = false,
      pulse = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full whitespace-nowrap',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span className="relative flex h-2 w-2">
            {pulse && (
              <span
                className={cn(
                  'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                  dotColors[variant]
                )}
              />
            )}
            <span
              className={cn(
                'relative inline-flex rounded-full h-2 w-2',
                dotColors[variant]
              )}
            />
          </span>
        )}
        {children}
      </motion.span>
    );
  }
);
Badge.displayName = 'Badge';
