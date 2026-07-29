import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

// ─── Ein UI Glass Card Component ─────────────────────────────────────────────
export interface EinGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowScheme?: "ocean" | "aurora" | "forest" | "sunset" | "emerald" | "none";
  interactive?: boolean;
}

const glowGradients = {
  ocean: "from-cyan-500/25 via-blue-500/25 to-purple-500/25",
  aurora: "from-purple-500/25 via-fuchsia-500/25 to-pink-500/25",
  forest: "from-emerald-500/25 via-teal-500/25 to-cyan-500/25",
  sunset: "from-amber-500/25 via-orange-500/25 to-rose-500/25",
  emerald: "from-emerald-400/30 via-emerald-600/20 to-teal-500/30",
  none: "",
};

export const EinGlassCard = React.forwardRef<HTMLDivElement, EinGlassCardProps>(
  ({ className, glowScheme = "emerald", interactive = true, children, ...props }, ref) => {
    const Component = interactive ? motion.div : "div";

    const motionProps = interactive
      ? {
          whileHover: { y: -4, scale: 1.01 },
          transition: { type: "spring", stiffness: 350, damping: 22 },
        }
      : {};

    return (
      <Component
        ref={ref}
        className={cn("relative group rounded-3xl", className)}
        {...motionProps}
        {...(props as any)}
      >
        {/* Glow Orb Layer */}
        {glowScheme !== "none" && (
          <div
            className={cn(
              "absolute -inset-1 rounded-3xl bg-gradient-to-r blur-xl opacity-60 group-hover:opacity-95 transition-opacity duration-500 -z-10",
              glowGradients[glowScheme]
            )}
          />
        )}

        {/* Specular Liquid Glass Container */}
        <div
          className={cn(
            "relative rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden",
            "before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none",
            "after:absolute after:inset-px after:rounded-[calc(1.5rem-1px)] after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] after:pointer-events-none"
          )}
        >
          <div className="relative z-10">{children}</div>
        </div>
      </Component>
    );
  }
);
EinGlassCard.displayName = "EinGlassCard";

// ─── Ein UI Glass Button Component ───────────────────────────────────────────
export interface EinGlassButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "emerald" | "ocean" | "aurora" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const EinGlassButton = React.forwardRef<HTMLButtonElement, EinGlassButtonProps>(
  ({ className, variant = "emerald", size = "md", children, ...props }, ref) => {
    const sizeMap = {
      sm: "h-9 px-3.5 text-xs rounded-xl",
      md: "h-11 px-5 text-sm rounded-2xl",
      lg: "h-13 px-7 text-base rounded-2xl",
    };

    const variantMap = {
      emerald:
        "bg-gradient-to-r from-emerald-500/80 via-emerald-600/80 to-teal-600/80 border border-emerald-300/40 text-white shadow-[0_4px_20px_rgba(16,185,129,0.35)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.55)]",
      ocean:
        "bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-purple-500/80 border border-white/30 text-white shadow-[0_4px_20px_rgba(59,130,246,0.4)] hover:shadow-[0_4px_30px_rgba(59,130,246,0.65)]",
      aurora:
        "bg-gradient-to-r from-purple-500/80 via-fuchsia-500/80 to-pink-500/80 border border-white/30 text-white shadow-[0_4px_20px_rgba(217,70,239,0.4)] hover:shadow-[0_4px_30px_rgba(217,70,239,0.65)]",
      outline:
        "bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white backdrop-blur-md shadow-md",
      ghost:
        "bg-transparent hover:bg-white/10 text-white/80 hover:text-white border border-transparent",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={cn(
          "relative inline-flex items-center justify-center font-medium transition-all duration-300 backdrop-blur-xl overflow-hidden cursor-pointer",
          sizeMap[size],
          variantMap[variant],
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);
EinGlassButton.displayName = "EinGlassButton";

// ─── Ein UI Glass Badge Component ────────────────────────────────────────────
export interface EinGlassBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "emerald" | "cyan" | "amber" | "rose";
}

export const EinGlassBadge = React.forwardRef<HTMLSpanElement, EinGlassBadgeProps>(
  ({ className, variant = "emerald", children, ...props }, ref) => {
    const variantStyles = {
      emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      amber: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      rose: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border shadow-sm",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
EinGlassBadge.displayName = "EinGlassBadge";

