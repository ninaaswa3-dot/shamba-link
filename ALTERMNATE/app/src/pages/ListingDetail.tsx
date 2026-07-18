import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  MapPin,
  Eye,
  CalendarDays,
  Package2,
  Phone,
  MessageCircle,
  ShieldCheck,
  BadgeCheck,
  Tags,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { PhotoGallery } from "@/components/PhotoGallery";
import { KindBadge } from "@/components/KindBadge";
import { InquiryDialog } from "@/components/InquiryDialog";
import { ListingCard } from "@/components/ListingCard";
import { formatPrice, formatCount, timeAgo, formatDate } from "@/lib/format";
import { trpc } from "@/providers/trpc";
import { kindLabel } from "@contracts/catalog";

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const listingId = Number(id);

  const { data: listing, isLoading, error } = trpc.listings.byId.useQuery(
    { id: listingId },
    { enabled: Number.isFinite(listingId) },
  );
  const { data: related } = trpc.listings.related.useQuery(
    { id: listingId },
    { enabled: Number.isFinite(listingId) },
  );

  const viewMutation = trpc.listings.view.useMutation();
  const counted = useRef<number | null>(null);
  useEffect(() => {
    if (Number.isFinite(listingId) && counted.current !== listingId) {
      counted.current = listingId;
      viewMutation.mutate({ id: listingId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingId]);

  if (isLoading) {
    return (
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Skeleton className="aspect-[4/3] rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">This listing has been picked clean</h1>
        <p className="mt-3 text-muted-foreground">
          It may have been sold or removed. Plenty more fresh produce awaits in the market.
        </p>
        <Button asChild className="mt-6 rounded-full font-semibold">
          <Link to="/market">Back to marketplace</Link>
        </Button>
      </div>
    );
  }

  const pt = listing.productType;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" className="mb-6 -ml-2 rounded-full">
        <Link to="/market">
          <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to marketplace
        </Link>
      </Button>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Photos */}
        <div>
          <PhotoGallery photos={listing.photos} title={listing.title} />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <KindBadge kind={pt.kind} />
            <Badge variant="outline" className="rounded-full text-xs font-medium">
              {pt.name}
            </Badge>
            {listing.featured && (
              <Badge className="rounded-full bg-accent text-accent-foreground">Featured</Badge>
            )}
            {listing.status === "sold" && (
              <Badge variant="destructive" className="rounded-full">Sold out</Badge>
            )}
            {listing.status === "paused" && (
              <Badge variant="secondary" className="rounded-full">Paused</Badge>
            )}
          </div>

          <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {listing.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary/70" /> {listing.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-primary/70" /> {formatCount(listing.views)} views
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-primary/70" /> Listed {timeAgo(listing.createdAt)}
            </span>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-display text-4xl font-bold text-primary">
                  {formatPrice(listing.price)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">per {listing.unit}</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-secondary px-3.5 py-2 text-sm">
                <Package2 className="h-4 w-4 text-primary" />
                <span>
                  <strong>{listing.quantity.toLocaleString()}</strong> {listing.unit}
                  {listing.quantity === 1 ? "" : "s"} available
                </span>
              </div>
            </div>
          </div>

          {/* Seller card */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                {listing.farmName.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 truncate font-semibold">
                  {listing.farmName}
                  <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  {listing.sellerName} · {listing.location}
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <InquiryDialog
                listingId={listing.id}
                listingTitle={listing.title}
                unit={listing.unit}
                trigger={
                  <Button className="h-11 rounded-xl font-semibold">
                    <MessageCircle className="mr-2 h-4 w-4" /> Message seller
                  </Button>
                }
              />
              <Button asChild variant="outline" className="h-11 rounded-xl font-semibold">
                <a href={`tel:${listing.sellerPhone.replace(/\s/g, "")}`}>
                  <Phone className="mr-2 h-4 w-4" /> {listing.sellerPhone}
                </a>
              </Button>
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" />
              Farmigo tip: arrange a farm visit or request a short video of the produce before
              paying. Deal directly with the farmer.
            </p>
          </div>
        </div>
      </div>

      {/* Description & details */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">About this produce</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/85">
            {listing.description}
          </p>
          {listing.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Tags className="h-4 w-4 text-muted-foreground" />
              {listing.tags.map((t) => (
                <Badge key={t} variant="secondary" className="rounded-full px-3 py-1 text-xs font-medium">
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>
        <div className="h-fit rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h3 className="font-display text-lg font-semibold">Listing details</h3>
          <dl className="mt-3 flex flex-col text-sm">
            {[
              ["Product type", pt.name],
              ["Category", kindLabel(pt.kind)],
              ["Tag", null],
              ["Availability", `${listing.quantity.toLocaleString()} ${listing.unit}${listing.quantity === 1 ? "" : "s"}`],
              ["Location", listing.location],
              ["Listed on", formatDate(listing.createdAt)],
              ["Listing ID", `#${listing.id}`],
            ].map(([k, v]) => (
              <div key={k as string} className="flex items-center justify-between gap-4 border-b border-border/60 py-2.5 last:border-0">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-medium">
                  {v ?? <KindBadge kind={pt.kind} size="sm" />}
                </dd>
              </div>
            ))}
          </dl>
          <Separator className="my-4" />
          <p className="text-xs text-muted-foreground">
            Price is per {listing.unit} unless agreed otherwise with the seller.
          </p>
        </div>
      </div>

      {/* Related */}
      {related && related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold">More {kindLabel(pt.kind).toLowerCase()}</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ListingCard key={r.id} listing={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
