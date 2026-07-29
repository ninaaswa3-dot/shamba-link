# Lucide Icons React & Vite Integration Guide

> **Skill Module**: `lucide-icons / react-and-vite-integration`  
> **Source Link**: [Lucide React Docs](https://lucide.dev/guide/packages/lucide-react)  

---

## 📌 Overview

`lucide-react` is fully optimized for Vite, Next.js, and modern React 18/19 ES modules. It provides individual SVG React component wrappers for all 1,500+ Lucide icons.

---

## 🚀 1. Static Import Pattern (Recommended)

Static named imports ensure that Vite bundlers can tree-shake and bundle ONLY the exact icons used in your application:

```tsx
import { 
  Sprout, 
  TrendingUp, 
  Wallet, 
  MapPin, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";

export function StatsCard() {
  return (
    <div className="p-4 bg-slate-900 rounded-2xl border border-white/10 flex items-center gap-3">
      <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
        <TrendingUp className="h-6 w-6 stroke-[2]" />
      </div>
      <div>
        <h4 className="text-white text-lg font-bold">+24.5%</h4>
        <p className="text-xs text-white/60">Weekly Trade Revenue</p>
      </div>
    </div>
  );
}
```

---

## ⚡ 2. Dynamic Icon Rendering by Name

When icon names are supplied dynamically from a database or CMS (e.g., `"Sprout"`, `"Wallet"`, `"MapPin"`), use dynamic loading helpers or a map lookup:

```tsx
import React from "react";
import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
  fallback?: keyof typeof Icons;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  fallback = "HelpCircle",
  className,
  ...props
}) => {
  // PascalCase format conversion
  const formattedName = name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("") as keyof typeof Icons;

  const IconComponent = (Icons[formattedName] || Icons[fallback]) as React.FC<LucideProps>;

  return <IconComponent className={className} {...props} />;
};
```

---

## 🛠️ 3. Global Icon Default Props

Customize global default size, stroke width, and color via standard props or wrapper contexts:

```tsx
// Custom Icon Wrapper Preset Component
import { LucideIcon, LucideProps } from "lucide-react";

interface AppIconProps extends LucideProps {
  icon: LucideIcon;
}

export const AppIcon = ({ icon: Icon, size = 20, strokeWidth = 2, className, ...props }: AppIconProps) => (
  <Icon size={size} strokeWidth={strokeWidth} className={className} {...props} />
);
```
