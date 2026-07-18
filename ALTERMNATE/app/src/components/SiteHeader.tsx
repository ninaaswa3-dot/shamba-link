import { Link, NavLink, useLocation } from "react-router";
import { Sprout, Store, LayoutDashboard, PlusCircle, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/market", label: "Marketplace", icon: Store },
  { to: "/dashboard", label: "Seller Console", icon: LayoutDashboard },
];

export function SiteHeader() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm">
            <Sprout className="h-5 w-5 text-primary-foreground" strokeWidth={2.2} />
          </span>
          <span className="font-display text-[22px] font-semibold tracking-tight text-foreground">
            Farmigo
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive || location.pathname.startsWith(to)
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden rounded-full font-semibold shadow-sm sm:inline-flex">
            <Link to="/sell">
              <PlusCircle className="mr-1.5 h-4 w-4" />
              Sell Produce
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col gap-2">
                {NAV.map(({ to, label, icon: Icon }) => (
                  <SheetClose asChild key={to}>
                    <Link
                      to={to}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium hover:bg-secondary"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      {label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    to="/sell"
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground"
                  >
                    <PlusCircle className="h-5 w-5" />
                    Sell Produce
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
