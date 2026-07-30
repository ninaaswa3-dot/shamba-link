import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface MorphicNavItem {
  id: string;
  label: string;
  icon?: React.ElementType;
}

export interface MorphicNavbarProps {
  items: MorphicNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function MorphicNavbar({
  items,
  activeId,
  onSelect,
  className,
}: MorphicNavbarProps) {
  return (
    <nav
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full p-1.5 border border-emerald-500/30 bg-[#042015]/85 backdrop-blur-2xl shadow-xl shadow-emerald-950/50",
        className
      )}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 text-xs font-bold transition-colors rounded-full cursor-pointer",
              isActive
                ? "text-slate-950"
                : "text-emerald-100/70 hover:text-white"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="morphic-active-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 shadow-md shadow-emerald-500/30"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{item.label}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
export default MorphicNavbar;
