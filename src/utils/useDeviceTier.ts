import { useEffect, useState } from 'react';

export type DeviceTier = 'high' | 'low';

/**
 * Detects device capability tier based on:
 * - Network connection quality (2G/slow-2G)
 * - Available device memory (≤1GB)
 * - User preference for reduced motion
 *
 * Returns 'low' for budget devices or users who prefer reduced motion,
 * 'high' otherwise. Use this to conditionally render heavy visuals
 * like THREE.js scenes, complex animations, and backdrop filters.
 *
 * Critical for Kenyan users on budget Android phones with 2G connections.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>('high');

  useEffect(() => {
    const conn =
      (navigator as any).connection ||
      (navigator as any).mozConnection ||
      (navigator as any).webkitConnection;

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const veryLowNetwork =
      conn && ['slow-2g', '2g'].includes(conn.effectiveType);

    const veryLowMemory =
      (navigator as any).deviceMemory &&
      (navigator as any).deviceMemory <= 1;

    setTier(reducedMotion || veryLowNetwork || veryLowMemory ? 'low' : 'high');
  }, []);

  return tier;
}
