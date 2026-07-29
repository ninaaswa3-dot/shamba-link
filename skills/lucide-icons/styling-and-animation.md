# Lucide Styling & Animation Guide

> **Skill Module**: `lucide-icons / styling-and-animation`  
> **Source Link**: [Lucide Styling Guide](https://lucide.dev/guide/styling)  

---

## 🎨 1. Sizing & Stroke Width Standards

Lucide icons use `vector-effect="non-scaling-stroke"` SVG paths, making stroke scaling visually consistent across sizes.

| Size Preset | Pixel Size | Tailwind Class | Recommended Stroke Width |
| :--- | :--- | :--- | :--- |
| **Micro (xs)** | 14px | `h-3.5 w-3.5` | `stroke-[2.25]` |
| **Small (sm)** | 16px | `h-4 w-4` | `stroke-[2]` |
| **Medium (md)**| 20px | `h-5 w-5` | `stroke-[2]` |
| **Large (lg)** | 24px | `h-6 w-6` | `stroke-[1.75]` |
| **Display (xl)**| 32px | `h-8 w-8` | `stroke-[1.5]` |

### Code Snippet:
```tsx
import { ShieldCheck } from "lucide-react";

// Micro inline tag icon
<ShieldCheck className="h-3.5 w-3.5 text-emerald-400 stroke-[2.25]" />

// Standard button icon
<ShieldCheck className="h-5 w-5 text-emerald-400 stroke-[2]" />

// Large hero card display icon
<ShieldCheck className="h-8 w-8 text-emerald-400 stroke-[1.5]" />
```

---

## ⚡ 2. Micro-Animations & Interactivity

### A. Spinning Loader (`RefreshCw` / `Loader2`)
```tsx
import { Loader2 } from "lucide-react";

export const LoadingSpinner = () => (
  <Loader2 className="h-5 w-5 text-emerald-500 animate-spin" />
);
```

### B. Pulsing Status Indicator (`Radio` / `Sparkles`)
```tsx
import { Sparkles } from "lucide-react";

export const AIPulseBadge = () => (
  <div className="flex items-center gap-2 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30">
    <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
    <span className="text-xs text-purple-300 font-medium">AI Agronomist Active</span>
  </div>
);
```

### C. Hover Arrow Translation (`ArrowRight`)
```tsx
import { ArrowRight } from "lucide-react";

export const HoverButton = ({ text }: { text: string }) => (
  <button className="group flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-all">
    <span>{text}</span>
    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
  </button>
);
```
