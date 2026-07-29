import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './Button';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const sizeStyles = {
  sm: 'h-9 text-sm px-3',
  md: 'h-12 text-base px-4',
  lg: 'h-14 text-lg px-5',
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      size = 'md',
      fullWidth = true,
      type = 'text',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${React.useId()}`;
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isPassword = type === 'password';

    const inputType = isPassword ? (isPasswordVisible ? 'text' : 'password') : type;

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full', className)}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-slate-300 ml-1">
            {label}
          </label>
        )}
        
        <div className="relative group">
          <motion.div
            initial={false}
            animate={{
              boxShadow: isFocused 
                ? error 
                  ? '0 0 0 2px rgba(244,63,94,0.3)' 
                  : '0 0 0 2px rgba(16,185,129,0.3)' 
                : '0 0 0 0px rgba(0,0,0,0)'
            }}
            className={cn(
              'absolute inset-0 rounded-xl transition-colors duration-200 pointer-events-none',
              error ? 'border border-rose-500/50 bg-rose-500/5' : 'border border-slate-700 bg-slate-900/50',
              isFocused && !error && 'border-emerald-500/50 bg-slate-900'
            )}
          />

          <div className="relative flex items-center">
            {leftIcon && (
              <div className="absolute left-0 pl-3 flex items-center justify-center text-slate-400 pointer-events-none">
                {leftIcon}
              </div>
            )}

            <input
              ref={ref}
              id={inputId}
              type={inputType}
              onFocus={(e) => {
                setIsFocused(true);
                props.onFocus?.(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                props.onBlur?.(e);
              }}
              className={cn(
                'w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none relative z-10',
                sizeStyles[size],
                leftIcon ? 'pl-10' : '',
                (rightIcon || isPassword || error) ? 'pr-12' : '',
                'rounded-xl transition-all'
              )}
              {...props}
            />

            <div className="absolute right-0 pr-3 flex items-center justify-center gap-2 z-20">
              {error && <AlertCircle className="w-5 h-5 text-rose-500" />}
              {isPassword && (
                <button
                  type="button"
                  tabIndex={-1}
                  className="text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                >
                  {isPasswordVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              )}
              {rightIcon && !isPassword && <span className="text-slate-400">{rightIcon}</span>}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {(error || helperText) && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={cn(
                'text-xs ml-1 mt-0.5',
                error ? 'text-rose-400' : 'text-slate-400'
              )}
            >
              {error || helperText}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
Input.displayName = 'Input';
