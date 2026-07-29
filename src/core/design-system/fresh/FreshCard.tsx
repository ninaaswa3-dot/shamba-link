import React from 'react';

interface FreshCardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverEffect?: boolean;
}

export const FreshCard: React.FC<FreshCardProps> = ({
  children,
  padding = 'md',
  hoverEffect = true, // Default to true to give everything that floaty premium feel
  className = '',
  ...props
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  // Universal glassmorphism for all tiles
  return (
    <div 
      className={`agri-glass-card rounded-2xl overflow-hidden ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
