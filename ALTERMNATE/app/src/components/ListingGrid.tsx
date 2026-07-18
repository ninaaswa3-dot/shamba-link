import { Sprout } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ListingCard } from "@/components/ListingCard";
import type { ListingSummary } from "@/lib/types";

interface ListingGridProps {
  items: ListingSummary[];
  isLoading?: boolean;
  skeletonCount?: number;
  emptyTitle?: string;
  emptyHint?: string;
}

export function ListingGrid({
  items,
  isLoading,
  skeletonCount = 8,
  emptyTitle = "Nothing sprouting here yet",
  emptyHint = "Try adjusting your filters or search — fresh listings land every day.",
}: ListingGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-border/80 bg-card">
            <Skeleton className="aspect-[4/3] w-full" />
            <div className="space-y-3 p-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-6 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
          <Sprout className="h-7 w-7 text-primary" />
        </span>
        <h3 className="mt-4 font-display text-lg font-semibold">{emptyTitle}</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{emptyHint}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
