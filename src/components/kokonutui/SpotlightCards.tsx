/**
 * SpotlightCards Component
 * Adapted from KokonutUI (MIT License by @dorianbaffier)
 */

import React, { useRef, useState, type MouseEvent } from "react";
import type { LucideIcon } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "../../lib/utils";

const TILT_MAX = 9;
const TILT_SPRING = { stiffness: 300, damping: 28 } as const;
const GLOW_SPRING = { stiffness: 180, damping: 22 } as const;

export interface SpotlightItem {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export interface SpotlightCardsProps {
  items: SpotlightItem[];
  className?: string;
}

interface CardProps {
  item: SpotlightItem;
  index: number;
  isDimmed: boolean;
  onHover: (index: number | null) => void;
}

const Card: React.FC<CardProps> = ({ item, index, isDimmed, onHover }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Tilt values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, TILT_SPRING);
  const springY = useSpring(y, TILT_SPRING);
  const rotateX = useTransform(springY, [-0.5, 0.5], [TILT_MAX, -TILT_MAX]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-TILT_MAX, TILT_MAX]);

  // Glow values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, GLOW_SPRING);
  const glowY = useSpring(mouseY, GLOW_SPRING);

  const background = useMotionTemplate`radial-gradient(600px circle at ${glowX}px ${glowY}px, ${item.color}15, transparent 80%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate relative mouse position for tilt (-0.5 to 0.5)
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
    
    // Calculate absolute mouse position for glow
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onHover(null);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={cn(
        "relative overflow-hidden group bg-white/90 backdrop-blur-md border border-emerald-200/30 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300",
        isDimmed ? "opacity-50 scale-[0.98]" : "opacity-100 scale-100"
      )}
    >
      {/* Glow effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background }}
      />
      
      {/* Shimmer sweep animation */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000" />
      
      <div className="relative z-10 flex flex-col items-start gap-4">
        <div
          className="p-3 rounded-xl flex items-center justify-center transition-colors duration-300"
          style={{ backgroundColor: `${item.color}15`, color: item.color }}
        >
          <item.icon className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SpotlightCards({ items, className }: SpotlightCardsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-8", className)}>
      {items.map((item, index) => (
        <Card
          key={index}
          item={item}
          index={index}
          isDimmed={hoveredIndex !== null && hoveredIndex !== index}
          onHover={setHoveredIndex}
        />
      ))}
    </div>
  );
}
