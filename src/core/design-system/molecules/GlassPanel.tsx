import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../atoms/Button';

export interface GlassPanelProps extends HTMLMotionProps<"div"> {
  intensity?: 'low' | 'medium' | 'high';
  tint?: 'emerald' | 'slate' | 'rose' | 'amber' | 'blue' | 'none';
  animated?: boolean;
}

export const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  (
    {
      className,
      intensity = 'medium',
      tint = 'slate',
      animated = false,
      children,
      ...props
    },
    ref
  ) => {
    const intensityStyles = {
      low: 'backdrop-blur-md bg-opacity-20',
      medium: 'backdrop-blur-xl bg-opacity-40',
      high: 'backdrop-blur-2xl bg-opacity-60',
    };

    const tintStyles = {
      none: 'bg-white/5 border-white/10',
      emerald: 'bg-emerald-900/20 border-emerald-500/20 shadow-[0_8px_32px_rgba(16,185,129,0.1)]',
      slate: 'bg-slate-900/40 border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.3)]',
      rose: 'bg-rose-900/20 border-rose-500/20 shadow-[0_8px_32px_rgba(244,63,94,0.1)]',
      amber: 'bg-amber-900/20 border-amber-500/20 shadow-[0_8px_32px_rgba(245,158,11,0.1)]',
      blue: 'bg-blue-900/20 border-blue-500/20 shadow-[0_8px_32px_rgba(59,130,246,0.1)]',
    };

    return (
      <motion.div
        ref={ref}
        initial={animated ? { opacity: 0, y: 20 } : false}
        animate={animated ? { opacity: 1, y: 0 } : false}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'relative rounded-3xl border overflow-hidden',
          intensityStyles[intensity],
          tintStyles[tint],
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none" />
        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    );
  }
);
GlassPanel.displayName = 'GlassPanel';
