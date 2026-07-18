/**
 * Kind Visual Metadata — icon, color palettes, and images for each produce kind.
 * Used by KindBadge, marketplace category tiles, and listing cards.
 */
import {
  Rabbit,
  Egg,
  Carrot,
  Apple,
  Wheat,
  Leaf,
  Package,
  type LucideIcon,
} from "lucide-react";
import type { Kind } from "./catalog";

export interface KindVisual {
  icon: LucideIcon;
  /** Soft badge classes (bg + text) for tags */
  badge: string;
  /** Solid chip for image overlays */
  overlay: string;
  /** Icon tile background on cards */
  tile: string;
  /** Category tile cover image path */
  image: string;
}

export const KIND_VISUALS: Record<Kind, KindVisual> = {
  animal: {
    icon: Rabbit,
    badge: "bg-amber-500/15 text-amber-300 border border-amber-500/25",
    overlay: "bg-amber-500/85 text-white",
    tile: "bg-amber-500/12 text-amber-400 border border-amber-500/20",
    image: "/premium_hero_banner.jpg",
  },
  animal_product: {
    icon: Egg,
    badge: "bg-yellow-500/15 text-yellow-300 border border-yellow-500/25",
    overlay: "bg-yellow-500/85 text-white",
    tile: "bg-yellow-500/12 text-yellow-400 border border-yellow-500/20",
    image: "/premium_hero_banner.jpg",
  },
  vegetable: {
    icon: Carrot,
    badge: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
    overlay: "bg-emerald-600/85 text-white",
    tile: "bg-emerald-500/12 text-emerald-400 border border-emerald-500/20",
    image: "/premium_hero_banner.jpg",
  },
  fruit: {
    icon: Apple,
    badge: "bg-rose-500/15 text-rose-300 border border-rose-500/25",
    overlay: "bg-rose-500/85 text-white",
    tile: "bg-rose-500/12 text-rose-400 border border-rose-500/20",
    image: "/premium_hero_banner.jpg",
  },
  grain: {
    icon: Wheat,
    badge: "bg-orange-500/15 text-orange-300 border border-orange-500/25",
    overlay: "bg-orange-500/85 text-white",
    tile: "bg-orange-500/12 text-orange-400 border border-orange-500/20",
    image: "/premium_hero_banner.jpg",
  },
  herb_spice: {
    icon: Leaf,
    badge: "bg-teal-500/15 text-teal-300 border border-teal-500/25",
    overlay: "bg-teal-600/85 text-white",
    tile: "bg-teal-500/12 text-teal-400 border border-teal-500/20",
    image: "/premium_hero_banner.jpg",
  },
  other: {
    icon: Package,
    badge: "bg-neutral-500/15 text-neutral-300 border border-neutral-500/25",
    overlay: "bg-neutral-600/85 text-white",
    tile: "bg-neutral-500/12 text-neutral-400 border border-neutral-500/20",
    image: "/premium_hero_banner.jpg",
  },
};
