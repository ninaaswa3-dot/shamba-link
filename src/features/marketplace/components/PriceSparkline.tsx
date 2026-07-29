import React from 'react';

interface PriceSparklineProps {
  price: number;
}

export const PriceSparkline: React.FC<PriceSparklineProps> = ({ price }) => {
  // A pseudo sparkline for visual flair.
  const points = React.useMemo(() => {
    const base = 20;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      // Deterministic pseudo-random variation based on price
      const variation = Math.sin((price + i) * 10) * 10;
      pts.push(`${i * 10},${base - variation}`);
    }
    return pts.join(' L ');
  }, [price]);

  return (
    <svg width="60" height="20" viewBox="0 0 90 40" className="opacity-50">
      <path
        d={`M 0,40 L ${points} L 90,40 Z`}
        fill="url(#sparkline-gradient)"
        opacity="0.2"
      />
      <path
        d={`M ${points}`}
        fill="none"
        stroke="#10b981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="sparkline-gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  );
};
