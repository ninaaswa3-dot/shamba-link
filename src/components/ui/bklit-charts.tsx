import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const defaultColors = ["#10b981", "#06b6d4", "#f59e0b", "#8b5cf6", "#f43f5e", "#3b82f6"];

// ─── 1. Bklit Area Chart (Native SVG & Motion) ───────────────────────────────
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
  height = 240,
  className,
}: BklitAreaChartProps) {
  if (!data || data.length === 0) return null;

  const width = 600;
  const padding = 30;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;

  const firstCat = categories[0] || "value";
  const maxVal = Math.max(...data.map((d) => Number(d[firstCat]) || 0), 100);

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1 || 1)) * chartW;
    const val = Number(d[firstCat]) || 0;
    const y = height - padding - (val / maxVal) * chartH;
    return { x, y, label: d[index], val };
  });

  const pathD = points.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    ""
  );

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className={cn("w-full relative overflow-hidden", className)}>
      <svg className="w-full h-auto" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="bklit-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors[0]} stopOpacity={0.45} />
            <stop offset="100%" stopColor={colors[0]} stopOpacity={0.0} />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((r) => (
          <line
            key={r}
            x1={padding}
            y1={padding + r * chartH}
            x2={width - padding}
            y2={padding + r * chartH}
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 4"
          />
        ))}

        {/* Area fill */}
        <path d={areaD} fill="url(#bklit-area-grad)" />

        {/* Line path */}
        <motion.path
          d={pathD}
          fill="none"
          stroke={colors[0]}
          strokeWidth={3}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {/* Points */}
        {points.map((p, idx) => (
          <g key={idx}>
            <circle cx={p.x} cy={p.y} r={4} fill={colors[0]} />
            <text
              x={p.x}
              y={height - 8}
              fill="rgba(255,255,255,0.5)"
              fontSize={10}
              textAnchor="middle"
              className="font-mono"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─── 2. Real-time Live Line Streaming Chart ────────────────────────────────────
export function BklitLiveLineChart({
  data: initialData,
  index,
  category,
  color = "#10b981",
  height = 200,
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
        const last = prev[prev.length - 1] || { [category]: 3500 };
        const newVal = Math.max(2000, Math.round(Number(last[category]) + (Math.random() * 80 - 40)));
        const nextTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        return [...prev.slice(1), { [index]: nextTime, [category]: newVal }];
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [category, index, intervalMs]);

  return (
    <div className="w-full relative">
      <BklitAreaChart data={streamData} index={index} categories={[category]} colors={[color]} height={height} />
    </div>
  );
}

// ─── 3. Gauge Dial ─────────────────────────────────────────────────────────────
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

// ─── 4. Heatmap Matrix Grid ────────────────────────────────────────────────────
export function BklitHeatmapGrid({
  data,
  className,
}: {
  data: Array<{ label: string; value: number }>;
  className?: string;
}) {
  const getColor = (val: number) => {
    if (val > 80) return "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/30";
    if (val > 50) return "bg-emerald-600/80 text-white";
    if (val > 25) return "bg-teal-700/60 text-emerald-100";
    return "bg-slate-800/60 text-slate-400";
  };

  return (
    <div className={cn("grid grid-cols-4 gap-2.5 p-4 bg-slate-950/80 border border-emerald-500/20 rounded-3xl backdrop-blur-2xl", className)}>
      {data.map((item, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.05 }}
          className={cn(
            "p-3 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border border-white/10",
            getColor(item.value)
          )}
        >
          <span className="text-[10px] font-bold tracking-wider uppercase">{item.label}</span>
          <span className="text-xs font-mono font-black">{item.value}%</span>
        </motion.div>
      ))}
    </div>
  );
}

// ─── 5. Shimmering Text ────────────────────────────────────────────────────────
export function BklitShimmeringText({ text = "Loading Bklit Chart..." }: { text?: string }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
      <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
        {text}
      </span>
    </div>
  );
}
