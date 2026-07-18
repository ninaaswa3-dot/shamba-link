/**
 * Shared marketplace catalog contracts — used by both the API (validation,
 * seeding) and the frontend (selectors, filters, tag rendering).
 */

export const KINDS = [
  {
    value: "animal",
    label: "Live Animals",
    tag: "Animal",
    description: "Rabbits, poultry, goats, cattle, fish & more",
  },
  {
    value: "animal_product",
    label: "Animal Products",
    tag: "Animal Product",
    description: "Eggs, milk, honey, meat & more",
  },
  {
    value: "vegetable",
    label: "Vegetables",
    tag: "Vegetable",
    description: "Tomatoes, onions, leafy greens & more",
  },
  {
    value: "fruit",
    label: "Fruits",
    tag: "Fruit",
    description: "Bananas, mangoes, avocados & more",
  },
  {
    value: "grain",
    label: "Grains & Legumes",
    tag: "Grain",
    description: "Maize, rice, beans & more",
  },
  {
    value: "herb_spice",
    label: "Herbs & Spices",
    tag: "Herb & Spice",
    description: "Ginger, garlic, coriander & more",
  },
  {
    value: "other",
    label: "Farm Supplies & More",
    tag: "Farm Supply",
    description: "Seedlings, feed, manure & more",
  },
] as const;

export type Kind = (typeof KINDS)[number]["value"];

export const KIND_VALUES = KINDS.map((k) => k.value) as [Kind, ...Kind[]];

export function kindTag(kind: Kind): string {
  return KINDS.find((k) => k.value === kind)?.tag ?? kind;
}

export function kindLabel(kind: Kind): string {
  return KINDS.find((k) => k.value === kind)?.label ?? kind;
}

/** Units a listing can be priced against. */
export const UNITS = [
  "piece",
  "pair",
  "kg",
  "g",
  "litre",
  "dozen",
  "tray",
  "bag",
  "bunch",
  "crate",
] as const;

export type Unit = (typeof UNITS)[number];

/** Suggested attribute tags sellers can attach to a listing. */
export const ATTRIBUTE_TAGS = [
  "Organic",
  "Free-Range",
  "Vaccinated",
  "Grade A",
  "Fresh Harvest",
  "Pesticide-Free",
  "Non-GMO",
  "Hormone-Free",
  "Greenhouse Grown",
  "Irrigated",
  "Certified Seed",
  "Breeding Stock",
  "Export Quality",
  "Bulk Available",
  "Delivery Available",
  "Farm Gate Price",
] as const;

export const CURRENCY = "KSh";

export const LISTING_STATUSES = ["active", "paused", "sold"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const INQUIRY_STATUSES = ["new", "replied", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const MAX_PHOTOS = 8;
