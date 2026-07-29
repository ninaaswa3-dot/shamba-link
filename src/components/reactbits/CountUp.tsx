import React, { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  enableBeatPulse?: boolean;
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  prefix = '',
  suffix = '',
  decimals = 0,
  enableBeatPulse = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [hasPulseFired, setHasPulseFired] = useState(false);

  const startValue = direction === 'down' ? to : from;
  const endValue = direction === 'down' ? from : to;

  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, {
    damping: 24,
    stiffness: 110,
    duration: duration * 1000,
  });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        motionValue.set(endValue);
        setHasPulseFired(true);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, endValue, motionValue, delay]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        const formatted = Number(latest).toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
        ref.current.textContent = `${prefix}${formatted}${suffix}`;
      }
    });
    return () => unsubscribe();
  }, [springValue, prefix, suffix, decimals]);

  return (
    <span className="relative inline-flex items-center">
      {enableBeatPulse && hasPulseFired && (
        <span
          aria-hidden="true"
          className="absolute -inset-2 -z-10 animate-ping rounded-xl bg-emerald-400/20 duration-1000"
        />
      )}
      <span ref={ref} className={`font-mono inline-block ${className}`}>
        {prefix}
        {startValue.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
