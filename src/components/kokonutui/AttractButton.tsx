/*
 * AttractButton
 * Adapted from KokonutUI (MIT License) - @dorianbaffier
 */
import React, { useCallback, useEffect, useState } from "react";
import { motion, useAnimation } from "motion/react";
import { cn } from "../../lib/utils";

type AttractButtonProps = React.ComponentProps<"button"> & {
  particleCount?: number;
  attractRadius?: number;
};

interface Particle {
  id: number;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
}

export default function AttractButton({
  className,
  particleCount = 10,
  attractRadius = 28,
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}: AttractButtonProps) {
  const [isAttracting, setIsAttracting] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const controls = useAnimation();

  useEffect(() => {
    const newParticles = Array.from({ length: particleCount }, (_, i) => {
      const angle = (Math.random() * Math.PI * 2);
      const distance = attractRadius + Math.random() * 12;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      return {
        id: i,
        x,
        y,
        baseX: x,
        baseY: y,
      };
    });
    setParticles(newParticles);
  }, [particleCount, attractRadius]);

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsAttracting(true);
      controls.start({
        x: 0,
        y: 0,
        opacity: 0.85,
        scale: 1.2,
        transition: { type: "spring", stiffness: 220, damping: 16 },
      });
      onMouseEnter?.(e);
    },
    [controls, onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsAttracting(false);
      controls.start((i) => ({
        x: particles[i]?.baseX || 0,
        y: particles[i]?.baseY || 0,
        opacity: 0,
        scale: 1,
        transition: {
          duration: 0.35,
          ease: "easeInOut",
        },
      }));
      onMouseLeave?.(e);
    },
    [controls, particles, onMouseLeave]
  );

  return (
    <div className="relative inline-block overflow-visible">
      {/* Particles ONLY visible when hover/attract is triggered ("called for") */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
        {particles.map((particle, i) => (
          <motion.div
            key={particle.id}
            custom={i}
            animate={controls}
            initial={{ x: particle.baseX, y: particle.baseY, opacity: 0 }}
            className="absolute h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)]"
            style={{
              left: 0,
              top: 0,
            }}
          />
        ))}
      </div>
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative z-10 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-emerald-500/25 transition-all duration-300 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
