export type RenovationLevel = "light" | "medium" | "full";
export type PropertyType = "apartment" | "house";
export type Region = "US" | "EU" | "UK" | "AU" | "CUSTOM";

export interface RenovationInput {
  propertySize: number;
  renovationLevel: RenovationLevel;
  propertyType: PropertyType;
  rooms: number;
  bathrooms: number;
  hasKitchen: boolean;
  region: Region;
  customRegionMultiplier?: number;
}

export interface RenovationEstimate {
  estimatedTotalCost: number;
  costPerSqm: number;
  minCost: number;
  maxCost: number;
  currency: string;
  notes: string[];
}

const BASE_COST_PER_SQM: Record<RenovationLevel, number> = {
  light: 300,
  medium: 600,
  full: 1000,
};

const BATHROOM_COST = 6000;
const KITCHEN_COST = 12000;

const PROPERTY_TYPE_MULTIPLIER: Record<PropertyType, number> = {
  apartment: 1.0,
  house: 1.1,
};

const REGION_MULTIPLIER: Record<Exclude<Region, "CUSTOM">, number> = {
  US: 1.0,
  EU: 0.9,
  UK: 1.1,
  AU: 1.15,
};

const MIN_COST_MULTIPLIER = 0.85;
const MAX_COST_MULTIPLIER = 1.25;

const STANDARD_NOTES = [
  "This is an estimate, not a quote",
  "Permits and architectural fees are not included",
  "Luxury materials are not included",
  "Actual costs may vary by contractor and location",
];

function getRegionMultiplier(region: Region, customMultiplier?: number): number {
  if (region === "CUSTOM") {
    return customMultiplier ?? 1.0;
  }
  return REGION_MULTIPLIER[region];
}

export function estimateRenovationCost(input: RenovationInput): RenovationEstimate {
  // Validation
  if (input.propertySize <= 0) throw new Error("Property size must be greater than zero");
  if (input.bathrooms < 0 || input.rooms < 0) throw new Error("Invalid room counts");
  
  // Calculate
  const baseCost = input.propertySize * BASE_COST_PER_SQM[input.renovationLevel];
  const regionMultiplier = getRegionMultiplier(input.region, input.customRegionMultiplier);
  
  const adjustedBaseCost = baseCost * PROPERTY_TYPE_MULTIPLIER[input.propertyType] * regionMultiplier;
  const addOnsCost = (input.bathrooms * BATHROOM_COST) + (input.hasKitchen ? KITCHEN_COST : 0);
  const estimatedTotalCost = adjustedBaseCost + addOnsCost;
  
  const costPerSqm = estimatedTotalCost / input.propertySize;
  const minCost = estimatedTotalCost * MIN_COST_MULTIPLIER;
  const maxCost = estimatedTotalCost * MAX_COST_MULTIPLIER;

  return {
    estimatedTotalCost: Math.round(estimatedTotalCost),
    costPerSqm: Math.round(costPerSqm),
    minCost: Math.round(minCost),
    maxCost: Math.round(maxCost),
    currency: "USD",
    notes: STANDARD_NOTES,
  };
}