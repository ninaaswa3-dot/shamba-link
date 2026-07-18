import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ListingPhoto } from "@db/schema";

interface PhotoGalleryProps {
  photos: ListingPhoto[];
  title: string;
}

/**
 * Premium photo experience: swipeable main stage, thumbnail rail, and a
 * fullscreen lightbox with keyboard navigation.
 */
export function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const count = photos.length;

  const go = useCallback(
    (dir: 1 | -1) => setActive((i) => (i + dir + count) % count),
    [count],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, go]);

  if (count === 0) return null;
  const current = photos[Math.min(active, count - 1)];

  return (
    <div className="flex flex-col gap-3">
      {/* Main stage */}
      <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-soft">
        <img
          src={current.url}
          alt={current.alt || title}
          className="h-full w-full cursor-zoom-in object-cover"
          onClick={() => setLightbox(true)}
        />
        {count > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {active + 1} / {count}
            </span>
          </>
        )}
        <button
          onClick={() => setLightbox(true)}
          aria-label="View fullscreen"
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
        >
          <Expand className="h-4 w-4" />
        </button>
      </div>

      {/* Thumbnail rail */}
      {count > 1 && (
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={cn(
                "relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                i === active
                  ? "border-primary ring-2 ring-primary/25"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <img src={p.url} alt={p.alt || `${title} photo ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
        >
          <button
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightbox(false)}
          >
            <X className="h-5 w-5" />
          </button>
          {count > 1 && (
            <>
              <button
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                onClick={(e) => { e.stopPropagation(); go(-1); }}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                aria-label="Next photo"
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                onClick={(e) => { e.stopPropagation(); go(1); }}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <img
            src={current.url}
            alt={current.alt || title}
            className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white">
            {active + 1} of {count} — {title}
          </span>
        </div>
      )}
    </div>
  );
}
