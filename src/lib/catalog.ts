/**
 * ShambaLink Product Catalog — shared constants
 * Ported from ALTERMNATE's contracts/catalog.ts, adapted for ShambaLink's
 * Supabase + Zustand architecture. These constants are used by both the
 * marketplace UI and listing creation flows.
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

export const CURRENCY = "KES";

export const LISTING_STATUSES = ["active", "paused", "sold"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const INQUIRY_STATUSES = ["new", "replied", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const MAX_PHOTOS = 8;

/**
 * Product types — the "selector" a farmer picks when listing produce.
 * Each type maps to exactly one produce `kind`.
 */
export interface ProductType {
  id: number;
  name: string;
  slug: string;
  kind: Kind;
  defaultUnit: Unit;
}

/** All available product types, organized by kind. */
export const PRODUCT_TYPES: ProductType[] = [
  // Animals
  { id: 1, name: "Broiler Chicken (Cobb 500)", slug: "broiler-chicken-cobb-500", kind: "animal", defaultUnit: "piece" },
  { id: 2, name: "Kienyeji Chicken", slug: "kienyeji-chicken", kind: "animal", defaultUnit: "piece" },
  { id: 3, name: "Rabbit (Flemish Giant)", slug: "rabbit-flemish-giant", kind: "animal", defaultUnit: "piece" },
  { id: 4, name: "Rabbit (Californian White)", slug: "rabbit-californian-white", kind: "animal", defaultUnit: "piece" },
  { id: 5, name: "Dairy Goat", slug: "dairy-goat", kind: "animal", defaultUnit: "piece" },
  { id: 6, name: "Dairy Cow", slug: "dairy-cow", kind: "animal", defaultUnit: "piece" },
  { id: 7, name: "Tilapia Fish", slug: "tilapia-fish", kind: "animal", defaultUnit: "kg" },
  { id: 8, name: "Layer Hen", slug: "layer-hen", kind: "animal", defaultUnit: "piece" },
  // Animal Products
  { id: 9, name: "Eggs (Kienyeji)", slug: "eggs-kienyeji", kind: "animal_product", defaultUnit: "tray" },
  { id: 10, name: "Eggs (Grade)", slug: "eggs-grade", kind: "animal_product", defaultUnit: "tray" },
  { id: 11, name: "Fresh Milk", slug: "fresh-milk", kind: "animal_product", defaultUnit: "litre" },
  { id: 12, name: "Honey", slug: "honey", kind: "animal_product", defaultUnit: "kg" },
  { id: 13, name: "Dressed Chicken", slug: "dressed-chicken", kind: "animal_product", defaultUnit: "kg" },
  { id: 14, name: "Rabbit Meat", slug: "rabbit-meat", kind: "animal_product", defaultUnit: "kg" },
  // Vegetables
  { id: 15, name: "Tomatoes", slug: "tomatoes", kind: "vegetable", defaultUnit: "crate" },
  { id: 16, name: "Onions", slug: "onions", kind: "vegetable", defaultUnit: "bag" },
  { id: 17, name: "Cabbage", slug: "cabbage", kind: "vegetable", defaultUnit: "piece" },
  { id: 18, name: "Kale (Sukuma Wiki)", slug: "kale-sukuma-wiki", kind: "vegetable", defaultUnit: "bunch" },
  { id: 19, name: "Spinach", slug: "spinach", kind: "vegetable", defaultUnit: "bunch" },
  { id: 20, name: "French Beans", slug: "french-beans", kind: "vegetable", defaultUnit: "kg" },
  { id: 21, name: "Capsicum", slug: "capsicum", kind: "vegetable", defaultUnit: "kg" },
  // Fruits
  { id: 22, name: "Bananas", slug: "bananas", kind: "fruit", defaultUnit: "bunch" },
  { id: 23, name: "Mangoes", slug: "mangoes", kind: "fruit", defaultUnit: "piece" },
  { id: 24, name: "Avocados", slug: "avocados", kind: "fruit", defaultUnit: "piece" },
  { id: 25, name: "Passion Fruit", slug: "passion-fruit", kind: "fruit", defaultUnit: "kg" },
  { id: 26, name: "Watermelon", slug: "watermelon", kind: "fruit", defaultUnit: "piece" },
  // Grains & Legumes
  { id: 27, name: "Maize (Dry)", slug: "maize-dry", kind: "grain", defaultUnit: "bag" },
  { id: 28, name: "Beans (Rosecoco)", slug: "beans-rosecoco", kind: "grain", defaultUnit: "kg" },
  { id: 29, name: "Rice (Mwea Pishori)", slug: "rice-mwea-pishori", kind: "grain", defaultUnit: "kg" },
  { id: 30, name: "Green Grams (Ndengu)", slug: "green-grams-ndengu", kind: "grain", defaultUnit: "kg" },
  { id: 31, name: "Sorghum", slug: "sorghum", kind: "grain", defaultUnit: "kg" },
  // Herbs & Spices
  { id: 32, name: "Ginger", slug: "ginger", kind: "herb_spice", defaultUnit: "kg" },
  { id: 33, name: "Garlic", slug: "garlic", kind: "herb_spice", defaultUnit: "kg" },
  { id: 34, name: "Coriander (Dhania)", slug: "coriander-dhania", kind: "herb_spice", defaultUnit: "bunch" },
  { id: 35, name: "Turmeric", slug: "turmeric", kind: "herb_spice", defaultUnit: "kg" },
  // Farm Supplies
  { id: 36, name: "Animal Feed", slug: "animal-feed", kind: "other", defaultUnit: "bag" },
  { id: 37, name: "Seedlings", slug: "seedlings", kind: "other", defaultUnit: "piece" },
  { id: 38, name: "Organic Manure", slug: "organic-manure", kind: "other", defaultUnit: "bag" },
  { id: 39, name: "Hay / Napier Grass", slug: "hay-napier-grass", kind: "other", defaultUnit: "bag" },
  { id: 40, name: "Bee Hives", slug: "bee-hives", kind: "other", defaultUnit: "piece" },
];

/** Get product types filtered by kind. */
export function getProductTypesByKind(kind: Kind): ProductType[] {
  return PRODUCT_TYPES.filter((t) => t.kind === kind);
}

/** Get a single product type by ID. */
export function getProductTypeById(id: number): ProductType | undefined {
  return PRODUCT_TYPES.find((t) => t.id === id);
}
