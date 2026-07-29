import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from './Button';

export interface CardProps extends HTMLMotionProps<"div"> {
  hoverEffect?: 'none' | 'glow' | 'lift' | 'scale';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  border?: 'none' | 'subtle' | 'glow';
  glass?: boolean;
}

const hoverStyles = {
  none: '',
  glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 transition-all duration-500',
  lift: 'hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300',
  scale: 'hover:scale-[1.02] transition-transform duration-300',
};

const paddingStyles = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-8 sm:p-10',
  xl: 'p-12 sm:p-14',
};

const borderStyles = {
  none: 'border-transparent',
  subtle: 'border-white/5',
  glow: 'border-emerald-500/20',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      hoverEffect = 'none',
      padding = 'md',
      border = 'subtle',
      glass = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl relative overflow-hidden',
          glass 
            ? 'bg-slate-900/40 backdrop-blur-xl' 
            : 'bg-slate-900',
          'border',
          borderStyles[border],
          paddingStyles[padding],
          hoverStyles[hoverEffect],
          className
        )}
        {...props}
      >
        {glass && (
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        )}
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);
Card.displayName = 'Card';
