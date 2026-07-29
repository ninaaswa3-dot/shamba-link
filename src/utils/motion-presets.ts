import { Variants } from "motion/react";

/**
 * Standard spring physics configurations for consistent feel.
 */
export class Springs {
  public static readonly snappy = { type: "spring" as const, stiffness: 500, damping: 30 };
  public static readonly gentle = { type: "spring" as const, stiffness: 250, damping: 25 };
  public static readonly bouncy = { type: "spring" as const, stiffness: 400, damping: 15 };
  public static readonly slow = { type: "spring" as const, stiffness: 150, damping: 20 };
}

/**
 * Fade In Preset
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * Fade In Up Preset (Ideal for card entry & page sections)
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * Scale Up / Pop-in Preset (Ideal for Modals & Dialogs)
 */
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: Springs.snappy,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * Parent Stagger Container Variant
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

/**
 * Staggered Item Child Variant
 */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: Springs.gentle,
  },
};

/**
 * Interactive Button Hover & Tap Preset Props
 */
export const springButtonProps = {
  whileHover: { scale: 1.03, y: -2 },
  whileTap: { scale: 0.97, y: 0 },
  transition: Springs.snappy,
};
