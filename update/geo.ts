/**
 * Geo utilities — distance calculation and formatting.
 * Pure functions, no store/React dependency, so they're safe to use
 * from both ProduceMap and any listing form that wants a "X km away" label.
 */

export interface LatLng {
  lat: number;
  lng: number;
}

/**
 * Great-circle distance between two points, in kilometers.
 * Standard Haversine formula — accurate enough for "how far is this
 * farm from me" at county/country scale (small margin of error,
 * doesn't account for road distance or terrain).
 */
export function distanceKm(a: LatLng, b: LatLng): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return R * c;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Human-friendly distance label.
 * Under 1km -> meters ("450m away"), otherwise km with sensible precision.
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)}m away`;
  }
  if (km < 10) {
    return `${km.toFixed(1)}km away`;
  }
  return `${Math.round(km)}km away`;
}

/**
 * Deterministic fallback offset used only when a listing has no real
 * coordinates. Kept intentionally small and clearly documented as an
 * approximation — callers should show an "Approximate area" badge
 * whenever this path is used rather than presenting it as precise.
 */
export function approximateOffset(seedId: string): { latOffset: number; lngOffset: number } {
  let hash = 0;
  for (let i = 0; i < seedId.length; i++) {
    hash = seedId.charCodeAt(i) + ((hash << 5) - hash);
  }
  const latOffset = ((hash % 100) / 100 - 0.5) * 0.08;
  const lngOffset = (((hash >> 8) % 100) / 100 - 0.5) * 0.08;
  return { latOffset, lngOffset };
}
