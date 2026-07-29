import { Listing, Profile } from '../types';
import { distanceKm, LatLng } from './geo';

export interface ProactiveAlert {
  id: string;
  type: 'co_ship' | 'price_arbitrage' | 'demand_surge' | 'harvest_surge';
  severity: 'high' | 'medium' | 'info';
  title: string;
  description: string;
  actionText: string;
  affectedListings: Listing[];
  potentialSavingsKes?: number;
  locationName: string;
  coordinates?: LatLng;
}

export interface FreightEstimate {
  distanceKm: number;
  basePriceKes: number;
  fuelSurchargeKes: number;
  totalCostKes: number;
  coShipSavingsKes: number;
  estimatedHours: number;
}

/**
 * Generates commercial trade alerts focusing on buyer savings, co-shipping freight pooling,
 * price arbitrage corridors, and wholesale buyer demand surges.
 */
export function generateProactiveGeoAlerts(
  userLocation: LatLng | null,
  listings: Listing[],
  profiles: Profile[]
): ProactiveAlert[] {
  const alerts: ProactiveAlert[] = [];
  const activeListings = listings.filter((l) => l.status === 'active' || l.status === 'pending_payment');

  if (activeListings.length === 0) return alerts;

  // 1. Co-Shipping Transport Aggregation Pool (Buyer & Producer Delivery Savings)
  const kiambuListings = activeListings.filter(
    (l) => (l.county || '').toLowerCase().includes('kiambu') || (l.county || '').toLowerCase().includes('nairobi')
  );

  if (kiambuListings.length >= 2) {
    const totalVolumeKg = kiambuListings.reduce((sum, l) => sum + (l.quantity || 100), 0);
    const estimatedSavings = Math.round(totalVolumeKg * 4.5);

    alerts.push({
      id: 'co-ship-kiambu',
      type: 'co_ship',
      severity: 'high',
      title: 'Commercial Co-Ship Freight Pool Ready',
      description: `${kiambuListings.length} nearby verified producers have ~${totalVolumeKg.toLocaleString()}kg produce ready for dispatch. Pool freight to save 28% on delivery.`,
      actionText: 'Join Delivery Pool',
      affectedListings: kiambuListings,
      potentialSavingsKes: estimatedSavings,
      locationName: 'Kiambu - Nairobi Corridor',
      coordinates: { lat: -1.1667, lng: 36.8333 },
    });
  }

  // 2. Regional Price Arbitrage & High Margin Corridor
  const tomatoListings = activeListings.filter((l) => l.title.toLowerCase().includes('tomato'));
  if (tomatoListings.length > 0) {
    alerts.push({
      id: 'price-arbitrage-tomatoes',
      type: 'price_arbitrage',
      severity: 'medium',
      title: 'High-Margin Trade Corridor Active',
      description: 'Nairobi wholesale buyers paying KES 95/kg vs Nakuru farmgate KES 60/kg. Prime arbitrage opportunity for bulk buyers.',
      actionText: 'Explore Trade Deals',
      affectedListings: tomatoListings,
      locationName: 'Nairobi - Nakuru Corridor',
      coordinates: { lat: -0.3031, lng: 36.0800 },
    });
  }

  // 3. Wholesale Buyer Demand Surge
  alerts.push({
    id: 'demand-surge-nairobi',
    type: 'demand_surge',
    severity: 'info',
    title: 'Wholesale Buyer Sourcing Surge',
    description: 'Elevated procurement demand from Nairobi grocers & restaurants for fresh poultry, eggs, and leafy vegetables.',
    actionText: 'View Sourcing Demand',
    affectedListings: activeListings.slice(0, 3),
    locationName: 'Nairobi Central Market Hub',
    coordinates: { lat: -1.286389, lng: 36.817223 },
  });

  // 4. Location-tailored proximity sourcing alert for buyers
  if (userLocation) {
    const nearbyListings = activeListings.filter((l) => {
      if (l.latitude && l.longitude) {
        return distanceKm(userLocation, { lat: l.latitude, lng: l.longitude }) <= 25;
      }
      return false;
    });

    if (nearbyListings.length > 0) {
      alerts.push({
        id: 'nearby-harvest-surge',
        type: 'harvest_surge',
        severity: 'info',
        title: `${nearbyListings.length} Direct Producer Batches Ready Within 25km`,
        description: 'Direct farmgate inventory available for immediate buyer pickup or express local dispatch.',
        actionText: 'Source Nearby Batches',
        affectedListings: nearbyListings,
        locationName: 'Your Buyer Radius',
        coordinates: userLocation,
      });
    }
  }

  return alerts;
}

/**
 * Calculates commercial freight estimates, delivery charges, and co-shipping discounts.
 */
export function calculateFreightEstimate(distanceKmVal: number, weightKg: number = 500): FreightEstimate {
  const safeDistance = Math.max(distanceKmVal, 2);
  const baseRatePerKm = 120; // KES per km for commercial dispatch vehicle
  const weightFactor = 1 + (weightKg / 2000);

  const basePriceKes = Math.round(safeDistance * baseRatePerKm * weightFactor);
  const fuelSurchargeKes = Math.round(basePriceKes * 0.12);
  const totalCostKes = basePriceKes + fuelSurchargeKes;
  const coShipSavingsKes = Math.round(totalCostKes * 0.28); // 28% savings when freight pooled
  const estimatedHours = Math.max(0.5, Math.round((safeDistance / 45) * 10) / 10);

  return {
    distanceKm: Math.round(safeDistance * 10) / 10,
    basePriceKes,
    fuelSurchargeKes,
    totalCostKes,
    coShipSavingsKes,
    estimatedHours,
  };
}
