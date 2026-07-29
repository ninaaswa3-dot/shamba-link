import React, { useRef, useState, useId, type ReactNode, type CSSProperties } from 'react';
import { GlassFilter, GLASS_SHADOW, DEFAULT_GLASS_FILTER_SCALE } from './ui/liquid-glass';

interface GlassShineCardProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  style?: CSSProperties;
  liquidRefraction?: boolean;
  filterScale?: number;
}

function useTilt(strength: number = 7) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${py * -strength}deg) rotateY(${px * strength}deg) translateY(-2px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    }
  };

  return { ref, onMouseMove, onMouseLeave };
}

export default function GlassShineCard({
  children,
  className = '',
  strength = 7,
  style,
  liquidRefraction = false,
  filterScale = DEFAULT_GLASS_FILTER_SCALE,
}: GlassShineCardProps) {
  const tilt = useTilt(strength);
  const filterId = useId();
  // Shine now fires once per hover instead of looping forever — keeps the
  // premium feel as a deliberate response to interaction, not ambient noise.
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        tilt.onMouseLeave();
        setIsHovering(false);
      }}
      className={`glass-shine-card relative overflow-hidden rounded-[22px] border border-emerald-500/20 backdrop-blur-xl transition-transform duration-300 will-change-transform ${className}`}
      style={{
        transitionTimingFunction: 'cubic-bezier(.22,1,.36,1)',
        boxShadow:
          '0 24px 48px -24px rgba(0,0,0,0.55), 0 1px 0 0 rgba(247,241,228,0.14) inset, 0 0 0 1px rgba(247,241,228,0.06)',
        ...style,
      }}
    >
      {/* Specular Edge Shadows */}
      <div className={`pointer-events-none absolute inset-0 rounded-[inherit] ${GLASS_SHADOW}`} />

      {/* SVG Liquid Refraction filter */}
      {liquidRefraction && (
        <>
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
            style={{ backdropFilter: `url("#${filterId}")` }}
          />
          <GlassFilter id={filterId} scale={filterScale} />
        </>
      )}

      {/* Top highlight line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />

      {/* Sweeping light shine — single pass, only on hover */}
      {isHovering && (
        <div
          key="shine-sweep"
          className="pointer-events-none absolute inset-0 w-1/3 opacity-15 z-20"
          style={{
            background:
              'linear-gradient(75deg, transparent, rgba(247,241,228,0.55), transparent)',
            animation: 'shine 1.1s ease-out 1',
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

