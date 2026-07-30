import React, { useRef, useState } from "react";
import { cn } from "../../lib/utils";

export const GlareCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setPosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-3xl border border-emerald-500/25 bg-white/90 p-6 backdrop-blur-2xl overflow-hidden shadow-xl transition-all duration-300 dark:border-emerald-400/30 dark:bg-slate-900/80",
        className
      )}
    >
      {/* Dynamic Specular Glare Reflection Flare */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          opacity: position.opacity,
          background: `radial-gradient(600px circle at ${position.x}% ${position.y}%, rgba(255, 255, 255, 0.45), transparent 45%)`,
        }}
      />
      {/* Top Specular Glass Rim Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
      <div className="relative z-20">{children}</div>
    </div>
  );
};
