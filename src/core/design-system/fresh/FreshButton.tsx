import React from 'react';

interface FreshButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const FreshButton: React.FC<FreshButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg active:scale-[0.98]";
  
  const variants = {
    primary: "bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-600 hover:to-emerald-500 text-white shadow-md shadow-green-500/20 hover:shadow-lg hover:shadow-green-500/30",
    secondary: "bg-white/70 backdrop-blur-md dark:bg-zinc-900/70 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-800 dark:text-zinc-100 hover:bg-white dark:hover:bg-zinc-800 hover:border-green-500/30",
    ghost: "text-zinc-600 dark:text-zinc-400 hover:bg-green-50/50 dark:hover:bg-green-500/10 hover:text-green-600 dark:hover:text-green-400",
    danger: "bg-gradient-to-r from-rose-500 to-red-400 text-white shadow-md shadow-rose-500/20 hover:shadow-lg hover:shadow-rose-500/30"
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-base px-6 py-3 gap-2.5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
