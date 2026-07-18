import { Link } from "react-router";
import {
  Store,
  Eye,
  MessageCircle,
  TrendingUp,
  PlusCircle,
  Trash2,
  Loader2,
  Inbox,
  Package2,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KindBadge } from "@/components/KindBadge";
import { formatPrice, formatCount, timeAgo } from "@/lib/format";
import { trpc } from "@/providers/trpc";
import type { ListingStatus, InquiryStatus } from "@contracts/catalog";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ListingStatus, string> = {
  active: "bg-green-100 text-green-800",
  paused: "bg-amber-100 text-amber-800",
  sold: "bg-slate-200 text-slate-700",
};

const INQUIRY_STYLES: Record<InquiryStatus, string> = {
  new: "bg-accent/15 text-accent-foreground ring-1 ring-accent/40",
  replied: "bg-blue-100 text-blue-800",
  closed: "bg-slate-200 text-slate-600",
};

export default function Dashboard() {
  const utils = trpc.useUtils();
  const { data: stats, isLoading: statsLoading } = trpc.stats.overview.useQuery();
  const { data: listings, isLoading: listingsLoading } = trpc.listings.list.useQuery({
    status: "all",
    sort: "newest",
    limit: 100,
  });
  const { data: inquiries, isLoading: inquiriesLoading } = trpc.inquiries.list.useQuery();

  const refresh = () => {
    void utils.listings.list.invalidate();
    void utils.stats.overview.invalidate();
    void utils.stats.kindCounts.invalidate();
    void utils.inquiries.list.invalidate();
  };

  const updateStatus = trpc.listings.updateStatus.useMutation({
    onSuccess: () => { toast.success("Listing updated"); refresh(); },
    onError: (e) => toast.error("Update failed", { description: e.message }),
  });
  const remove = trpc.listings.remove.useMutation({
    onSuccess: () => { toast.success("Listing removed"); refresh(); },
    onError: (e) => toast.error("Delete failed", { description: e.message }),
  });
  const updateInquiry = trpc.inquiries.updateStatus.useMutation({
    onSuccess: () => { toast.success("Inquiry updated"); refresh(); },
    onError: (e) => toast.error("Update failed", { description: e.message }),
  });

  const cards = [
    { icon: Store, label: "Live listings", value: stats?.activeListings ?? 0, tint: "bg-green-100 text-green-700" },
    { icon: Eye, label: "Total views", value: stats?.totalViews ?? 0, tint: "bg-blue-100 text-blue-700" },
    { icon: MessageCircle, label: "New inquiries", value: stats?.newInquiries ?? 0, tint: "bg-amber-100 text-amber-700" },
    { icon: TrendingUp, label: "All listings", value: stats?.totalListings ?? 0, tint: "bg-rose-100 text-rose-700" },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">Seller Console</h1>
          <p className="mt-1.5 text-muted-foreground">
            Your farm's command centre — listings, views and buyer inquiries.
          </p>
        </div>
        <Button asChild className="rounded-full font-semibold">
          <Link to="/sell">
            <PlusCircle className="mr-1.5 h-4 w-4" /> New listing
          </Link>
        </Button>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ icon: Icon, label, value, tint }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            {statsLoading ? (
              <>
                <Skeleton className="h-9 w-9 rounded-xl" />
                <Skeleton className="mt-3 h-7 w-16" />
                <Skeleton className="mt-1.5 h-3 w-20" />
              </>
            ) : (
              <>
                <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", tint)}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <p className="mt-3 font-display text-3xl font-bold">{formatCount(value)}</p>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <Tabs defaultValue="listings" className="mt-10">
        <TabsList className="rounded-xl">
          <TabsTrigger value="listings" className="rounded-lg">
            <Package2 className="mr-1.5 h-4 w-4" /> Listings ({listings?.total ?? 0})
          </TabsTrigger>
          <TabsTrigger value="inquiries" className="rounded-lg">
            <Inbox className="mr-1.5 h-4 w-4" /> Inquiries ({inquiries?.length ?? 0})
          </TabsTrigger>
        </TabsList>

        {/* ---------------- Listings ---------------- */}
        <TabsContent value="listings" className="mt-6">
          {listingsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full rounded-2xl" />
              ))}
            </div>
          ) : (listings?.items.length ?? 0) === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/60 py-16 text-center">
              <p className="font-display text-lg font-semibold">No listings yet</p>
              <p className="mt-1 text-sm text-muted-foreground">Put your first produce on the market.</p>
              <Button asChild className="mt-5 rounded-full font-semibold">
                <Link to="/sell">Create a listing</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              <div className="hidden grid-cols-[72px_1fr_120px_90px_130px_56px] items-center gap-4 border-b border-border bg-muted/50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground md:grid">
                <span>Photo</span><span>Listing</span><span>Price</span><span>Views</span><span>Status</span><span />
              </div>
              {listings!.items.map((l) => (
                <div
                  key={l.id}
                  className="grid grid-cols-1 gap-3 border-b border-border/70 px-5 py-4 last:border-0 md:grid-cols-[72px_1fr_120px_90px_130px_56px] md:items-center md:gap-4"
                >
                  <Link to={`/listing/${l.id}`} className="block h-16 w-full overflow-hidden rounded-xl md:w-[72px]">
                    <img
                      src={l.photos[0]?.url}
                      alt={l.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link to={`/listing/${l.id}`} className="line-clamp-1 font-semibold hover:text-primary">
                      {l.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <KindBadge kind={l.productType.kind} size="sm" />
                      <span className="text-xs text-muted-foreground">{l.productType.name} · {l.location}</span>
                    </div>
                  </div>
                  <p className="font-display font-bold text-primary">
                    {formatPrice(l.price)}
                    <span className="block text-[11px] font-normal text-muted-foreground">per {l.unit}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" /> {formatCount(l.views)}
                  </p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold capitalize transition-opacity hover:opacity-80",
                          STATUS_STYLES[l.status],
                        )}
                      >
                        {l.status}
                        <ChevronDown className="h-3 w-3" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => updateStatus.mutate({ id: l.id, status: "active" })}>
                        Mark active
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => updateStatus.mutate({ id: l.id, status: "paused" })}>
                        Pause listing
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => updateStatus.mutate({ id: l.id, status: "sold" })}>
                        Mark sold
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-lg text-muted-foreground hover:text-destructive">
                        {remove.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Remove “{l.title}”?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This permanently deletes the listing and its {l.photos.length} photo
                          {l.photos.length === 1 ? "" : "s"}. Buyers will no longer see it in the market.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep it</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => remove.mutate({ id: l.id })}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete listing
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* ---------------- Inquiries ---------------- */}
        <TabsContent value="inquiries" className="mt-6">
          {inquiriesLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full rounded-2xl" />
              ))}
            </div>
          ) : (inquiries?.length ?? 0) === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/60 py-16 text-center">
              <Inbox className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-3 font-display text-lg font-semibold">No inquiries yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                When buyers message you about a listing, it lands here.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {inquiries!.map((inq) => (
                <div key={inq.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm text-muted-foreground">
                        About{" "}
                        <Link to={`/listing/${inq.listing.id}`} className="font-semibold text-primary hover:underline">
                          {inq.listing.title}
                        </Link>
                      </p>
                      <p className="mt-1 font-semibold">
                        {inq.buyerName}
                        <span className="ml-2 text-sm font-normal text-muted-foreground">{inq.contact}</span>
                      </p>
                    </div>
                    <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold capitalize", INQUIRY_STYLES[inq.status])}>
                      {inq.status}
                    </span>
                  </div>
                  <p className="rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground/85">
                    “{inq.message}”
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Package2 className="h-3.5 w-3.5" />
                      Wants {inq.quantity.toLocaleString()} {inq.listing.unit}
                      {inq.quantity === 1 ? "" : "s"} · {timeAgo(inq.createdAt)}
                    </span>
                    <Select
                      value={inq.status}
                      onValueChange={(v) => updateInquiry.mutate({ id: inq.id, status: v as InquiryStatus })}
                    >
                      <SelectTrigger className="h-8 w-32 rounded-lg text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="replied">Replied</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
