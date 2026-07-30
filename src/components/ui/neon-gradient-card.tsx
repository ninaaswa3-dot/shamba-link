import React from "react";
import { cn } from "../../lib/utils";

export const NeonGradientCard = ({
  children,
  className,
  neonColor = "rgba(16, 185, 129, 0.4)",
}: {
  children: React.ReactNode;
  className?: string;
  neonColor?: string;
}) => {
  return (
    <div className="relative group">
      {/* Multi-layered Neon Ambient Glow Backdrop */}
      <div
        style={{ background: neonColor }}
        className="absolute -inset-1.5 rounded-[2.2rem] opacity-70 blur-xl group-hover:opacity-100 transition-opacity duration-500 -z-10"
      />
      
      {/* Ultra-Frosted Liquid Glass Container */}
      <div
        className={cn(
          "relative rounded-3xl border border-emerald-400/35 bg-white/92 p-8 backdrop-blur-2xl shadow-2xl overflow-hidden dark:bg-slate-900/85",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};
