import React, { useMemo } from 'react';

export interface HeatmapData {
  x: number;
  y: number;
  value: number; // typically 0 to 1
}

export interface SoilHeatmapProps {
  data: HeatmapData[];
  rows: number;
  cols: number;
  width?: number;
  height?: number;
  title?: string;
  lowColor?: string;
  highColor?: string;
}

export const SoilHeatmap: React.FC<SoilHeatmapProps> = ({
  data,
  rows,
  cols,
  width = 600,
  height = 400,
  title = 'Field Soil Heatmap (Moisture / pH)',
  lowColor = '#e74c3c', // Red for dry/low
  highColor = '#3498db', // Blue for wet/high
}) => {
  const cellWidth = width / cols;
  const cellHeight = height / rows;

  const getInterpolatedColor = (value: number) => {
    // A simple linear interpolation between lowColor and highColor
    // Assuming hex codes for simplicity, but let's use a standard CSS hsl for easier interpolation if possible,
    // or just calculate RGB. We'll implement a simple hex to rgb interpolator.
    const hex2rgb = (hex: string) => {
      const v = parseInt(hex.replace('#', ''), 16);
      return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
    };

    const c1 = hex2rgb(lowColor);
    const c2 = hex2rgb(highColor);

    const r = Math.round(c1[0] + (c2[0] - c1[0]) * value);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * value);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * value);

    return `rgb(${r},${g},${b})`;
  };

  const grid = useMemo(() => {
    const dataMap = new Map<string, number>();
    data.forEach((d) => dataMap.set(`${d.x},${d.y}`, d.value));

    const cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = dataMap.get(`${c},${r}`) ?? 0;
        cells.push({
          x: c,
          y: r,
          value: val,
        });
      }
    }
    return cells;
  }, [data, rows, cols]);

  return (
    <div className="agri-glass-card p-6 rounded-2xl shadow-xl flex flex-col items-center">
      <h3 className="agri-gradient-text text-2xl font-extrabold mb-6 uppercase tracking-wide">{title}</h3>
      <svg width={width} height={height} className="rounded-lg overflow-hidden shadow-inner">
        {grid.map((cell) => (
          <rect
            key={`${cell.x}-${cell.y}`}
            x={cell.x * cellWidth}
            y={cell.y * cellHeight}
            width={cellWidth}
            height={cellHeight}
            fill={getInterpolatedColor(cell.value)}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={1}
            className="transition-colors duration-300 hover:opacity-80"
          >
            <title>{`Row: ${cell.y + 1}, Col: ${cell.x + 1} | Value: ${(cell.value * 100).toFixed(1)}%`}</title>
          </rect>
        ))}
      </svg>
      <div className="mt-4 flex items-center w-full justify-between px-4">
        <div className="flex items-center space-x-2">
          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: lowColor }} />
          <span className="text-sm font-medium text-gray-600">Low / Critical</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-600">Optimal / High</span>
          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: highColor }} />
        </div>
      </div>
    </div>
  );
};
