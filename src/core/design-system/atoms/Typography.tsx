import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from './Button';

type ElementProps<T extends 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'> = HTMLMotionProps<T>;

export interface TypographyProps extends ElementProps<"h1"> {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'lead' | 'large' | 'small' | 'muted';
  as?: React.ElementType;
  gradient?: boolean;
}

export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = 'p', as, gradient, children, ...props }, ref) => {
    const Component = as || (
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(variant) ? variant : 'p'
    );

    const variants = {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
      h2: 'scroll-m-20 border-b border-white/10 pb-2 text-3xl font-semibold tracking-tight first:mt-0',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      h5: 'scroll-m-20 text-lg font-semibold tracking-tight',
      h6: 'scroll-m-20 text-base font-semibold tracking-tight',
      p: 'leading-7',
      lead: 'text-xl text-slate-400',
      large: 'text-lg font-semibold',
      small: 'text-sm font-medium leading-none',
      muted: 'text-sm text-slate-400',
    };

    const gradientClass = gradient 
      ? 'bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400'
      : 'text-slate-100';

    const MotionComponent = motion(Component as string);

    return (
      <MotionComponent
        ref={ref}
        className={cn(variants[variant], gradientClass, className)}
        {...props}
      >
        {children}
      </MotionComponent>
    );
  }
);
Typography.displayName = 'Typography';
