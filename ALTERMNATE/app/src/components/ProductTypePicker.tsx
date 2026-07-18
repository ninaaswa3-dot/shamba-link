import { useMemo, useState } from "react";
import { Check, Search, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { KindBadge } from "@/components/KindBadge";
import { KIND_VISUALS } from "@/lib/kindMeta";
import { cn } from "@/lib/utils";
import { KINDS, kindTag } from "@contracts/catalog";
import type { ProductTypeDto } from "@/lib/types";

interface ProductTypePickerProps {
  types: ProductTypeDto[];
  selectedId: number | null;
  onSelect: (type: ProductTypeDto) => void;
}

/**
 * The "what are you selling?" selector. Types are grouped by produce kind —
 * picking one automatically tags the listing (Animal, Vegetable, …).
 */
export function ProductTypePicker({ types, selectedId, onSelect }: ProductTypePickerProps) {
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q ? types.filter((t) => t.name.toLowerCase().includes(q)) : types;
    return KINDS.map((k) => ({
      kind: k,
      items: filtered.filter((t) => t.kind === k.value),
    })).filter((g) => g.items.length > 0);
  }, [types, query]);

  const selected = types.find((t) => t.id === selectedId) ?? null;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search what you're selling — rabbit, tomato, eggs, maize…"
          className="h-12 rounded-xl pl-10 text-[15px]"
        />
      </div>

      {selected && (
        <div className="flex items-center gap-2.5 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm">
          <Tag className="h-4 w-4 text-primary" />
          <span>
            <strong>{selected.name}</strong> — your listing will be tagged as
          </span>
          <KindBadge kind={selected.kind} size="sm" />
        </div>
      )}

      <div className="flex max-h-[420px] flex-col gap-5 overflow-y-auto pr-1">
        {groups.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No product type matches “{query}”. Try a broader name (e.g. “chicken”, “beans”).
          </p>
        )}
        {groups.map(({ kind, items }) => {
          const Visual = KIND_VISUALS[kind.value];
          return (
            <div key={kind.value}>
              <div className="mb-2 flex items-center gap-2">
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-md", Visual.tile)}>
                  <Visual.icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold">{kind.label}</span>
                <span className="text-xs text-muted-foreground">→ tagged “{kindTag(kind.value)}”</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {items.map((t) => {
                  const isActive = t.id === selectedId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelect(t)}
                      className={cn(
                        "relative flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all",
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-card hover:border-primary/40 hover:bg-secondary/50",
                      )}
                    >
                      <span className="truncate">{t.name}</span>
                      {isActive && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
