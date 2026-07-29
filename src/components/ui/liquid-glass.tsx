import React from "react";
import { cn } from "../../lib/utils";

// Multi-layered specular and refraction glass shadows tuned for light/dark themes
export const GLASS_SHADOW_LIGHT =
  "shadow-[0_0_6px_rgba(16,185,129,0.05),0_4px_16px_rgba(15,23,42,0.06),inset_3px_3px_1px_-2px_rgba(255,255,255,0.9),inset_-3px_-3px_1px_-2px_rgba(16,185,129,0.25),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.8),inset_-1px_-1px_1px_-0.5px_rgba(16,185,129,0.3),inset_0_0_8px_4px_rgba(16,185,129,0.06),0_0_12px_rgba(16,185,129,0.12)]";

export const GLASS_SHADOW_DARK =
  "dark:shadow-[0_0_8px_rgba(0,0,0,0.4),0_4px_16px_rgba(0,0,0,0.5),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.15),inset_-3px_-3px_0.5px_-3.5px_rgba(16,185,129,0.3),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.2),inset_-1px_-1px_1px_-0.5px_rgba(16,185,129,0.2),inset_0_0_6px_6px_rgba(16,185,129,0.1),0_0_12px_rgba(16,185,129,0.15)]";

export const GLASS_SHADOW = `${GLASS_SHADOW_LIGHT} ${GLASS_SHADOW_DARK}`;

export const DEFAULT_GLASS_FILTER_SCALE = 30;
export const BUTTON_GLASS_FILTER_SCALE = 60;

// Shared SVG Glass Filter for procedural liquid displacement
export interface GlassFilterProps {
  id: string;
  scale?: number;
  frequency?: string;
}

export const GlassFilter = React.memo(
  ({
    id,
    scale = DEFAULT_GLASS_FILTER_SCALE,
    frequency = "0.04 0.04",
  }: GlassFilterProps) => (
    <svg aria-hidden="true" className="hidden pointer-events-none absolute w-0 h-0" focusable={false}>
      <title>ShambaLink Liquid Glass Filter</title>
      <defs>
        <filter
          colorInterpolationFilters="sRGB"
          height="200%"
          id={id}
          width="200%"
          x="-50%"
          y="-50%"
        >
          <feTurbulence
            baseFrequency={frequency}
            numOctaves="1"
            result="turbulence"
            seed="1"
            type="fractalNoise"
          />
          <feGaussianBlur
            in="turbulence"
            result="blurredNoise"
            stdDeviation="2.5"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            result="displaced"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="B"
          />
          <feGaussianBlur in="displaced" result="finalBlur" stdDeviation="3.5" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
);
GlassFilter.displayName = "GlassFilter";

// Liquid Glass Card Component
export type LiquidGlassCardProps = React.ComponentPropsWithoutRef<'div'> & {
  glassEffect?: boolean;
  filterScale?: number;
  emeraldGlint?: boolean;
  children?: React.ReactNode;
  className?: string;
};

export function LiquidGlassCard({
  className,
  glassEffect = true,
  filterScale = DEFAULT_GLASS_FILTER_SCALE,
  emeraldGlint = true,
  children,
  ...props
}: LiquidGlassCardProps) {
  const filterId = React.useId();

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-white/80 backdrop-blur-md transition-all duration-300 dark:border-emerald-500/30 dark:bg-slate-900/80",
        className
      )}
      {...props}
    >
      {/* Specular layered glass rim */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit]",
          GLASS_SHADOW
        )}
      />

      {/* SVG Liquid Refraction filter backdrop layer */}
      {glassEffect && (
        <>
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
            style={{ backdropFilter: `url("#${filterId}")` }}
          />
          <GlassFilter id={filterId} scale={filterScale} />
        </>
      )}

      {/* Emerald brand light sheen overlay on hover */}
      {emeraldGlint && (
        <div className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none" />
      )}

      {/* Foreground Crisp Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// Liquid Glass Button Component
export type LiquidButtonProps = React.ComponentPropsWithoutRef<'button'> & {
  variant?: "primary" | "secondary" | "ghost" | "amber";
  filterScale?: number;
  children?: React.ReactNode;
  className?: string;
};

export function LiquidButton({
  className,
  variant = "primary",
  filterScale = BUTTON_GLASS_FILTER_SCALE,
  children,
  type = "button",
  ...props
}: LiquidButtonProps) {
  const filterId = React.useId();

  const variantStyles = {
    primary:
      "bg-emerald-600/90 text-white hover:bg-emerald-600 border-emerald-400/40 shadow-emerald-900/20",
    secondary:
      "bg-emerald-950/80 text-emerald-100 hover:bg-emerald-900 border-emerald-500/30 dark:bg-emerald-900/40",
    ghost:
      "bg-white/40 text-slate-800 hover:bg-white/60 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:bg-slate-800/70 border-emerald-500/15",
    amber:
      "bg-amber-500/90 text-slate-950 font-semibold hover:bg-amber-500 border-amber-300/50 shadow-amber-900/20",
  };

  return (
    <>
      <button
        type={type}
        className={cn(
          "relative inline-flex items-center justify-center rounded-2xl border px-5 py-2.5 font-medium text-sm transition-all duration-200 active:scale-[0.97] motion-reduce:transition-none [@media(hover:hover)]:hover:scale-[1.02]",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[inherit]",
            GLASS_SHADOW
          )}
        />
        <div
          className="pointer-events-none absolute inset-0 isolate -z-10 overflow-hidden rounded-[inherit] motion-reduce:hidden"
          style={{ backdropFilter: `url("#${filterId}")` }}
        />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
      <GlassFilter id={filterId} scale={filterScale} />
    </>
  );
}
