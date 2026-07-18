import { Link } from "react-router";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
        <Sprout className="h-8 w-8 text-primary" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-semibold">This field is fallow</h1>
      <p className="mt-3 text-muted-foreground">
        The page you're looking for doesn't exist — but the market is full of fresh picks.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild className="rounded-full font-semibold">
          <Link to="/market">Browse the market</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full font-semibold">
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
