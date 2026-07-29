---
name: bklit-ui
description: Comprehensive skill guide for Bklit UI (@bklit) — modern, interactive, Shadcn-compatible charts and data visualization library for React, Next.js, and Tailwind CSS.
---

# Bklit UI (Interactive Charts & Data Visualization) Skill Guide

> **Skill Name**: `bklit-ui`  
> **Package / Namespace**: `@bklit`  
> **Source Library**: Bklit UI ([bklit.com](https://bklit.com))  
> **Target Environment**: React 18/19, TypeScript, Tailwind CSS (v3/v4), Recharts, Framer Motion, Shadcn UI  
> **Reference Documentation**: [Bklit UI Installation & Skills Docs](https://bklit.com/docs/skills)  

---

## 📌 Executive Summary

**Bklit UI** (`@bklit`) is an open-source, production-ready charting and data visualization component library built on top of `shadcn/ui` and `Recharts`. It enables rich, animated, responsive, accessible, and themeable data visualizers including financial candlestick charts, live streaming line charts, heatmap grids, choropleth maps, gauge meters, sankey flow diagrams, funnel funnels, and composed multi-axis charts.

This skill equips Antigravity AI agents and developers with complete guidance to install, compose, theme, animate, and customize all Bklit UI charts instantly.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | File Link |
| :--- | :--- | :--- |
| 🚀 **Installation & Setup** | Configuring `@bklit` in `components.json`, installing via Shadcn CLI, package dependencies | [`installation-and-setup.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/installation-and-setup.md) |
| 🎨 **Theming & Color Palettes** | Series palette variables (`--chart-1`…`--chart-5`), sequential scales (`--chart-scale-01`…`05`), dark mode | [`theming-and-palettes.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/theming-and-palettes.md) |
| 📊 **Chart Components Guide** | Recipes for 15+ chart types: Area, Bar, Line, Live Streaming, Candlestick, Pie/Ring, Heatmap, Gauge, etc. | [`chart-components-guide.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/chart-components-guide.md) |
| ⚡ **Interactive Studio & Customization** | Using `useChart` hook, custom indicators, `revealSignature` animations, tooltips, brushes, crosshairs | [`interactive-studio-and-customization.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/interactive-studio-and-customization.md) |

---

## 📊 Chart Catalog Overview

| Chart Type | Key Features | CLI Install Command |
| :--- | :--- | :--- |
| 📈 **Area Chart** | Smooth gradient fills, stacked metrics, area threshold overlays | `npx shadcn@latest add @bklit/area-chart` |
| 📊 **Bar Chart** | Multi-series bars, rounded corners, stacked & grouped modes | `npx shadcn@latest add @bklit/bar-chart` |
| 🕯️ **Candlestick Chart** | Financial OHLC bars, bullish/bearish indicators, crosshair tooltips | `npx shadcn@latest add @bklit/candlestick-chart` |
| 🗺️ **Choropleth Chart** | Geographical data density, regional fill scales, map tooltips | `npx shadcn@latest add @bklit/choropleth-chart` |
| 🔀 **Composed Chart** | Combined Bar + Line + Area on single or dual Y-axes | `npx shadcn@latest add @bklit/composed-chart` |
| 🌪️ **Funnel Chart** | Conversion funnel stages, drop-off percentages, step labels | `npx shadcn@latest add @bklit/funnel-chart` |
| ⏱️ **Gauge Chart** | Radial KPI progress dial, min/max target markers, needle indicator | `npx shadcn@latest add @bklit/gauge-chart` |
| 🟦 **Heatmap Chart** | Matrix density grid, sequential color scaling (`--chart-scale`) | `npx shadcn@latest add @bklit/heatmap-chart` |
| 📈 **Line Chart** | Curved splines, dot markers, multi-line comparisons | `npx shadcn@latest add @bklit/line-chart` |
| ⚡ **Live Line Chart** | Real-time streaming data ticker, rolling window buffer | `npx shadcn@latest add @bklit/live-line-chart` |
| 📉 **Profit/Loss Line** | Baseline zero-line reference, positive vs negative color splits | `npx shadcn@latest add @bklit/profit-loss-line` |
| 🥧 **Pie & Ring Chart** | Donut slices, center KPI readout, hover elevation | `npx shadcn@latest add @bklit/pie-chart` |
| 🎯 **Radar Chart** | Spiderweb multi-attribute comparison, filled polygons | `npx shadcn@latest add @bklit/radar-chart` |
| 🌊 **Sankey Chart** | Node flow transfer widths, multi-stage volume pathways | `npx shadcn@latest add @bklit/sankey-chart` |
| ☀️ **Sunburst Chart** | Multi-tiered hierarchical ring breakdown | `npx shadcn@latest add @bklit/sunburst-chart` |

---

## ⚡ Quickstart Cheat Sheet

### 1. Add Registry Namespace (`components.json`)
```json
{
  "registries": {
    "@bklit": "https://ui.bklit.com/r/{name}.json"
  }
}
```

### 2. Install Chart via CLI
```bash
npx shadcn@latest add @bklit/area-chart @bklit/bar-chart @bklit/line-chart
```

### 3. Basic Area Chart Usage Example
```tsx
import { AreaChart } from "@/components/ui/charts/area-chart";

const chartData = [
  { month: "Jan", yield: 400, revenue: 2400 },
  { month: "Feb", yield: 600, revenue: 3200 },
  { month: "Mar", yield: 800, revenue: 4100 },
  { month: "Apr", yield: 1100, revenue: 5400 },
];

export function FarmYieldChart() {
  return (
    <div className="w-full h-72 p-4 bg-slate-900/80 rounded-2xl border border-white/10">
      <AreaChart
        data={chartData}
        index="month"
        categories={["yield", "revenue"]}
        colors={["emerald", "cyan"]}
        valueFormatter={(val) => `$${val.toLocaleString()}`}
        showLegend={true}
        showGridLines={true}
      />
    </div>
  );
}
```

---

## 🛠️ Composition Rules & Best Practices

1. **Semantic Palette Tokens**: Use `--chart-1` through `--chart-5` for qualitative data series, and `--chart-scale-01` through `--chart-scale-05` for heatmaps and sequential maps.
2. **Container Sizing**: Always wrap chart components in a container with defined height (`h-64`, `h-80`, `h-[400px]`) and width (`w-full`) to enable responsive SVGs.
3. **Accessibility**: Provide clear titles, ARIA labels, and readable value formatters for keyboard and screen-reader accessibility.
4. **Smooth Animations**: Use `revealSignature` for entrance animations and `motion` for tooltip transitions.

---

## 🔗 Related Resources

- [Official Bklit Studio](https://bklit.com/studio)
- [Bklit Skill Documentation](https://bklit.com/docs/skills)
- [Installation Guide](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/installation-and-setup.md)
- [Theming & Color Palettes](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/theming-and-palettes.md)
- [Chart Components Recipes](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/chart-components-guide.md)
- [Interactive Studio & Customization](file:///c:/Users/DELL/Downloads/shamba%20link/skills/bklit-ui/interactive-studio-and-customization.md)
