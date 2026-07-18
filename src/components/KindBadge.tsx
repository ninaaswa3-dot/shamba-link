import { cn } from "../lib/utils";
import { KIND_VISUALS } from "../lib/kindMeta";
import { kindTag, type Kind } from "../lib/catalog";

interface KindBadgeProps {
  kind: Kind;
  /** overlay = solid chip for photo overlays; soft = light tag for cards/forms */
  variant?: "soft" | "overlay";
  size?: "sm" | "md";
  className?: string;
}

/** The produce-kind tag every listing carries: Animal, Animal Product, Vegetable… */
export default function KindBadge({ kind, variant = "soft", size = "md", className }: KindBadgeProps) {
  const visual = KIND_VISUALS[kind];
  if (!visual) return null;
  const Icon = visual.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide ring-1 ring-inset",
        variant === "soft" ? visual.badge : cn(visual.overlay, "ring-white/20 shadow-sm backdrop-blur-sm"),
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        className,
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={2.4} />
      {kindTag(kind)}
    </span>
  );
}
