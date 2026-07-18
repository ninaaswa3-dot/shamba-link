import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ListingGrid } from "@/components/ListingGrid";
import { KIND_VISUALS } from "@/lib/kindMeta";
import { trpc } from "@/providers/trpc";
import { KINDS, ATTRIBUTE_TAGS, type Kind } from "@contracts/catalog";
import { cn } from "@/lib/utils";

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "popular", label: "Most viewed" },
  { value: "price_asc", label: "Price: low → high" },
  { value: "price_desc", label: "Price: high → low" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

export default function Market() {
  const [params, setParams] = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);

  const q = params.get("q") ?? "";
  const kind = (params.get("kind") ?? "") as Kind | "";
  const typeIds = useMemo(
    () => (params.get("types") ?? "").split(",").filter(Boolean).map(Number),
    [params],
  );
  const tag = params.get("tag") ?? "";
  const minPrice = params.get("min") ?? "";
  const maxPrice = params.get("max") ?? "";
  const sort = (params.get("sort") ?? "newest") as SortValue;
  const limit = Number(params.get("limit") ?? "24");

  const patch = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(updates)) {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    }
    if (!("limit" in updates)) next.delete("limit"); // reset pagination on filter change
    setParams(next, { replace: true });
  };

  const { data: types } = trpc.catalog.productTypes.useQuery();
  const { data, isLoading, isFetching } = trpc.listings.list.useQuery({
    q: q || undefined,
    kind: kind || undefined,
    productTypeIds: typeIds.length ? typeIds : undefined,
    tag: tag || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    sort,
    limit,
  });

  const visibleTypes = useMemo(() => {
    if (!types) return [];
    return kind ? types.filter((t) => t.kind === kind) : types;
  }, [types, kind]);

  const toggleType = (id: number) => {
    const next = typeIds.includes(id) ? typeIds.filter((t) => t !== id) : [...typeIds, id];
    patch({ types: next.length ? next.join(",") : null });
  };

  const clearAll = () => setParams({}, { replace: true });
  const hasFilters = !!(q || kind || typeIds.length || tag || minPrice || maxPrice);

  const filtersPanel = (
    <div className="flex flex-col gap-6">
      {/* Search */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Search</p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            defaultValue={q}
            placeholder="Produce, farm, town…"
            className="rounded-xl pl-9"
            onKeyDown={(e) => {
              if (e.key === "Enter") patch({ q: (e.target as HTMLInputElement).value || null });
            }}
            onBlur={(e) => {
              if (e.target.value !== q) patch({ q: e.target.value || null });
            }}
          />
        </div>
      </div>

      {/* Kind */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Produce kind
        </p>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => patch({ kind: null, types: null })}
            className={cn(
              "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
              !kind ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
            )}
          >
            All produce
          </button>
          {KINDS.map((k) => {
            const Icon = KIND_VISUALS[k.value].icon;
            return (
              <button
                key={k.value}
                onClick={() => patch({ kind: k.value, types: null })}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  kind === k.value ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {k.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product types */}
      {visibleTypes.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Product type {kind && <span className="font-normal normal-case">(in {KINDS.find((k) => k.value === kind)?.label})</span>}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {visibleTypes.map((t) => (
              <button
                key={t.id}
                onClick={() => toggleType(t.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                  typeIds.includes(t.id)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:border-primary/40",
                )}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Attribute tags */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Quality tags
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ATTRIBUTE_TAGS.map((t) => (
            <button
              key={t}
              onClick={() => patch({ tag: tag === t ? null : t })}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                tag === t
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-card hover:border-accent/50",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Price (KSh)
        </p>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={0}
            placeholder="Min"
            defaultValue={minPrice}
            className="rounded-xl"
            onBlur={(e) => patch({ min: e.target.value || null })}
          />
          <span className="text-muted-foreground">—</span>
          <Input
            type="number"
            min={0}
            placeholder="Max"
            defaultValue={maxPrice}
            className="rounded-xl"
            onBlur={(e) => patch({ max: e.target.value || null })}
          />
        </div>
      </div>

      {hasFilters && (
        <Button variant="outline" onClick={clearAll} className="rounded-xl">
          <RotateCcw className="mr-2 h-4 w-4" /> Clear all filters
        </Button>
      )}
    </div>
  );

  const total = data?.total ?? 0;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">The Marketplace</h1>
          <p className="mt-1.5 text-muted-foreground">
            {isLoading ? "Loading fresh listings…" : (
              <>
                <strong className="text-foreground">{total}</strong>{" "}
                {total === 1 ? "listing" : "listings"}
                {kind && <> in <strong className="text-foreground">{KINDS.find((k) => k.value === kind)?.label}</strong></>}
                {q && <> matching “<strong className="text-foreground">{q}</strong>”</>}
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Sheet open={mobileFilters} onOpenChange={setMobileFilters}>
            <SheetTrigger asChild>
              <Button variant="outline" className="rounded-xl lg:hidden">
                <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                {hasFilters && <span className="ml-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">!</span>}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetTitle className="mb-4 font-display text-xl">Filters</SheetTitle>
              {filtersPanel}
            </SheetContent>
          </Sheet>
          <Select value={sort} onValueChange={(v) => patch({ sort: v })}>
            <SelectTrigger className="w-44 rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORTS.map((s) => (
                <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {q && <Chip label={`“${q}”`} onClear={() => patch({ q: null })} />}
          {kind && <Chip label={KINDS.find((k) => k.value === kind)?.label ?? kind} onClear={() => patch({ kind: null, types: null })} />}
          {typeIds.map((id) => {
            const t = types?.find((x) => x.id === id);
            return t ? <Chip key={id} label={t.name} onClear={() => toggleType(id)} /> : null;
          })}
          {tag && <Chip label={tag} onClear={() => patch({ tag: null })} />}
          {minPrice && <Chip label={`≥ KSh ${Number(minPrice).toLocaleString()}`} onClear={() => patch({ min: null })} />}
          {maxPrice && <Chip label={`≤ KSh ${Number(maxPrice).toLocaleString()}`} onClear={() => patch({ max: null })} />}
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
            {filtersPanel}
          </div>
        </aside>

        {/* Results */}
        <div className={cn(isFetching && !isLoading && "opacity-60 transition-opacity")}>
          <ListingGrid items={data?.items ?? []} isLoading={isLoading} />
          {total > limit && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 font-semibold"
                onClick={() => patch({ limit: String(limit + 24) })}
              >
                Load more listings ({total - limit} remaining)
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <Badge variant="secondary" className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium">
      {label}
      <button onClick={onClear} aria-label={`Remove ${label} filter`} className="rounded-full hover:text-destructive">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}
