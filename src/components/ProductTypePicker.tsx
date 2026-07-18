import { useMemo, useState } from "react";
import { Check, Search, Tag } from "lucide-react";
import KindBadge from "./KindBadge";
import { KIND_VISUALS } from "../lib/kindMeta";
import { cn } from "../lib/utils";
import { KINDS, kindTag, type ProductType } from "../lib/catalog";

interface ProductTypePickerProps {
  types: ProductType[];
  selectedId: number | null;
  onSelect: (type: ProductType) => void;
}

/**
 * The "what are you selling?" selector. Types are grouped by produce kind —
 * picking one automatically tags the listing (Animal, Vegetable, …).
 */
export default function ProductTypePicker({ types, selectedId, onSelect }: ProductTypePickerProps) {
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
    <div className="flex flex-col gap-4 text-white">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-450" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search what you're selling — rabbit, tomato, eggs, maize..."
          className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-12 pl-10 pr-4 text-[15px] text-white placeholder:text-neutral-500 outline-none focus:border-[var(--maize)]/50"
        />
      </div>

      {selected && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[var(--leaf)]/30 bg-[var(--leaf)]/5 px-4 py-3 text-sm">
          <Tag className="h-4 w-4 text-[var(--leaf)]" />
          <span>
            <strong>{selected.name}</strong> — your listing will be tagged as
          </span>
          <KindBadge kind={selected.kind} size="sm" />
        </div>
      )}

      <div className="flex max-h-[380px] flex-col gap-5 overflow-y-auto pr-1">
        {groups.length === 0 && (
          <p className="py-8 text-center text-sm text-neutral-450">
            No product type matches “{query}”. Try a broader name (e.g. “chicken”, “beans”).
          </p>
        )}
        {groups.map(({ kind, items }) => {
          const Visual = KIND_VISUALS[kind.value];
          return (
            <div key={kind.value} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-md", Visual.tile)}>
                  <Visual.icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold text-[#F7F1E4]">{kind.label}</span>
                <span className="text-xs text-neutral-450">→ tagged “{kindTag(kind.value)}”</span>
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
                        "relative flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all cursor-pointer",
                        isActive
                          ? "border-[var(--maize)] bg-[var(--maize)] text-[#2B2320] shadow-sm font-bold"
                          : "border-[#F7F1E4]/10 bg-[#1D1714]/40 hover:border-[var(--maize)]/40 hover:bg-[#2B2320]/50 text-neutral-300",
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
