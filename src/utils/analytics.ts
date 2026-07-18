// Poultry Cobb 500 Growth Regression Curve Models & Rabbit Gestation Timers
// Mathematical models for forecasting feed conversion ratios and production yields

export interface GrowthPoint {
  day: number;
  expectedWeight: number; // in grams
  expectedFeedConsumed: number; // cumulative in kg per bird
  fcr: number; // Feed Conversion Ratio
}

// Generates the standard Cobb 500 growth curve values
// Standard Cobb 500 starts around 40g at day 0 and reaches ~2.8kg at day 42
export function generatePoultryGrowthCurve(fcrConstant: number = 1.6): GrowthPoint[] {
  const curve: GrowthPoint[] = [];

  for (let day = 0; day <= 42; day += 2) {
    // Polynomial regression modeling weight gain
    const expectedWeight = Math.round(
      40 + 
      12 * day + 
      1.65 * Math.pow(day, 2) - 
      0.015 * Math.pow(day, 3)
    );

    // Cumulative FCR regression curve: FCR starts at ~1.05 and rises to ~1.75
    const fcr = parseFloat((1.05 + 0.016 * day).toFixed(2));
    
    // Cumulative feed consumed in kg per bird
    const expectedFeedConsumed = parseFloat(
      ((expectedWeight / 1000) * fcr).toFixed(3)
    );

    curve.push({
      day,
      expectedWeight,
      expectedFeedConsumed,
      fcr
    });
  }

  return curve;
}

export interface GestationSchedule {
  breedingDate: number;
  nestBoxDate: number; // Breeding + 28 days
  palpationDate: number; // Breeding + 12 days
  kindlingDate: number; // Breeding + 31 days (Expected birth)
  weaningDate: number; // Kindling + 42 days
  marketingDate: number; // Kindling + 90 days (Target flemish giant marketing)
}

export function calculateGestationSchedule(breedingDateTimestamp: number): GestationSchedule {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  
  return {
    breedingDate: breedingDateTimestamp,
    palpationDate: breedingDateTimestamp + 12 * MS_PER_DAY,
    nestBoxDate: breedingDateTimestamp + 28 * MS_PER_DAY,
    kindlingDate: breedingDateTimestamp + 31 * MS_PER_DAY,
    weaningDate: breedingDateTimestamp + (31 + 42) * MS_PER_DAY,
    marketingDate: breedingDateTimestamp + (31 + 90) * MS_PER_DAY
  };
}
