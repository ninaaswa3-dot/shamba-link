import React from 'react';
import { motion } from 'motion/react';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  glowColor?: string;
  enableShimmer?: boolean;
  onAnimationComplete?: () => void;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 80,
  className = '',
  animateBy = 'words',
  direction = 'top',
  glowColor = 'rgba(16, 185, 129, 0.4)',
  enableShimmer = true,
  onAnimationComplete,
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  const defaultFrom =
    direction === 'top'
      ? { filter: 'blur(14px)', opacity: 0, y: -24, scale: 0.92 }
      : { filter: 'blur(14px)', opacity: 0, y: 24, scale: 0.92 };

  const defaultTo = {
    filter: 'blur(0px)',
    opacity: 1,
    y: 0,
    scale: 1,
  };

  return (
    <span className={`inline-flex flex-wrap items-center ${className}`}>
      {elements.map((element, index) => (
        <motion.span
          key={index}
          initial={defaultFrom}
          animate={defaultTo}
          transition={{
            duration: 0.65,
            delay: (index * delay) / 1000,
            ease: [0.16, 1, 0.3, 1],
          }}
          onAnimationComplete={index === elements.length - 1 ? onAnimationComplete : undefined}
          style={{
            textShadow: glowColor ? `0 0 20px ${glowColor}` : undefined,
          }}
          className={`relative inline-block transition-transform duration-300 hover:scale-105 ${
            enableShimmer ? 'bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-500' : ''
          }`}
        >
          {element === ' ' ? '\u00A0' : element}
          {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
        </motion.span>
      ))}
    </span>
  );
};

export default BlurText;
