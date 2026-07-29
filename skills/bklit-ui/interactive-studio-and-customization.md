# Bklit UI Interactive Studio & Customization Guide

> **Skill Module**: `bklit-ui / interactive-studio-and-customization`  
> **Source Link**: [Bklit Studio](https://bklit.com/studio)  

---

## 📌 Overview

Bklit Studio ([bklit.com/studio](https://bklit.com/studio)) provides an interactive web workspace to fine-tune chart props, color gradients, animation reveal speeds, and custom indicators, generating clean code.

This guide details advanced customization hooks and animation techniques for Bklit UI charts.

---

## 🎣 1. `useChart` Hook

The `useChart` hook exposes internal chart state (active index, hover item, mouse coordinates, crosshair values, and series visibility):

```tsx
import { useChart } from "@/components/ui/charts/use-chart";

export const CustomChartLegend = () => {
  const { activeSeries, toggleSeries, activeItem } = useChart();

  return (
    <div className="flex items-center gap-4 py-2">
      {activeSeries.map((series) => (
        <button
          key={series.name}
          onClick={() => toggleSeries(series.name)}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-opacity ${
            series.visible ? "opacity-100" : "opacity-40"
          }`}
          style={{ backgroundColor: series.color, color: "#fff" }}
        >
          {series.name}
        </button>
      ))}

      {activeItem && (
        <div className="ml-auto text-xs text-emerald-400 font-mono">
          Hovered: {activeItem.key} = {activeItem.value}
        </div>
      )}
    </div>
  );
};
```

---

## 🎬 2. `revealSignature` Entrance Animations

Bklit charts support `revealSignature` animations for staggering path draws and bar growths on entry:

```tsx
import { LineChart } from "@/components/ui/charts/line-chart";

export const AnimatedMetricsChart = ({ data }: { data: any[] }) => (
  <LineChart
    data={data}
    index="date"
    categories={["revenue"]}
    colors={["emerald"]}
    animateOnMount={true}
    revealSignature={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
  />
);
```

---

## 🎯 3. Custom Indicators & Crosshairs

Enhance Financial and Stock charts with custom crosshair guidelines and threshold indicator lines:

```tsx
import { ReferenceLine } from "recharts";

export const CustomThresholdLine = ({ targetValue = 500 }: { targetValue?: number }) => (
  <ReferenceLine
    y={targetValue}
    stroke="#f43f5e"
    strokeDasharray="4 4"
    label={{
      value: `Target Threshold ($${targetValue})`,
      fill: "#f43f5e",
      fontSize: 12,
      position: "top",
    }}
  />
);
```
