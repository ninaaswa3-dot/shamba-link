import React, { useState, useEffect } from "react";
import {
  AreaChart as ReAreaChart,
  Area,
  BarChart as ReBarChart,
  Bar,
  LineChart as ReLineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
  RadarChart as ReRadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart as ReScatterChart,
  Scatter,
  ComposedChart as ReComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Brush,
  ReferenceArea,
  ResponsiveContainer,
} from "recharts";
import { cn } from "../../lib/utils";

const defaultColors = ["#10b981", "#06b6d4", "#f59e0b", "#8b5cf6", "#f43f5e", "#3b82f6"];

// ─── 1. Area Chart ────────────────────────────────────────────────────────────
export interface BklitAreaChartProps {
  data: Array<Record<string, any>>;
  index: string;
  categories: string[];
  colors?: string[];
  height?: number;
  showLegend?: boolean;
  className?: string;
}

export function BklitAreaChart({
  data,
  index,
  categories,
  colors = defaultColors,
  height = 300,
  showLegend = false,
  className,
}: BklitAreaChartProps) {
  return (
    <div className={cn("w-full relative", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReAreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            {categories.map((cat, i) => {
              const color = colors[i % colors.length];
              return (
                <linearGradient key={cat} id={`bklit-grad-${cat}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.0} />
                </linearGradient>
              );
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              borderRadius: "1rem",
              color: "#fff",
            }}
          />
          {showLegend && <Legend wrapperStyle={{ paddingTop: "10px" }} />}
          {categories.map((cat, i) => {
            const color = colors[i % colors.length];
            return (
              <Area
                key={cat}
                type="monotone"
                dataKey={cat}
                stroke={color}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={`url(#bklit-grad-${cat})`}
              />
            );
          })}
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── 2. Bar Chart ─────────────────────────────────────────────────────────────
export function BklitBarChart({
  data,
  index,
  categories,
  colors = defaultColors,
  height = 300,
  showLegend = false,
  className,
}: BklitAreaChartProps) {
  return (
    <div className={cn("w-full relative", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              borderRadius: "1rem",
              color: "#fff",
            }}
          />
          {showLegend && <Legend />}
          {categories.map((cat, i) => (
            <Bar
              key={cat}
              dataKey={cat}
              fill={colors[i % colors.length]}
              radius={[6, 6, 0, 0]}
            />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── 3. Line Chart ────────────────────────────────────────────────────────────
export function BklitLineChart({
  data,
  index,
  categories,
  colors = defaultColors,
  height = 300,
  showLegend = false,
  className,
}: BklitAreaChartProps) {
  return (
    <div className={cn("w-full relative", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              borderRadius: "1rem",
              color: "#fff",
            }}
          />
          {showLegend && <Legend />}
          {categories.map((cat, i) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={colors[i % colors.length]}
              strokeWidth={3}
              dot={{ r: 4, fill: colors[i % colors.length] }}
              activeDot={{ r: 7 }}
            />
          ))}
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── 4. Real-time Live Line Streaming Chart ────────────────────────────────────
export function BklitLiveLineChart({
  data: initialData,
  index,
  category,
  color = "#10b981",
  height = 300,
  intervalMs = 1500,
}: {
  data: Array<Record<string, any>>;
  index: string;
  category: string;
  color?: string;
  height?: number;
  intervalMs?: number;
}) {
  const [streamData, setStreamData] = useState(initialData);

  useEffect(() => {
    const timer = setInterval(() => {
      setStreamData((prev) => {
        const last = prev[prev.length - 1] || { [category]: 100 };
        const newVal = Math.max(10, Math.round(last[category] + (Math.random() * 40 - 20)));
        const nextTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
        return [...prev.slice(1), { [index]: nextTime, [category]: newVal }];
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [category, index, intervalMs]);

  return (
    <div className="w-full relative" style={{ height }}>
      <div className="absolute top-2 right-2 flex items-center gap-1.5 z-10 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/30">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">LIVE STREAM</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={streamData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey={index} stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
          <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.95)", borderRadius: "1rem", color: "#fff" }} />
          <Line type="monotone" dataKey={category} stroke={color} strokeWidth={3} isAnimationActive={false} dot={false} />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── 5. Pie / Ring Chart ──────────────────────────────────────────────────────
export function BklitPieChart({
  data,
  nameKey = "name",
  dataKey = "value",
  colors = defaultColors,
  isDonut = false,
  height = 300,
}: {
  data: Array<Record<string, any>>;
  nameKey?: string;
  dataKey?: string;
  colors?: string[];
  isDonut?: boolean;
  height?: number;
}) {
  return (
    <div className="w-full relative" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Tooltip contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.95)", borderRadius: "1rem", color: "#fff" }} />
          <Legend />
          <Pie
            data={data}
            nameKey={nameKey}
            dataKey={dataKey}
            cx="50%"
            cy="50%"
            innerRadius={isDonut ? 60 : 0}
            outerRadius={90}
            paddingAngle={4}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── 6. Gauge KPI Dial ────────────────────────────────────────────────────────
export interface BklitGaugeProps {
  value: number;
  min?: number;
  max?: number;
  title?: string;
  unit?: string;
  className?: string;
}

export function BklitGauge({
  value,
  min = 0,
  max = 100,
  title = "Indicator",
  unit = "%",
  className,
}: BklitGaugeProps) {
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const angle = percentage * 180 - 90;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-6 bg-slate-900/80 rounded-3xl border border-white/10 backdrop-blur-xl shadow-xl",
        className
      )}
    >
      <div className="relative w-48 h-24 overflow-hidden">
        <div className="w-48 h-48 rounded-full border-[14px] border-white/10 border-b-transparent border-l-transparent transform rotate-[45deg]" />
        <div
          className="absolute inset-0 w-48 h-48 rounded-full border-[14px] border-emerald-400 border-b-transparent border-l-transparent transition-transform duration-1000 ease-out"
          style={{ transform: `rotate(${angle + 45}deg)` }}
        />
        <div className="absolute bottom-0 inset-x-0 flex flex-col items-center">
          <span className="text-3xl font-extrabold text-white">
            {value}
            {unit}
          </span>
          <span className="text-xs text-white/60 font-medium">{title}</span>
        </div>
      </div>
    </div>
  );
}

// ─── 7. Shimmering Text Loader Indicator ──────────────────────────────────────
export function BklitShimmeringText({ text = "Loading Bklit Chart..." }: { text?: string }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
      <span className="animate-pulse bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
        {text}
      </span>
    </div>
  );
}
