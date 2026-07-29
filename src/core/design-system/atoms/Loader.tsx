import React from 'react';
import { motion } from 'motion/react';
import { cn } from './Button';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'pulse' | 'shimmer' | 'orbit';
  color?: 'primary' | 'white' | 'muted';
  className?: string;
  text?: string;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'spinner',
  color = 'primary',
  className,
  text,
}) => {
  const sizeMap = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  const colorMap = {
    primary: 'text-emerald-500 border-emerald-500',
    white: 'text-white border-white',
    muted: 'text-slate-500 border-slate-500',
  };

  const sClass = sizeMap[size];
  const cClass = colorMap[color];

  const renderSpinner = () => (
    <div className={cn('relative', sClass, className)}>
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className={cn(
          'block h-full w-full rounded-full border-2 border-t-transparent',
          cClass
        )}
      />
    </div>
  );

  const renderDots = () => {
    const dotSize = {
      sm: 'h-1 w-1',
      md: 'h-2 w-2',
      lg: 'h-3 w-3',
      xl: 'h-4 w-4',
    }[size];

    return (
      <div className={cn('flex items-center gap-1.5', className)}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              y: ['0%', '-50%', '0%'],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
            className={cn('rounded-full bg-current', dotSize, colorMap[color].split(' ')[0])}
          />
        ))}
      </div>
    );
  };

  const renderOrbit = () => (
    <div className={cn('relative flex items-center justify-center', sClass, className)}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        className={cn('absolute h-full w-full rounded-full border border-dashed opacity-30', cClass)}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
        className={cn('absolute h-[70%] w-[70%] rounded-full border border-dotted opacity-60', cClass)}
      />
      <motion.div
        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        className={cn('h-[30%] w-[30%] rounded-full bg-current', colorMap[color].split(' ')[0])}
      />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {variant === 'spinner' && renderSpinner()}
      {variant === 'dots' && renderDots()}
      {variant === 'orbit' && renderOrbit()}
      {text && <span className={cn('text-sm font-medium animate-pulse', colorMap[color].split(' ')[0])}>{text}</span>}
    </div>
  );
};
