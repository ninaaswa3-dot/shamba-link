# Lucide Icon Wrapper & Helpers Guide

> **Skill Module**: `lucide-icons / wrapper-and-helpers`  
> **Source Link**: [Lucide Component Recipe](https://lucide.dev/guide/packages/lucide-react)  

---

## 📌 Overview

To enforce uniform icon sizing, theme colors, glow backgrounds, and accessibility attributes across a large React codebase, use custom icon wrapper components.

---

## 🧩 1. Type-Safe Unified `Icon` Component (`src/components/ui/icon.tsx`)

```tsx
import React from "react";
import * as LucideIcons from "lucide-react";
import { LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

export type IconName = keyof typeof LucideIcons;

export interface IconProps extends Omit<LucideProps, "ref"> {
  name: string;
  sizePreset?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "default" | "emerald" | "cyan" | "amber" | "rose" | "purple";
  spin?: boolean;
  pulse?: boolean;
  className?: string;
}

const sizeMap = {
  xs: "h-3.5 w-3.5 stroke-[2.25]",
  sm: "h-4 w-4 stroke-[2]",
  md: "h-5 w-5 stroke-[2]",
  lg: "h-6 w-6 stroke-[1.75]",
  xl: "h-8 w-8 stroke-[1.5]",
};

const variantMap = {
  default: "text-current",
  emerald: "text-emerald-400",
  cyan: "text-cyan-400",
  amber: "text-amber-400",
  rose: "text-rose-400",
  purple: "text-purple-400",
};

export const Icon: React.FC<IconProps> = ({
  name,
  sizePreset = "md",
  variant = "default",
  spin = false,
  pulse = false,
  className,
  ...props
}) => {
  // Convert kebab-case or lowercase to PascalCase
  const pascalName = name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("") as IconName;

  const IconComponent = (LucideIcons[pascalName] || LucideIcons.HelpCircle) as React.FC<LucideProps>;

  return (
    <IconComponent
      className={cn(
        sizeMap[sizePreset],
        variantMap[variant],
        spin && "animate-spin",
        pulse && "animate-pulse",
        className
      )}
      {...props}
    />
  );
};
```

---

## 🛡️ 2. Glowing Glass Icon Badge Container (`IconBadge`)

```tsx
import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconBadgeProps {
  icon: LucideIcon;
  variant?: "emerald" | "cyan" | "amber" | "purple";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const IconBadge: React.FC<IconBadgeProps> = ({
  icon: IconComponent,
  variant = "emerald",
  size = "md",
  className,
}) => {
  const sizeClasses = {
    sm: "p-2 rounded-xl text-xs",
    md: "p-3 rounded-2xl text-sm",
    lg: "p-4 rounded-3xl text-base",
  };

  const variantClasses = {
    emerald: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    cyan: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]",
    amber: "bg-amber-500/15 text-amber-400 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]",
    purple: "bg-purple-500/15 text-purple-400 border-purple-500/30 shadow-[0_0_15px_rgba(147,51,234,0.2)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center border backdrop-blur-md transition-all duration-300",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      <IconComponent className="h-5 w-5 stroke-[2]" />
    </div>
  );
};
```
