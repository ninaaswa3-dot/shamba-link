# Liquid Glass Component Recipes & Implementation Guide

> **Skill Module**: `liquid-glass / components-guide`  
> **Source Link**: [Ein UI Components](https://ui.eindev.ir/docs/components/glass-card)  

---

## 📌 Overview

This guide provides clean, fully typed React components featuring the **Liquid Glass Effect**. Copy and adapt these components directly into your codebase under `@/components/ui/`.

---

## 🃏 1. GlassCard (`glass-card.tsx`)

```tsx
import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: "ocean" | "aurora" | "forest" | "sunset" | "none";
}

const glowMap = {
  ocean: "from-cyan-500/25 via-blue-500/25 to-purple-500/25",
  aurora: "from-purple-500/25 via-fuchsia-500/25 to-pink-500/25",
  forest: "from-emerald-500/25 via-teal-500/25 to-cyan-500/25",
  sunset: "from-amber-500/25 via-orange-500/25 to-rose-500/25",
  none: "",
};

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glowColor = "ocean", children, ...props }, ref) => {
    return (
      <div className="relative group" ref={ref} {...props}>
        {/* Glow Orb */}
        {glowColor !== "none" && (
          <div
            className={cn(
              "absolute -inset-1 rounded-2xl bg-gradient-to-r blur-xl opacity-60 group-hover:opacity-95 transition-opacity duration-500 -z-10",
              glowMap[glowColor]
            )}
          />
        )}

        {/* Liquid Glass Shell */}
        <div
          className={cn(
            "relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)]",
            "before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none",
            "after:absolute after:inset-px after:rounded-[calc(1rem-1px)] after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] after:pointer-events-none",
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

export const GlassCardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 mb-4", className)} {...props} />
);

export const GlassCardTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn("text-2xl font-bold tracking-tight text-white", className)} {...props} />
);

export const GlassCardDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-white/60 leading-relaxed", className)} {...props} />
);

export const GlassCardContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("pt-0", className)} {...props} />
);
```

---

## 🔘 2. GlassButton (`glass-button.tsx`)

```tsx
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "ocean" | "aurora" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = "ocean", size = "md", children, ...props }, ref) => {
    const sizeClasses = {
      sm: "h-9 px-3.5 text-xs rounded-lg",
      md: "h-11 px-5 text-sm rounded-xl",
      lg: "h-13 px-7 text-base rounded-2xl",
    };

    const variantClasses = {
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
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);
GlassButton.displayName = "GlassButton";
```

---

## ⌨️ 3. GlassInput (`glass-input.tsx`)

```tsx
import React from "react";
import { cn } from "@/lib/utils";

export interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export const GlassInput = React.forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, icon, type, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full">
        {icon && <div className="absolute left-3.5 text-white/50 pointer-events-none z-10">{icon}</div>}
        <input
          type={type}
          className={cn(
            "flex h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 backdrop-blur-xl transition-all duration-300",
            "focus:border-cyan-400/60 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/30",
            "disabled:cursor-not-allowed disabled:opacity-50",
            icon && "pl-10",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
GlassInput.displayName = "GlassInput";
```

---

## 🪟 4. GlassDialog (`glass-dialog.tsx`)

```tsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface GlassDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const GlassDialog: React.FC<GlassDialogProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Dark Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          />

          {/* Liquid Glass Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-white/20 bg-slate-900/80 p-6 backdrop-blur-2xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div>{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
```
