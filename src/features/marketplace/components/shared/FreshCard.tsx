import React from 'react';

export interface FreshCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  interactive?: boolean;
}

export const FreshCard: React.FC<FreshCardProps> = ({
  children,
  glass = false,
  interactive = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-3xl border transition-all duration-300';
  const glassStyles = glass 
    ? 'agri-glass-card' 
    : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10 shadow-sm';
  const interactiveStyles = interactive
    ? 'hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl'
    : '';

  return (
    <div
      className={`${baseStyles} ${glassStyles} ${interactiveStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
