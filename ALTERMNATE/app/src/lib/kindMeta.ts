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
import type { Kind } from "@contracts/catalog";

export interface KindVisual {
  icon: LucideIcon;
  /** Soft badge classes (bg + text) for tags */
  badge: string;
  /** Solid chip for image overlays */
  overlay: string;
  /** Icon tile background on cards */
  tile: string;
  /** Category tile cover photo (from /img) */
  image: string;
}

export const KIND_VISUALS: Record<Kind, KindVisual> = {
  animal: {
    icon: Rabbit,
    badge: "bg-amber-100 text-amber-900 ring-amber-300/60",
    overlay: "bg-amber-500/90 text-white",
    tile: "bg-amber-100 text-amber-700",
    image: "/img/goat-1.jpg",
  },
  animal_product: {
    icon: Egg,
    badge: "bg-yellow-100 text-yellow-900 ring-yellow-300/60",
    overlay: "bg-yellow-500/90 text-white",
    tile: "bg-yellow-100 text-yellow-700",
    image: "/img/eggs-1.jpg",
  },
  vegetable: {
    icon: Carrot,
    badge: "bg-green-100 text-green-900 ring-green-300/60",
    overlay: "bg-green-600/90 text-white",
    tile: "bg-green-100 text-green-700",
    image: "/img/tomato-1.jpg",
  },
  fruit: {
    icon: Apple,
    badge: "bg-rose-100 text-rose-900 ring-rose-300/60",
    overlay: "bg-rose-500/90 text-white",
    tile: "bg-rose-100 text-rose-700",
    image: "/img/banana-1.jpg",
  },
  grain: {
    icon: Wheat,
    badge: "bg-orange-100 text-orange-900 ring-orange-300/60",
    overlay: "bg-orange-500/90 text-white",
    tile: "bg-orange-100 text-orange-700",
    image: "/img/maize-1.jpg",
  },
  herb_spice: {
    icon: Leaf,
    badge: "bg-emerald-100 text-emerald-900 ring-emerald-300/60",
    overlay: "bg-emerald-600/90 text-white",
    tile: "bg-emerald-100 text-emerald-700",
    image: "/img/ginger-1.jpg",
  },
  other: {
    icon: Package,
    badge: "bg-slate-200 text-slate-800 ring-slate-400/40",
    overlay: "bg-slate-600/90 text-white",
    tile: "bg-slate-200 text-slate-700",
    image: "/img/feed-1.jpg",
  },
};
