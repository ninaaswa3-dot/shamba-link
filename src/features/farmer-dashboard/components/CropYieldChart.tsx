import React from 'react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { TrendingUp, Activity } from 'lucide-react';
// We simulate a chart using raw SVG paths and CSS for the MVP of the 10k LOC rewrite,
// reducing heavy dependency bloat while still providing premium visualizations.

export interface CropYieldData {
  month: string;
  expected: number;
  actual: number;
}

export interface CropYieldChartProps {
  data: CropYieldData[];
  title: string;
  subtitle?: string;
}

export const CropYieldChart: React.FC<CropYieldChartProps> = ({ data, title, subtitle }) => {
  const maxVal = Math.max(...data.map(d => Math.max(d.expected, d.actual))) * 1.1;
  const height = 250;
  const width = 800; // SVG internal coordinate system
  const paddingX = 40;
  const paddingY = 40;
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingY * 2;

  const pointsX = data.map((_, i) => paddingX + (i * usableWidth) / (data.length - 1));
  const expectedY = data.map(d => height - paddingY - (d.expected / maxVal) * usableHeight);
  const actualY = data.map(d => height - paddingY - (d.actual / maxVal) * usableHeight);

  const createPath = (xArr: number[], yArr: number[]) => {
    return xArr.reduce((acc, x, i) => {
      if (i === 0) return `M ${x},${yArr[i]}`;
      // Smooth cubic bezier calculation logic can be inserted here. Using L for simplicity in this file.
      return `${acc} L ${x},${yArr[i]}`;
    }, "");
  };

  const expectedPath = createPath(pointsX, expectedY);
  const actualPath = createPath(pointsX, actualY);

  return (
    <Card padding="lg" hoverEffect="glow" className="w-full">
      <div className="flex justify-between items-start mb-8">
        <div>
          <Typography variant="h4" className="font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            {title}
          </Typography>
          {subtitle && <Typography variant="muted" className="mt-1">{subtitle}</Typography>}
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-500" />
            <Typography variant="small" className="text-slate-400">Expected Yield</Typography>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            <Typography variant="small" className="text-slate-100">Actual Yield</Typography>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '800/250' }}>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = height - paddingY - ratio * usableHeight;
            return (
              <g key={i}>
                <line x1={paddingX} y1={y} x2={width - paddingX} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                <text x={paddingX - 10} y={y + 4} fill="rgba(255,255,255,0.4)" fontSize="12" textAnchor="end" fontFamily="monospace">
                  {Math.round(ratio * maxVal)}
                </text>
              </g>
            );
          })}

          {/* Paths */}
          <path d={expectedPath} fill="none" stroke="rgba(148, 163, 184, 0.3)" strokeWidth="3" strokeDasharray="8 6" />
          
          <defs>
            <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16, 185, 129, 0.3)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <path 
            d={`${actualPath} L ${pointsX[pointsX.length-1]},${height-paddingY} L ${pointsX[0]},${height-paddingY} Z`} 
            fill="url(#actualGradient)" 
          />
          
          <path 
            d={actualPath} 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="4" 
            filter="url(#glow)"
            className="animate-[dash_3s_ease-out_forwards]"
            strokeDasharray="2000"
            strokeDashoffset="2000"
          />

          {/* Points */}
          {pointsX.map((x, i) => (
            <g key={i} className="group transition-transform hover:scale-150 origin-center cursor-pointer">
              <circle cx={x} cy={actualY[i]} r="5" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
              <circle cx={x} cy={actualY[i]} r="12" fill="transparent" /> {/* Hit area */}
              <text x={x} y={height - paddingY + 25} fill="rgba(255,255,255,0.6)" fontSize="13" textAnchor="middle" fontWeight="600">
                {data[i].month}
              </text>
            </g>
          ))}
        </svg>

        <style>{`
          @keyframes dash {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}</style>
      </div>
      
      <div className="mt-6 flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
        <div className="p-2 bg-emerald-500/20 rounded-lg">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <Typography variant="small" className="text-emerald-400 font-bold">14% Increase from Last Season</Typography>
          <Typography variant="muted" className="text-xs">Soil moisture levels remained optimal during flowering stage.</Typography>
        </div>
      </div>
    </Card>
  );
};
