/**
 * Kind Visual Metadata — icon, color palettes, micro-animations, and images for each produce kind.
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
  Tag,
  type LucideIcon,
} from "lucide-react";
import type { Kind } from "./catalog";

export interface CategoryTheme {
  label: string;
  icon: LucideIcon;
  iconColor: string;
  activeTileBg: string;
  unselectedBorder: string;
  hoverBg: string;
  animationType: 'bounce' | 'pulse' | 'sway' | 'jump' | 'glow' | 'flutter';
}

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
  /** Signature accent color for category icons */
  accentColor: string;
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  All: {
    label: 'All Produce',
    icon: Tag,
    iconColor: 'text-emerald-600',
    activeTileBg: 'bg-emerald-600 text-white border-emerald-700 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-emerald-300',
    hoverBg: 'hover:bg-emerald-50/50',
    animationType: 'pulse',
  },
  vegetable: {
    label: 'Vegetables',
    icon: Carrot,
    iconColor: 'text-orange-500',
    activeTileBg: 'bg-orange-50 text-orange-950 border-orange-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-orange-300',
    hoverBg: 'hover:bg-orange-50/50',
    animationType: 'bounce',
  },
  fruit: {
    label: 'Fruits',
    icon: Apple,
    iconColor: 'text-rose-500',
    activeTileBg: 'bg-rose-50 text-rose-950 border-rose-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-rose-300',
    hoverBg: 'hover:bg-rose-50/50',
    animationType: 'pulse',
  },
  grain: {
    label: 'Grains & Cereals',
    icon: Wheat,
    iconColor: 'text-amber-600',
    activeTileBg: 'bg-amber-50 text-amber-950 border-amber-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-amber-300',
    hoverBg: 'hover:bg-amber-50/50',
    animationType: 'sway',
  },
  animal: {
    label: 'Livestock & Poultry',
    icon: Rabbit,
    iconColor: 'text-amber-700',
    activeTileBg: 'bg-amber-100/80 text-amber-950 border-amber-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-amber-400',
    hoverBg: 'hover:bg-amber-50/50',
    animationType: 'jump',
  },
  animal_product: {
    label: 'Dairy & Eggs',
    icon: Egg,
    iconColor: 'text-cyan-600',
    activeTileBg: 'bg-cyan-50 text-cyan-950 border-cyan-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-cyan-300',
    hoverBg: 'hover:bg-cyan-50/50',
    animationType: 'glow',
  },
  herb_spice: {
    label: 'Herbs & Spices',
    icon: Leaf,
    iconColor: 'text-emerald-500',
    activeTileBg: 'bg-emerald-50 text-emerald-950 border-emerald-300 shadow-sm',
    unselectedBorder: 'border-slate-200/90 hover:border-emerald-300',
    hoverBg: 'hover:bg-emerald-50/50',
    animationType: 'flutter',
  },
};

export const KIND_VISUALS: Record<Kind, KindVisual> = {
  animal: {
    icon: Rabbit,
    badge: "bg-amber-500/15 text-amber-700 border border-amber-500/25",
    overlay: "bg-amber-600/90 text-white",
    tile: "bg-amber-500/12 text-amber-600 border border-amber-500/20",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#d97706",
  },
  animal_product: {
    icon: Egg,
    badge: "bg-yellow-500/15 text-yellow-800 border border-yellow-500/25",
    overlay: "bg-amber-500/90 text-white",
    tile: "bg-yellow-500/12 text-yellow-700 border border-yellow-500/20",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#0891b2",
  },
  vegetable: {
    icon: Carrot,
    badge: "bg-orange-500/15 text-orange-800 border border-orange-500/25",
    overlay: "bg-orange-600/90 text-white",
    tile: "bg-orange-500/12 text-orange-700 border border-orange-500/20",
    image: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#f97316",
  },
  fruit: {
    icon: Apple,
    badge: "bg-rose-500/15 text-rose-800 border border-rose-500/25",
    overlay: "bg-rose-600/90 text-white",
    tile: "bg-rose-500/12 text-rose-700 border border-rose-500/20",
    image: "https://images.unsplash.com/photo-1601039641847-7857b994d701?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#f43f5e",
  },
  grain: {
    icon: Wheat,
    badge: "bg-amber-600/15 text-amber-800 border border-amber-600/25",
    overlay: "bg-amber-600/90 text-white",
    tile: "bg-amber-600/12 text-amber-700 border border-amber-600/20",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#d97706",
  },
  herb_spice: {
    icon: Leaf,
    badge: "bg-emerald-500/15 text-emerald-800 border border-emerald-500/25",
    overlay: "bg-emerald-600/90 text-white",
    tile: "bg-emerald-500/12 text-emerald-700 border border-emerald-500/20",
    image: "https://images.unsplash.com/photo-1509358217951-acf77ec4ef80?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#10b981",
  },
  other: {
    icon: Package,
    badge: "bg-slate-500/15 text-slate-800 border border-slate-500/25",
    overlay: "bg-slate-700/90 text-white",
    tile: "bg-slate-500/12 text-slate-700 border border-slate-500/20",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=90",
    accentColor: "#64748b",
  },
};
