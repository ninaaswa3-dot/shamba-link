# Bklit UI Theming & Color Palettes Guide

> **Skill Module**: `bklit-ui / theming-and-palettes`  
> **Source Link**: [Bklit UI Theming Docs](https://bklit.com/docs/theming)  

---

## 🎨 Overview

Bklit UI charts use semantic CSS custom properties (variables) for theme-aware data series, gradients, gridlines, axis ticks, and tooltips. This allows charts to automatically adapt between Light and Dark modes.

---

## 🎨 Chart Series CSS Variables (`globals.css` / `index.css`)

Add these CSS variables to your root theme block:

```css
:root {
  /* Bklit Qualitative Chart Series Palette (Light Mode) */
  --chart-1: #10b981; /* Emerald */
  --chart-2: #06b6d4; /* Cyan */
  --chart-3: #f59e0b; /* Amber */
  --chart-4: #8b5cf6; /* Violet */
  --chart-5: #ec4899; /* Pink */

  /* Sequential Density Scale (For Heatmaps & Choropleths) */
  --chart-scale-01: rgba(16, 185, 129, 0.15);
  --chart-scale-02: rgba(16, 185, 129, 0.35);
  --chart-scale-03: rgba(16, 185, 129, 0.55);
  --chart-scale-04: rgba(16, 185, 129, 0.75);
  --chart-scale-05: rgba(16, 185, 129, 0.95);

  /* Grid & Axis Lines */
  --chart-grid: rgba(0, 0, 0, 0.08);
  --chart-axis: rgba(0, 0, 0, 0.4);
  --chart-tooltip-bg: rgba(255, 255, 255, 0.95);
  --chart-tooltip-border: rgba(0, 0, 0, 0.1);
}

.dark {
  /* Bklit Qualitative Chart Series Palette (Dark Mode) */
  --chart-1: #34d399; /* Bright Emerald */
  --chart-2: #22d3ee; /* Bright Cyan */
  --chart-3: #fbbf24; /* Bright Amber */
  --chart-4: #a78bfa; /* Bright Violet */
  --chart-5: #f472b6; /* Bright Pink */

  /* Sequential Density Scale (Dark Mode) */
  --chart-scale-01: rgba(52, 211, 153, 0.15);
  --chart-scale-02: rgba(52, 211, 153, 0.35);
  --chart-scale-03: rgba(52, 211, 153, 0.55);
  --chart-scale-04: rgba(52, 211, 153, 0.75);
  --chart-scale-05: rgba(52, 211, 153, 0.95);

  /* Grid & Axis Lines */
  --chart-grid: rgba(255, 255, 255, 0.08);
  --chart-axis: rgba(255, 255, 255, 0.5);
  --chart-tooltip-bg: rgba(15, 23, 42, 0.95);
  --chart-tooltip-border: rgba(255, 255, 255, 0.15);
}
```

---

## 🛠️ Color Palette Mapping

Bklit UI supports named color props mapped directly to Tailwind palette tokens:

```ts
export const BKLIT_COLOR_MAP = {
  emerald: { stroke: "#10b981", fill: "rgba(16, 185, 129, 0.2)" },
  cyan: { stroke: "#06b6d4", fill: "rgba(6, 182, 212, 0.2)" },
  amber: { stroke: "#f59e0b", fill: "rgba(245, 158, 11, 0.2)" },
  violet: { stroke: "#8b5cf6", fill: "rgba(139, 92, 246, 0.2)" },
  rose: { stroke: "#f43f5e", fill: "rgba(244, 63, 94, 0.2)" },
  blue: { stroke: "#3b82f6", fill: "rgba(59, 130, 246, 0.2)" },
};
```

---

## 💡 `chartCssVars` Helper Utility

Bklit components provide a helper utility `chartCssVars` to generate dynamic inline styles for custom dynamic charts:

```tsx
import { chartCssVars } from "@/components/ui/charts/chart-utils";

export const DynamicThemedContainer = ({ children }: { children: React.ReactNode }) => (
  <div style={chartCssVars({ primary: "emerald", secondary: "cyan" })}>
    {children}
  </div>
);
```
