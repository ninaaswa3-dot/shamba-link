import { Link } from "react-router";
import { Sprout, ShieldCheck, Truck, Handshake } from "lucide-react";
import { KINDS, type Kind } from "@contracts/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[hsl(150_22%_12%)] text-[hsl(42_30%_92%)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[hsl(146_45%_30%)]">
              <Sprout className="h-5 w-5 text-[hsl(44_45%_96%)]" strokeWidth={2.2} />
            </span>
            <span className="font-display text-2xl font-semibold">Farmigo</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[hsl(42_20%_75%)]">
            The premium agriculture marketplace. Farmers list livestock, fresh produce,
            grains and farm supplies with rich photos and clear tags — buyers find exactly
            what they need, straight from the source.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-[hsl(42_20%_75%)]">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[hsl(37_82%_55%)]" /> Verified farm listings
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[hsl(37_82%_55%)]" /> Farm-gate &amp; delivery
            </span>
            <span className="flex items-center gap-2">
              <Handshake className="h-4 w-4 text-[hsl(37_82%_55%)]" /> Direct farmer contact
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[hsl(42_20%_70%)]">
            Browse produce
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {KINDS.slice(0, 5).map((k) => (
              <li key={k.value}>
                <Link
                  to={`/market?kind=${k.value as Kind}`}
                  className="text-[hsl(42_24%_85%)] transition-colors hover:text-white"
                >
                  {k.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[hsl(42_20%_70%)]">
            Marketplace
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/market" className="text-[hsl(42_24%_85%)] hover:text-white">All listings</Link></li>
            <li><Link to="/sell" className="text-[hsl(42_24%_85%)] hover:text-white">Sell your produce</Link></li>
            <li><Link to="/dashboard" className="text-[hsl(42_24%_85%)] hover:text-white">Seller console</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-xs text-[hsl(42_16%_65%)] sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} Farmigo. Grown with care.</span>
          <span>Every agri-product welcome — tag it and list it.</span>
        </div>
      </div>
    </footer>
  );
}
