# Liquid Glass Component Recipes & Implementation Guide (v2.0)

> **Skill Module**: `liquid-glass / components-guide`  

This guide provides hyper-premium React 19 component recipes featuring **Glassmorphism 2.0**.

---

## 🃏 1. Evolved GlassCard (`GlassCard.tsx`)

```tsx
import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: "frosted" | "crystal" | "chrome";
  glowColor?: "ocean" | "aurora" | "forest" | "sunset" | "none";
}

const glowMap = {
  ocean: "from-cyan-500/25 via-blue-500/25 to-purple-500/25",
  aurora: "from-purple-500/25 via-fuchsia-500/25 to-pink-500/25",
  forest: "from-emerald-500/25 via-teal-500/25 to-cyan-500/25",
  sunset: "from-amber-500/25 via-orange-500/25 to-rose-500/25",
  none: "",
};

const presetMap = {
  frosted: "border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.35)]",
  crystal: "border-white/25 bg-white/15 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.25)]",
  chrome: "border-cyan-400/30 bg-slate-900/70 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.5)]",
};

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, preset = "frosted", glowColor = "ocean", children, ...props }, ref) => {
    return (
      <div className="relative group" ref={ref} {...props}>
        {/* Ambient Glow Orb */}
        {glowColor !== "none" && (
          <div
            className={cn(
              "absolute -inset-1.5 rounded-3xl bg-gradient-to-r blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 -z-10",
              glowMap[glowColor]
            )}
          />
        )}

        {/* Glass Shell */}
        <div
          className={cn(
            "relative rounded-3xl border p-6 transition-all duration-300 overflow-hidden",
            "before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-br before:from-white/20 before:via-white/5 before:to-transparent before:pointer-events-none",
            "after:absolute after:inset-px after:rounded-[calc(1.5rem-1px)] after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] after:pointer-events-none",
            presetMap[preset],
            className
          )}
        >
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
```

---

## 🚀 2. Floating GlassPillNavbar (`GlassPillNavbar.tsx`)

```tsx
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export const GlassPillNavbar = ({
  items,
  activeId,
  onSelect,
}: {
  items: NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/60 p-2 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer",
                isActive ? "text-white" : "text-white/60 hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="glass-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 25 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-purple-500/80 border border-white/30 shadow-[0_4px_20px_rgba(6,182,212,0.4)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {item.icon}
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
```

---

## 🏷️ 3. GlassNeumorphicBadge (`GlassNeumorphicBadge.tsx`)

```tsx
import React from "react";
import { cn } from "@/lib/utils";

export const GlassNeumorphicBadge = ({
  label,
  variant = "cyan",
}: {
  label: string;
  variant?: "cyan" | "emerald" | "amber" | "purple";
}) => {
  const variantStyles = {
    cyan: "border-cyan-400/30 text-cyan-300 bg-cyan-500/10 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
    emerald: "border-emerald-400/30 text-emerald-300 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    amber: "border-amber-400/30 text-amber-300 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
    purple: "border-purple-400/30 text-purple-300 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.3)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider backdrop-blur-md",
        variantStyles[variant]
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 animate-pulse" />
      {label}
    </span>
  );
};
```

---

## 📊 4. LiquidGlassMetricsWidget (`LiquidGlassMetricsWidget.tsx`)

```tsx
import React from "react";
import { TrendingUp } from "lucide-react";
import { GlassCard } from "./GlassCard";

export const LiquidGlassMetricsWidget = ({
  title,
  value,
  change,
}: {
  title: string;
  value: string;
  change: string;
}) => {
  return (
    <GlassCard preset="chrome" glowColor="ocean" className="max-w-xs">
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-300/80">{title}</span>
        <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400">
          <TrendingUp className="w-4 h-4" />
        </div>
      </div>
      <div className="text-3xl font-black text-white font-mono tracking-tight mb-2">{value}</div>
      <div className="flex items-center text-xs font-semibold text-emerald-400">
        <span className="bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-md mr-1.5">
          {change}
        </span>
        <span>vs. last month</span>
      </div>
    </GlassCard>
  );
};
```
