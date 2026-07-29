import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
  enableTilt?: boolean;
  enableHomingPulse?: boolean;
  pulseColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(16, 185, 129, 0.28)',
  borderColor = 'rgba(16, 185, 129, 0.35)',
  enableTilt = true,
  enableHomingPulse = true,
  pulseColor = '#10b981',
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Cursor coordinates relative to card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Normalized cursor coordinates (-0.5 to 0.5) for 3D tilt
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-8, 8]), springConfig);
  const cardScale = useSpring(isHovered ? 1.02 : 1, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        scale: cardScale,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative overflow-hidden rounded-[2.25rem] border border-white/20 bg-white/90 p-7 shadow-xl backdrop-blur-2xl transition-all duration-300 dark:bg-slate-900/90 ${className}`}
      {...props}
    >
      {/* ── 1. Homing Beat Radar Pulse Layer ── */}
      {enableHomingPulse && isHovered && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0.6, scale: 0.4 }}
            animate={{ opacity: [0.6, 0.2, 0], scale: [0.4, 1.4, 2.2] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
            className="absolute rounded-full border"
            style={{
              width: '260px',
              height: '260px',
              borderColor: pulseColor,
              boxShadow: `0 0 25px ${pulseColor}`,
            }}
          />
        </div>
      )}

      {/* ── 2. Radial Cursor Spotlight Follower ── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(550px circle at ${mouseX.get()}px ${mouseY.get()}px, ${spotlightColor}, transparent 45%)`,
        }}
      />

      {/* ── 3. Dynamic Border Beam Laser Glow ── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          border: `1px solid ${borderColor}`,
          boxShadow: `0 0 20px ${spotlightColor}, inset 0 0 15px ${spotlightColor}`,
        }}
      />

      {/* ── 4. Specular Top Edge Light Highlight ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent z-20" />

      {/* Card Inner Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default SpotlightCard;
