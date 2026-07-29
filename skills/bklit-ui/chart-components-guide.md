# Bklit UI Chart Components & Recipes Guide

> **Skill Module**: `bklit-ui / chart-components-guide`  
> **Source Link**: [Bklit UI Components Catalog](https://bklit.com/docs/components)  

---

## 📌 Overview

This guide provides copy-paste React + TypeScript component implementations for Bklit UI interactive chart components.

---

## 📈 1. Area Chart (`BklitAreaChart`)

Gradient-filled area chart with tooltips, legend, and gridlines:

```tsx
import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface BklitAreaChartProps {
  data: Array<Record<string, any>>;
  index: string;
  category: string;
  color?: string;
  height?: number;
}

export const BklitAreaChart: React.FC<BklitAreaChartProps> = ({
  data,
  index,
  category,
  color = "#10b981",
  height = 300,
}) => {
  const gradientId = `bklit-area-grad-${category}`;

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4} />
              <stop offset="95%" stopColor={color} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              borderRadius: "1rem",
              color: "#fff",
            }}
          />
          <Area type="monotone" dataKey={category} stroke={color} strokeWidth={2.5} fillOpacity={1} fill={`url(#${gradientId})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
```

---

## 📊 2. Bar Chart (`BklitBarChart`)

Rounded bar chart for discrete comparisons:

```tsx
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface BklitBarChartProps {
  data: Array<Record<string, any>>;
  index: string;
  category: string;
  color?: string;
  height?: number;
}

export const BklitBarChart: React.FC<BklitBarChartProps> = ({
  data,
  index,
  category,
  color = "#06b6d4",
  height = 300,
}) => {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              borderRadius: "1rem",
              color: "#fff",
            }}
          />
          <Bar dataKey={category} fill={color} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
```

---

## 🕯️ 3. Candlestick Chart (`BklitCandlestickChart`)

Financial Open-High-Low-Close (OHLC) chart for market assets and produce price indexes:

```tsx
import React from "react";

export interface CandlestickData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export const BklitCandlestickChart: React.FC<{ data: CandlestickData[]; height?: number }> = ({
  data,
  height = 300,
}) => {
  const maxVal = Math.max(...data.map((d) => d.high));
  const minVal = Math.min(...data.map((d) => d.low));
  const range = maxVal - minVal || 1;

  const getY = (val: number) => height - ((val - minVal) / range) * (height - 40) - 20;

  return (
    <div className="w-full bg-slate-950/60 rounded-2xl p-4 border border-white/10 overflow-x-auto">
      <svg className="w-full" height={height}>
        {data.map((d, i) => {
          const isBull = d.close >= d.open;
          const color = isBull ? "#10b981" : "#f43f5e";
          const x = (i + 0.5) * (100 / data.length) + "%";
          const openY = getY(d.open);
          const closeY = getY(d.close);
          const highY = getY(d.high);
          const lowY = getY(d.low);

          const bodyTop = Math.min(openY, closeY);
          const bodyHeight = Math.max(Math.abs(closeY - openY), 2);

          return (
            <g key={d.time} className="hover:opacity-80 transition-opacity">
              {/* Wick Line */}
              <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth={1.5} />
              {/* Candle Body */}
              <rect
                x={`calc(${x} - 6px)`}
                y={bodyTop}
                width={12}
                height={bodyHeight}
                fill={color}
                rx={2}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
```

---

## ⏱️ 4. Gauge KPI Dial (`BklitGaugeChart`)

Radial dial indicator for performance KPIs (e.g. Silo Capacity, Credit Score, Battery/Soil Moisture):

```tsx
import React from "react";

export const BklitGaugeChart = ({
  value,
  min = 0,
  max = 100,
  label = "Silo Capacity",
}: {
  value: number;
  min?: number;
  max?: number;
  label?: string;
}) => {
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const angle = percentage * 180 - 90; // -90 to +90 degrees

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900/80 rounded-3xl border border-white/10">
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Outer Arc Track */}
        <div className="w-48 h-48 rounded-full border-[14px] border-white/10 border-b-transparent border-l-transparent transform rotate-[45deg]" />
        
        {/* Active Value Arc */}
        <div
          className="absolute inset-0 w-48 h-48 rounded-full border-[14px] border-emerald-400 border-b-transparent border-l-transparent transition-transform duration-1000 ease-out"
          style={{ transform: `rotate(${angle + 45}deg)` }}
        />

        {/* Center Readout */}
        <div className="absolute bottom-0 inset-x-0 flex flex-col items-center">
          <span className="text-3xl font-extrabold text-white">{value}%</span>
          <span className="text-xs text-white/60 font-medium">{label}</span>
        </div>
      </div>
    </div>
  );
};
```
