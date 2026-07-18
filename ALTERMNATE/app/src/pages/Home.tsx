import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Search,
  ArrowRight,
  Camera,
  Tags,
  Handshake,
  Store,
  Eye,
  Package2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { KindBadge } from "@/components/KindBadge";
import { ListingGrid } from "@/components/ListingGrid";
import { KIND_VISUALS } from "@/lib/kindMeta";
import { formatCount } from "@/lib/format";
import { trpc } from "@/providers/trpc";
import { KINDS } from "@contracts/catalog";
import { cn } from "@/lib/utils";

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const { data: featured, isLoading } = trpc.listings.list.useQuery({
    featured: true,
    limit: 8,
    sort: "popular",
  });
  const { data: stats } = trpc.stats.overview.useQuery();
  const { data: kindCounts } = trpc.stats.kindCounts.useQuery();

  const countFor = (kind: string) => kindCounts?.find((k) => k.kind === kind)?.total ?? 0;

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(q.trim() ? `/market?q=${encodeURIComponent(q.trim())}` : "/market");
  };

  return (
    <div className="flex flex-col">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/img/field-sunrise.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(150_30%_10%/0.72)] via-[hsl(150_30%_10%/0.55)] to-background" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-24 pt-20 text-center sm:px-6 md:pt-28 lg:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-[hsl(44_60%_92%)] ring-1 ring-white/25 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-[hsl(37_90%_60%)]" />
            The premium agriculture marketplace
          </span>

          <h1 className="animate-fade-up mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.08] text-white [animation-delay:120ms] sm:text-5xl md:text-6xl">
            From the farm, straight to the buyer.
          </h1>

          <p className="animate-fade-up mt-5 max-w-2xl text-balance text-base leading-relaxed text-[hsl(44_30%_88%)] [animation-delay:240ms] sm:text-lg">
            Livestock, fresh vegetables, fruits, grains, dairy, honey — if it grows on a
            farm, it belongs here. Tag it, photograph it, sell it.
          </p>

          {/* Search */}
          <form
            onSubmit={search}
            className="animate-fade-up mt-8 flex w-full max-w-xl items-center gap-2 rounded-2xl bg-white/95 p-2 shadow-lift ring-1 ring-black/5 backdrop-blur [animation-delay:360ms]"
          >
            <Search className="ml-2.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search rabbits, tomatoes, eggs, maize…"
              className="h-11 w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" className="h-11 shrink-0 rounded-xl px-5 font-semibold">
              Search
            </Button>
          </form>

          {/* Kind pills */}
          <div className="animate-fade-up mt-6 flex flex-wrap items-center justify-center gap-2 [animation-delay:480ms]">
            {KINDS.map((k) => (
              <Link
                key={k.value}
                to={`/market?kind=${k.value}`}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {k.label}
              </Link>
            ))}
          </div>

          {/* Live stats */}
          {stats && (
            <div className="animate-fade-up mt-12 grid w-full max-w-2xl grid-cols-3 gap-3 [animation-delay:600ms]">
              {[
                { icon: Store, label: "Live listings", value: stats.activeListings },
                { icon: Package2, label: "Product types", value: stats.productTypes },
                { icon: Eye, label: "Listing views", value: stats.totalViews },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-[hsl(150_28%_13%/0.82)] px-4 py-4 ring-1 ring-white/15 shadow-lift backdrop-blur-md"
                >
                  <Icon className="mx-auto h-5 w-5 text-[hsl(37_90%_62%)]" />
                  <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {formatCount(value)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[hsl(44_25%_80%)]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= CATEGORY TILES ================= */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold">Shop by produce kind</h2>
            <p className="mt-1.5 text-muted-foreground">
              Every listing carries its tag — Animals, Animal Products, Vegetables and beyond.
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden shrink-0 sm:inline-flex">
            <Link to="/market">
              View all <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {KINDS.map((k) => {
            const visual = KIND_VISUALS[k.value];
            const Icon = visual.icon;
            return (
              <Link
                key={k.value}
                to={`/market?kind=${k.value}`}
                className="group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <img
                  src={visual.image}
                  alt={k.label}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="relative flex items-end justify-between p-4">
                  <div>
                    <span className={cn("mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-white/30 backdrop-blur-sm", visual.overlay)}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-tight text-white">
                      {k.label}
                    </h3>
                    <p className="text-xs text-white/80">{countFor(k.value)} live listings</p>
                  </div>
                  <ArrowRight className="h-4 w-4 -translate-x-1 text-white opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </Link>
            );
          })}
          {/* "Everything else" tile */}
          <Link
            to="/market"
            className="group relative hidden h-44 flex-col justify-end overflow-hidden rounded-2xl border-2 border-dashed border-primary/30 bg-secondary/60 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift lg:flex"
          >
            <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Store className="h-5 w-5 text-primary" />
              </span>
              <h3 className="font-display text-lg font-semibold">Everything fresh</h3>
              <p className="text-xs text-muted-foreground">Browse the whole marketplace</p>
            </div>
          </Link>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold">Featured this week</h2>
            <p className="mt-1.5 text-muted-foreground">
              Hand-picked listings from farms across the country.
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden shrink-0 sm:inline-flex">
            <Link to="/market">
              Browse all <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-7">
          <ListingGrid items={featured?.items ?? []} isLoading={isLoading} skeletonCount={8} />
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[hsl(150_22%_13%)] px-6 py-14 text-center sm:px-12">
          <h2 className="font-display text-3xl font-semibold text-[hsl(44_45%_94%)]">
            Selling your harvest takes minutes
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[hsl(44_20%_75%)]">
            Built for real farms — poultry, dairy, horticulture, grains, apiary and everything in between.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Tags,
                title: "1. Pick your product type",
                text: "Choose from 40+ product types — rabbits to rice. We tag it automatically: Animal, Animal Product, Vegetable, Fruit, Grain and more.",
              },
              {
                icon: Camera,
                title: "2. Add rich photos",
                text: "Drop in up to 8 photos. They're optimized on your device, arranged your way, with a cover shot that sells.",
              },
              {
                icon: Handshake,
                title: "3. Hear from buyers",
                text: "Buyers message you directly with quantity and offer. Track views, inquiries and sales in your Seller Console.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(146_40%_26%)] ring-1 ring-white/10">
                  <Icon className="h-6 w-6 text-[hsl(37_90%_62%)]" />
                </span>
                <h3 className="font-display text-lg font-semibold text-[hsl(44_45%_94%)]">{title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-[hsl(44_20%_72%)]">{text}</p>
              </div>
            ))}
          </div>
          <Button asChild size="lg" className="mt-10 rounded-full bg-accent px-8 font-bold text-accent-foreground hover:bg-accent/90">
            <Link to="/sell">
              List your produce — it's free <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card shadow-soft md:grid-cols-2">
          <div className="p-8 sm:p-12">
            <KindBadge kind="vegetable" className="mb-4" />
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Have produce to sell? You're exactly who we built this for.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Whether it's two rabbits or two tonnes of tomatoes, Farmigo gives your farm a
              premium storefront — rich photo galleries, smart tags, and buyers who come ready.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full font-semibold">
                <Link to="/sell">Start selling</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full font-semibold">
                <Link to="/market">Explore the market</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-full min-h-72 bg-gradient-to-br from-[hsl(146_40%_88%)] to-[hsl(37_70%_88%)]">
            <img
              src="/img/hero-farmer.jpg"
              alt="A farmer holding a crate of fresh vegetables"
              className="absolute inset-0 h-full w-full object-contain object-bottom p-6"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
