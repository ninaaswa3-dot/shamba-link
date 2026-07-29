import React, { useState } from 'react';
import { Repeat2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { GLASS_SHADOW, GlassFilter, DEFAULT_GLASS_FILTER_SCALE } from './liquid-glass';

export interface LiquidFlipCardProps extends React.ComponentPropsWithoutRef<'div'> {
  front: React.ReactNode;
  back: React.ReactNode;
  heightClass?: string;
  layout?: 'vertical' | 'horizontal';
  isFlippedControlled?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  className?: string;
  filterScale?: number;
}

export function LiquidFlipCard({
  front,
  back,
  heightClass,
  layout = 'vertical',
  isFlippedControlled,
  onFlipChange,
  className,
  filterScale = DEFAULT_GLASS_FILTER_SCALE,
  ...props
}: LiquidFlipCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const filterId = React.useId();

  const isFlipped = isFlippedControlled !== undefined ? isFlippedControlled : internalFlipped;

  const defaultHeight = layout === 'horizontal' ? 'min-h-[260px] md:min-h-[280px] w-full' : 'h-[440px] w-full';
  const resolvedHeight = heightClass || defaultHeight;

  const handleFlipToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !isFlipped;
    setInternalFlipped(nextState);
    if (onFlipChange) {
      onFlipChange(nextState);
    }
  };

  return (
    <div
      className={cn(
        "group relative w-full [perspective:2000px] select-none my-2",
        resolvedHeight,
        className
      )}
      onMouseEnter={() => {
        setInternalFlipped(true);
        if (onFlipChange) onFlipChange(true);
      }}
      onMouseLeave={() => {
        setInternalFlipped(false);
        if (onFlipChange) onFlipChange(false);
      }}
      {...props}
    >
      {/* 3D Rotating Parent Container */}
      <div
        className={cn(
          "relative h-full w-full rounded-3xl",
          "[transform-style:preserve-3d]",
          "transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]",
          "motion-reduce:transition-none",
          isFlipped ? "[transform:rotateY(180deg)]" : "[transform:rotateY(0deg)]"
        )}
      >
        {/* FRONT FACE */}
        <div
          className={cn(
            "absolute inset-0 h-full w-full overflow-hidden rounded-3xl",
            "[backface-visibility:hidden] [transform:rotateY(0deg)]",
            "bg-white dark:bg-slate-900 border border-emerald-500/20 shadow-xl",
            "flex flex-col justify-between"
          )}
        >
          {/* Edge Specular Glint Rim */}
          <div className={cn("pointer-events-none absolute inset-0 rounded-[inherit] z-20", GLASS_SHADOW)} />

          {/* Front Content */}
          <div className="relative z-10 h-full w-full">{front}</div>

          {/* Interactive Flip Hint Button */}
          <button
            onClick={handleFlipToggle}
            type="button"
            className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white text-[10px] font-extrabold backdrop-blur-md border border-white/20 shadow-xl cursor-pointer transition-all active:scale-95 group/flipbtn"
            title="Flip card to view detailed farm specs & M-PESA escrow terms"
          >
            <span>Flip Specs</span>
            <Repeat2 className="w-3.5 h-3.5 text-emerald-400 transition-transform duration-500 group-hover/flipbtn:-rotate-180" />
          </button>
        </div>

        {/* BACK FACE (Liquid Refractive Backdrop) */}
        <div
          className={cn(
            "absolute inset-0 h-full w-full overflow-hidden rounded-3xl",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            "bg-slate-950/90 text-white border border-emerald-500/40 shadow-2xl p-5 sm:p-6",
            "flex flex-col justify-between"
          )}
        >
          {/* Specular Edge Shadows */}
          <div className={cn("pointer-events-none absolute inset-0 rounded-[inherit] z-20", GLASS_SHADOW)} />

          {/* SVG Liquid Refraction filter backdrop */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
            style={{ backdropFilter: `url("#${filterId}")` }}
          />
          <GlassFilter id={filterId} scale={filterScale} />

          {/* Emerald Sheen overlay */}
          <div className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10" />

          {/* Back Content */}
          <div className="relative z-10 h-full w-full flex flex-col justify-between">{back}</div>

          {/* Flip Back Trigger */}
          <button
            onClick={handleFlipToggle}
            type="button"
            className="absolute top-3 right-3 z-30 p-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 backdrop-blur-md border border-emerald-500/30 cursor-pointer transition-all active:scale-95 group/backbtn shadow-md"
            title="Return to front photo"
          >
            <Repeat2 className="w-4 h-4 transition-transform duration-500 group-hover/backbtn:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
