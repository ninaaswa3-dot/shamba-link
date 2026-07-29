# Motion Gestures & Micro-Interactions Guide

> **Module**: Gestures, Micro-interactions & Viewport Triggers  
> **Skill**: `motion-animation`  

---

## 1. Hover & Tap Gesture Props

`motion` provides built-in event listeners that automatically handle mouse, touch, and pointer events across desktop and mobile devices.

| Gesture Prop | Trigger Event | Common Use Case |
| :--- | :--- | :--- |
| `whileHover` | Mouse over / hover state | Card elevation, button highlight, icon scale |
| `whileTap` | Mouse down / touch press | Tactile button press feedback, card push |
| `whileFocus` | Keyboard / focus input | Input glow, outline pulse |
| `whileInView` | Element enters viewport scroll boundary | Scroll-triggered entrance animations |

```tsx
import { motion } from "motion/react";

export const InteractiveTile = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 20 }}
    className="p-6 bg-white border border-slate-200 rounded-2xl cursor-pointer"
  >
    <motion.div whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}>
      <Icon className="w-8 h-8 text-emerald-600 mb-3" />
    </motion.div>
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
  </motion.div>
);
```

---

## 2. In-View Scroll Triggers (`whileInView`)

Trigger animations automatically as users scroll elements into view.

```tsx
import { motion } from "motion/react";

export const ScrollFeatureSection = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
      once: true,    // Only animate the first time it scrolls into view
      amount: 0.3,   // Trigger when 30% of element is visible in viewport
      margin: "-50px" // Inset viewport detection boundary
    }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="py-16 px-8 bg-slate-50 rounded-3xl"
  >
    <h2 className="text-3xl font-bold text-slate-900">Empowering Farmers Nationwide</h2>
  </motion.section>
);
```

---

## 3. Drag & Swipe Gestures

`motion` includes full physics drag support, constraining bounds, rubber-banding elastic physics, and snap back.

```tsx
import { motion, PanInfo } from "motion/react";
import { useRef } from "react";

export const SwipeableCard = ({ onDismiss }: { onDismiss: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (_: any, info: PanInfo) => {
    // Dismiss card if dragged horizontally past 150px or thrown with high velocity
    if (Math.abs(info.offset.x) > 150 || Math.abs(info.velocity.x) > 500) {
      onDismiss();
    }
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden p-4">
      <motion.div
        drag="x" // "x" | "y" | true (both axes)
        dragConstraints={{ left: -200, right: 200 }}
        dragElastic={0.2} // Elasticity resistance when pulling past constraints
        dragSnapToOrigin={true} // Snaps back if not dismissed
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.05, cursor: "grabbing" }}
        className="p-6 bg-white shadow-lg rounded-2xl cursor-grab border border-slate-100"
      >
        <p className="font-semibold text-slate-700">Drag me left or right to dismiss!</p>
      </motion.div>
    </div>
  );
};
```

---

## 4. Focus & Accessibility Controls

Ensure focus states are accessible for keyboard navigation.

```tsx
<motion.input
  type="text"
  placeholder="Search produce..."
  whileFocus={{ scale: 1.01, borderColor: "#10b981", boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.2)" }}
  transition={{ duration: 0.2 }}
  className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none"
/>
```
