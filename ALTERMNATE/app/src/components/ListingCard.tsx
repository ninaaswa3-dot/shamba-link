import { Link } from "react-router";
import { MapPin, Eye, Images, Star, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { KindBadge } from "@/components/KindBadge";
import { formatPrice, perUnit, formatCount, timeAgo } from "@/lib/format";
import type { ListingSummary } from "@/lib/types";

export function ListingCard({ listing }: { listing: ListingSummary }) {
  const cover = listing.photos[0];
  const tags = listing.tags.slice(0, 2);
  const extraTags = listing.tags.length - tags.length;

  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {cover ? (
          <img
            src={cover.url}
            alt={cover.alt || listing.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Images className="h-10 w-10" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <KindBadge kind={listing.productType.kind} variant="overlay" size="sm" />
        </div>
        <div className="absolute right-3 top-3 flex gap-2">
          {listing.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground shadow-sm">
              <Star className="h-3 w-3 fill-current" /> Featured
            </span>
          )}
          {listing.photos.length > 1 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Images className="h-3 w-3" /> {listing.photos.length}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 font-display text-[17px] font-semibold leading-snug text-foreground">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <BadgeCheck className="h-4 w-4 shrink-0 text-primary/70" />
          <span className="truncate">{listing.farmName}</span>
          <span className="text-border">•</span>
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{listing.location}</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <p className="whitespace-nowrap font-display text-xl font-bold text-primary">
            {formatPrice(listing.price)}
            <span className="ml-1 font-sans text-xs font-medium text-muted-foreground">
              {perUnit(listing.unit)}
            </span>
          </p>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Eye className="h-3.5 w-3.5" />
            {formatCount(listing.views)}
          </span>
        </div>

        {listing.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
            {tags.map((t) => (
              <Badge key={t} variant="secondary" className="rounded-full px-2 py-0 text-[11px] font-medium">
                {t}
              </Badge>
            ))}
            {extraTags > 0 && (
              <span className="text-[11px] font-medium text-muted-foreground">+{extraTags} more</span>
            )}
          </div>
        )}
        <p className="text-[11px] text-muted-foreground/80">Listed {timeAgo(listing.createdAt)}</p>
      </div>
    </Link>
  );
}
