import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../atoms/Button';

export interface PremiumCardProps extends HTMLMotionProps<"div"> {
  glowColor?: 'emerald' | 'amber' | 'rose' | 'blue' | 'purple';
  active?: boolean;
}

const glowStyles = {
  emerald: 'rgba(16, 185, 129, 0.25)',
  amber: 'rgba(245, 158, 11, 0.25)',
  rose: 'rgba(244, 63, 94, 0.25)',
  blue: 'rgba(59, 130, 246, 0.25)',
  purple: 'rgba(168, 85, 247, 0.25)',
};

const hoverGlowStyles = {
  emerald: 'rgba(16, 185, 129, 0.45)',
  amber: 'rgba(245, 158, 11, 0.45)',
  rose: 'rgba(244, 63, 94, 0.45)',
  blue: 'rgba(59, 130, 246, 0.45)',
  purple: 'rgba(168, 85, 247, 0.45)',
};

const borderGlowColors = {
  emerald: 'from-emerald-500/40',
  amber: 'from-amber-500/40',
  rose: 'from-rose-500/40',
  blue: 'from-blue-500/40',
  purple: 'from-purple-500/40',
};

export const PremiumCard = React.forwardRef<HTMLDivElement, PremiumCardProps>(
  ({ className, glowColor = 'emerald', active = false, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover="hover"
        className={cn(
          'relative rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-white/5 transition-colors duration-500 overflow-hidden group cursor-pointer',
          active && 'border-white/20',
          className
        )}
        {...props}
      >
        <motion.div
          variants={{
            hover: {
              opacity: 1,
              boxShadow: `0 0 40px ${hoverGlowStyles[glowColor]}`,
            },
          }}
          initial={{ opacity: active ? 0.5 : 0 }}
          animate={{
            opacity: active ? 0.8 : 0,
            boxShadow: `0 0 20px ${glowStyles[glowColor]}`,
          }}
          className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none z-0"
        />
        
        {/* Animated moving border highlight */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className={cn(
              'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-to-br via-transparent to-transparent opacity-30',
              borderGlowColors[glowColor]
            )}
          />
        </div>
        
        {/* Inner black mask to hide the moving border internally */}
        <div className="absolute inset-[1px] bg-slate-900/90 rounded-[15px] z-0 pointer-events-none" />

        <div className="relative z-10 p-6">{children}</div>
      </motion.div>
    );
  }
);
PremiumCard.displayName = 'PremiumCard';
