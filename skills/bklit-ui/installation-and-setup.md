# Bklit UI Installation & Setup Guide

> **Skill Module**: `bklit-ui / installation-and-setup`  
> **Source Link**: [Bklit UI Installation Docs](https://bklit.com/docs/installation)  

---

## 📌 Overview

This document provides step-by-step instructions for configuring the **Bklit UI (`@bklit`)** registry in your React, Next.js, or Vite project using Shadcn UI.

---

## 📋 Prerequisites

Before installing Bklit UI chart components:

1. **React**: `^18.0.0` or `^19.0.0`
2. **Tailwind CSS**: `v3.x` or `v4.x`
3. **Shadcn UI**: Initialized (`npx shadcn@latest init`)
4. **Recharts**: Chart rendering engine (`npm install recharts`)
5. **Lucide React & Framer Motion**: UI icons and animation engine (`npm install lucide-react framer-motion`)

---

## 🚀 Step 1: Configure `components.json` Registry Namespace

Open your project's `components.json` and add `@bklit` to the `registries` property:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  },
  "registries": {
    "@bklit": "https://ui.bklit.com/r/{name}.json"
  }
}
```

---

## 💻 Step 2: Install Chart Components via CLI

You can install any component from the `@bklit` namespace using `shadcn`:

```bash
# Install individual charts
npx shadcn@latest add @bklit/area-chart
npx shadcn@latest add @bklit/bar-chart
npx shadcn@latest add @bklit/line-chart
npx shadcn@latest add @bklit/candlestick-chart
npx shadcn@latest add @bklit/gauge-chart
npx shadcn@latest add @bklit/heatmap-chart
npx shadcn@latest add @bklit/pie-chart
npx shadcn@latest add @bklit/live-line-chart

# Install multiple charts simultaneously
npx shadcn@latest add @bklit/area-chart @bklit/bar-chart @bklit/line-chart @bklit/gauge-chart
```

---

## 🛠️ Step 3: Package Dependencies Summary

When you install a `@bklit` component, the CLI automatically installs required dependencies, including:

- `recharts`: Base SVG/HTML5 canvas charting library.
- `@bklit/shimmering-text`: Animated loading indicator for line/area/heatmap charts.
- `clsx` & `tailwind-merge`: Class merging utilities.
- `framer-motion`: Smooth chart entry animations.

---

## 🧪 Verification Component

Test that Bklit UI is working by placing a test component in your app:

```tsx
import React from "react";
import { AreaChart } from "@/components/ui/charts/area-chart";

const sampleData = [
  { time: "00:00", value: 120 },
  { time: "04:00", value: 240 },
  { time: "08:00", value: 380 },
  { time: "12:00", value: 510 },
  { time: "16:00", value: 420 },
  { time: "20:00", value: 650 },
];

export function BklitVerification() {
  return (
    <div className="p-6 bg-slate-900 rounded-3xl border border-white/10 max-w-xl mx-auto">
      <h4 className="text-white font-bold mb-4">Bklit UI Active</h4>
      <div className="h-64">
        <AreaChart
          data={sampleData}
          index="time"
          categories={["value"]}
          colors={["emerald"]}
        />
      </div>
    </div>
  );
}
```
