import { useEffect, useState } from 'react';

interface SiloFillMeterProps {
  /** Percentage filled (0-100) */
  percent: number;
  /** Number of units reserved */
  unitsReserved: number;
  /** Total units available */
  unitsTotal: number;
  /** Optional: compact mode for smaller displays */
  compact?: boolean;
}

export default function SiloFillMeter({
  percent,
  unitsReserved,
  unitsTotal,
  compact = false,
}: SiloFillMeterProps) {
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setFill(percent), 150);
    return () => clearTimeout(t);
  }, [percent]);

  const urgent = percent >= 80;
  const uid = `silo-${unitsTotal}-${unitsReserved}-${Math.round(percent)}`;

  return (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
      <div className="relative shrink-0" style={{ width: compact ? 24 : 30, height: compact ? 32 : 40 }}>
        {/* Pulsing glow when nearing full capacity */}
        {urgent && (
          <div
            className="absolute -inset-1.5 rounded-full blur-md"
            style={{
              backgroundColor: 'rgba(227, 168, 87, 0.3)',
              animation: 'subtlePulse 2s ease-in-out infinite',
            }}
          />
        )}

        <svg
          viewBox="0 0 36 48"
          className="relative"
          style={{ width: compact ? 24 : 30, height: compact ? 32 : 40 }}
        >
          <defs>
            <clipPath id={`clip-${uid}`}>
              <path d="M4 10 Q18 2 32 10 L32 40 Q18 46 4 40 Z" />
            </clipPath>
            <linearGradient id={`grad-${uid}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#B54A32" />
              <stop offset="100%" stopColor="#E3A857" />
            </linearGradient>
          </defs>

          {/* Silo outline */}
          <path
            d="M4 10 Q18 2 32 10 L32 40 Q18 46 4 40 Z"
            fill="none"
            stroke="#047857"
            strokeOpacity="0.35"
            strokeWidth="2"
          />

          {/* Fill level — animates from 0 to target */}
          <g clipPath={`url(#clip-${uid})`}>
            <rect
              x="0"
              y={48 - fill * 0.44}
              width="36"
              height="48"
              fill={`url(#grad-${uid})`}
              style={{ transition: 'y 950ms cubic-bezier(.22,1,.36,1)' }}
            />
          </g>
        </svg>
      </div>

      <div>
        <div className={`font-mono font-bold text-slate-900 tabular-nums ${compact ? 'text-[11px]' : 'text-xs'}`}>
          {Math.round(percent)}% Reserved
        </div>
        <div className={`text-slate-500 font-medium ${compact ? 'text-[9px]' : 'text-[10px]'}`}>
          {unitsReserved.toLocaleString()} / {unitsTotal.toLocaleString()} units
        </div>
      </div>
    </div>
  );
}
