import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface HomingBeatProps {
  children?: React.ReactNode;
  color?: string; // hex or rgb (e.g., '#10b981' or 'rgba(16, 185, 129, 0.6)')
  glowColor?: string;
  size?: number; // base size in px
  pulseCount?: number;
  speed?: number; // duration in seconds per pulse
  magneticStrength?: number; // magnetic tilt force (0 = disabled)
  className?: string;
  badgeText?: string;
  active?: boolean;
}

export const HomingBeat: React.FC<HomingBeatProps> = ({
  children,
  color = '#10b981',
  glowColor = 'rgba(16, 185, 129, 0.4)',
  size = 180,
  pulseCount = 3,
  speed = 2.4,
  magneticStrength = 15,
  className = '',
  badgeText,
  active = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic Cursor Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [magneticStrength, -magneticStrength]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-magneticStrength, magneticStrength]), springConfig);
  const scale = useSpring(isHovered ? 1.03 : 1, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || magneticStrength === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: magneticStrength > 0 ? rotateX : 0,
        rotateY: magneticStrength > 0 ? rotateY : 0,
        scale,
        transformStyle: 'preserve-3d',
      }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {/* ── Dynamic Homing Pulse Beat Rings ── */}
      {active && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-visible">
          {/* Ambient Glow Core */}
          <div
            className="absolute rounded-full blur-2xl transition-opacity duration-500"
            style={{
              width: size * 0.8,
              height: size * 0.8,
              background: glowColor,
              opacity: isHovered ? 0.85 : 0.45,
            }}
          />

          {/* Radiating Concentric Pulse Beats */}
          {Array.from({ length: pulseCount }).map((_, index) => {
            const delay = (index * speed) / pulseCount;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0.8, scale: 0.35 }}
                animate={{
                  opacity: [0.8, 0.4, 0],
                  scale: [0.35, 1.25, 1.8],
                }}
                transition={{
                  duration: speed,
                  repeat: Infinity,
                  ease: [0.16, 1, 0.3, 1],
                  delay,
                }}
                className="absolute rounded-full border border-current"
                style={{
                  width: size,
                  height: size,
                  borderColor: color,
                  boxShadow: `0 0 16px ${glowColor}, inset 0 0 8px ${glowColor}`,
                }}
              />
            );
          })}

          {/* Central Homing Heartbeat Core Pin */}
          <motion.div
            animate={{
              scale: [1, 1.35, 1],
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: speed / 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full shadow-[0_0_20px_rgba(16,185,129,0.8)]"
            style={{
              width: 12,
              height: 12,
              backgroundColor: color,
            }}
          />
        </div>
      )}

      {/* Optional Homing Status Badge Tag */}
      {badgeText && (
        <div className="absolute -top-3.5 right-4 z-20 flex items-center space-x-1.5 rounded-full bg-slate-950/90 px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider text-emerald-400 border border-emerald-500/40 shadow-lg backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{badgeText}</span>
        </div>
      )}

      {/* Content wrapper */}
      <div className="relative z-10 w-full">{children}</div>
    </motion.div>
  );
};

export default HomingBeat;
