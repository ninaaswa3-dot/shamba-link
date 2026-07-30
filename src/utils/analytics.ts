import { Listing, CountyCommodityAnalytics } from '../types';

export interface GrowthPoint {
  day: number;
  expectedWeight: number; // in grams
  expectedFeedConsumed: number; // cumulative in kg
  fcr: number;
}

export interface GestationSchedule {
  breedingDate: number;
  palpationDate: number;
  nestBoxDate: number;
  kindlingDate: number;
  weaningDate: number;
  marketingDate: number;
}

/**
 * Generates expected Cobb 500 poultry growth weight curve (42 days).
 */
export function generatePoultryGrowthCurve(fcrConstant: number = 1.6): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  const MS_IN_DAY = 24 * 60 * 60 * 1000;
  
  // Standard Cobb 500 growth progression benchmark weights
  const baseWeights: Record<number, number> = {
    0: 42,
    7: 185,
    14: 460,
    21: 910,
    28: 1520,
    35: 2240,
    42: 3020,
  };

  for (let day = 0; day <= 42; day++) {
    // Interpolate weight if day is not a standard checkpoint
    const prevCheck = Math.floor(day / 7) * 7;
    const nextCheck = Math.min(42, prevCheck + 7);
    const prevWeight = baseWeights[prevCheck] || 42;
    const nextWeight = baseWeights[nextCheck] || 3020;
    
    const ratio = (day - prevCheck) / (nextCheck === prevCheck ? 1 : nextCheck - prevCheck);
    const interpolatedWeight = Math.round(prevWeight + ratio * (nextWeight - prevWeight));

    // Calculate feed consumption based on FCR constant
    const feedConsumed = Number(((interpolatedWeight / 1000) * fcrConstant).toFixed(2));

    points.push({
      day,
      expectedWeight: interpolatedWeight,
      expectedFeedConsumed: feedConsumed,
      fcr: fcrConstant,
    });
  }

  return points;
}

/**
 * Calculates rabbit breeding gestation timeline schedule from breeding timestamp.
 */
export function calculateGestationSchedule(breedingTimestamp: number): GestationSchedule {
  const MS_IN_DAY = 24 * 60 * 60 * 1000;
  return {
    breedingDate: breedingTimestamp,
    palpationDate: breedingTimestamp + 12 * MS_IN_DAY,
    nestBoxDate: breedingTimestamp + 28 * MS_IN_DAY,
    kindlingDate: breedingTimestamp + 31 * MS_IN_DAY,
    weaningDate: breedingTimestamp + 61 * MS_IN_DAY,
    marketingDate: breedingTimestamp + 121 * MS_IN_DAY,
  };
}

/**
 * Calculates Simple Moving Average (SMA) over a numerical series.
 */
export function calculateSMA(data: number[], period: number): number[] {
  if (period <= 0 || data.length < period) return [];
  const sma: number[] = [];
  for (let i = 0; i <= data.length - period; i++) {
    const windowSlice = data.slice(i, i + period);
    const sum = windowSlice.reduce((acc, val) => acc + val, 0);
    sma.push(Number((sum / period).toFixed(2)));
  }
  return sma;
}

/**
 * Calculates Exponential Moving Average (EMA) over a numerical series.
 * Formula: EMA_t = (Price_t * alpha) + (EMA_prev * (1 - alpha))
 * Where alpha = 2 / (period + 1)
 */
export function calculateEMA(data: number[], period: number): number[] {
  if (period <= 0 || data.length < period) return [];
  const alpha = 2 / (period + 1);
  const ema: number[] = [];

  // Initialize first EMA with SMA of initial window
  const initialSMA = data.slice(0, period).reduce((acc, val) => acc + val, 0) / period;
  ema.push(Number(initialSMA.toFixed(2)));

  for (let i = period; i < data.length; i++) {
    const prevEMA = ema[ema.length - 1];
    const currentEMA = (data[i] * alpha) + (prevEMA * (1 - alpha));
    ema.push(Number(currentEMA.toFixed(2)));
  }

  return ema;
}

/**
 * Calculates sample Standard Deviation (Volatility metric).
 */
export function calculateVolatility(prices: number[]): number {
  if (prices.length < 2) return 0;
  const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
  const variance = prices.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (prices.length - 1);
  return Number(Math.sqrt(variance).toFixed(2));
}

/**
 * Aggregates active listings by County and Commodity Unit for local analytical calculations.
 */
export function aggregateCountyCommodities(listings: Listing[]): CountyCommodityAnalytics[] {
  const activeListings = listings.filter((l) => l.status === 'active' && l.county);
  const groups: Record<string, Listing[]> = {};

  for (const listing of activeListings) {
    const key = `${listing.county}_${listing.unit}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(listing);
  }

  const result: CountyCommodityAnalytics[] = [];

  for (const key of Object.keys(groups)) {
    const group = groups[key];
    const prices = group.map((l) => l.price);
    const totalVolume = group.reduce((acc, l) => acc + l.quantity, 0);
    const avgPrice = prices.reduce((acc, p) => acc + p, 0) / prices.length;
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const latestCreated = group
      .map((l) => l.created_at)
      .sort()
      .reverse()[0] || new Date().toISOString();

    result.push({
      county: group[0].county || 'Unknown',
      unit: group[0].unit,
      total_active_listings: group.length,
      total_volume_available: totalVolume,
      avg_unit_price: Number(avgPrice.toFixed(2)),
      min_unit_price: minPrice,
      max_unit_price: maxPrice,
      latest_listing_added: latestCreated,
    });
  }

  return result;
}
