import { describe, it, expect } from 'vitest';
import { generateProactiveGeoAlerts, calculateFreightEstimate } from '../../src/utils/geoProactiveEngine';
import type { Listing, Profile } from '../../src/types';

describe('geoProactiveEngine Business Unit Tests', () => {
  const mockListings: Listing[] = [
    {
      id: 'l-1',
      farmer_id: 'f-1',
      title: 'Fresh Grade A Tomatoes',
      description: 'Ripe red tomatoes from Kiambu producer',
      price: 90,
      unit: 'kg',
      quantity: 800,
      listing_type: 'standard',
      status: 'active',
      county: 'Kiambu',
      latitude: -1.1667,
      longitude: 36.8333,
      tags: ['vegetable'],
      created_at: '2026-07-21T00:00:00Z',
    },
    {
      id: 'l-2',
      farmer_id: 'f-2',
      title: 'Dry Maize Grain Batch',
      description: 'Cleaned maize grain batch',
      price: 65,
      unit: 'kg',
      quantity: 1500,
      listing_type: 'project',
      status: 'active',
      county: 'Kiambu',
      latitude: -1.1500,
      longitude: 36.8400,
      tags: ['grain'],
      created_at: '2026-07-21T00:00:00Z',
    },
  ];

  const mockProfiles: Profile[] = [
    {
      id: 'f-1',
      full_name: 'John Kamau Producer',
      role: 'farmer',
      county: 'Kiambu',
      verified_status: true,
      phone_number: '254712345678',
      created_at: '2026-07-21T00:00:00Z',
    },
    {
      id: 'f-2',
      full_name: 'Mary Wanjiku Producer',
      role: 'farmer',
      county: 'Kiambu',
      verified_status: true,
      phone_number: '254787654321',
      created_at: '2026-07-21T00:00:00Z',
    },
  ];

  it('generates proactive commercial trade alerts for nearby produce listings', () => {
    const alerts = generateProactiveGeoAlerts({ lat: -1.286389, lng: 36.817223 }, mockListings, mockProfiles);
    expect(alerts.length).toBeGreaterThan(0);

    const coShipAlert = alerts.find((a) => a.type === 'co_ship');
    expect(coShipAlert).toBeDefined();
    expect(coShipAlert?.potentialSavingsKes).toBeGreaterThan(0);
    expect(coShipAlert?.affectedListings.length).toBe(2);

    const demandAlert = alerts.find((a) => a.type === 'demand_surge');
    expect(demandAlert).toBeDefined();
  });

  it('calculates accurate freight delivery quotes and co-shipping discounts', () => {
    const distanceKm = 45;
    const weightKg = 1000;
    const estimate = calculateFreightEstimate(distanceKm, weightKg);

    expect(estimate.distanceKm).toBe(45);
    expect(estimate.totalCostKes).toBeGreaterThan(0);
    expect(estimate.coShipSavingsKes).toBe(Math.round(estimate.totalCostKes * 0.28));
    expect(estimate.estimatedHours).toBeGreaterThan(0);
  });
});
