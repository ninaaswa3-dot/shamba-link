import React, { useMemo } from 'react';

export interface DataPoint {
  x: number;
  y: number;
  label?: string;
}

export interface AgriLineChartProps {
  data: DataPoint[];
  width?: number;
  height?: number;
  margin?: { top: number; right: number; bottom: number; left: number };
  color?: string;
  showGridLines?: boolean;
  title?: string;
}

export const AgriLineChart: React.FC<AgriLineChartProps> = ({
  data,
  width = 600,
  height = 400,
  margin = { top: 40, right: 40, bottom: 40, left: 40 },
  color = '#2ecc71',
  showGridLines = true,
  title = 'Agricultural Data Trends',
}) => {
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const minX = useMemo(() => Math.min(...data.map((d) => d.x)), [data]);
  const maxX = useMemo(() => Math.max(...data.map((d) => d.x)), [data]);
  const minY = useMemo(() => Math.min(0, ...data.map((d) => d.y)), [data]);
  const maxY = useMemo(() => Math.max(...data.map((d) => d.y)), [data]);

  const xScale = (x: number) => ((x - minX) / (maxX - minX)) * innerWidth;
  const yScale = (y: number) => innerHeight - ((y - minY) / (maxY - minY)) * innerHeight;

  const pathData = useMemo(() => {
    if (data.length === 0) return '';
    return data
      .map((point, index) => {
        const xPos = xScale(point.x);
        const yPos = yScale(point.y);
        return `${index === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
      })
      .join(' ');
  }, [data, xScale, yScale]);

  const gridLinesY = useMemo(() => {
    const lines = [];
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
      const val = minY + (maxY - minY) * (i / steps);
      lines.push(val);
    }
    return lines;
  }, [minY, maxY]);

  return (
    <div className="agri-glass-card p-4 rounded-xl shadow-lg flex flex-col items-center">
      <h3 className="agri-gradient-text text-xl font-bold mb-4">{title}</h3>
      <svg width={width} height={height} className="overflow-visible">
        <g transform={`translate(${margin.left},${margin.top})`}>
          {/* Grid Lines */}
          {showGridLines &&
            gridLinesY.map((val, i) => (
              <g key={i} className="text-gray-400">
                <line
                  x1={0}
                  y1={yScale(val)}
                  x2={innerWidth}
                  y2={yScale(val)}
                  stroke="currentColor"
                  strokeOpacity={0.2}
                  strokeDasharray="4 4"
                />
                <text
                  x={-10}
                  y={yScale(val)}
                  textAnchor="end"
                  alignmentBaseline="middle"
                  fill="currentColor"
                  fontSize="12"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

          {/* X and Y Axes */}
          <line x1={0} y1={innerHeight} x2={innerWidth} y2={innerHeight} stroke="currentColor" strokeWidth={2} />
          <line x1={0} y1={0} x2={0} y2={innerHeight} stroke="currentColor" strokeWidth={2} />

          {/* Line Path */}
          <path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            className="drop-shadow-md"
          />

          {/* Data Points */}
          {data.map((point, i) => (
            <circle
              key={i}
              cx={xScale(point.x)}
              cy={yScale(point.y)}
              r={4}
              fill="white"
              stroke={color}
              strokeWidth={2}
              className="hover:r-6 transition-all duration-200 cursor-pointer"
            >
              <title>{`X: ${point.x}, Y: ${point.y}${point.label ? ` (${point.label})` : ''}`}</title>
            </circle>
          ))}
        </g>
      </svg>
    </div>
  );
};
