import { useCallback, useRef, useState } from "react";
import {
  ImagePlus,
  Star,
  Trash2,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { MAX_PHOTOS } from "@contracts/catalog";

export interface UploadedPhoto {
  id: string;
  url: string; // data URL (compressed) or remote path
  name: string;
  size: number;
}

interface PhotoUploaderProps {
  value: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  maxPhotos?: number;
}

const MAX_DIM = 1280;
const JPEG_QUALITY = 0.82;

function formatKb(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** Resize + compress on-device before upload so listings stay light. */
async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_DIM / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
}

/**
 * Evolved photo studio: drag-and-drop multi-upload, on-device compression,
 * drag-to-reorder, cover selection and per-photo management.
 */
export function PhotoUploader({ value, onChange, maxPhotos = MAX_PHOTOS }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const dragIndex = useRef<number | null>(null);

  const addFiles = useCallback(
    async (files: FileList | File[]) => {
      const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (list.length === 0) {
        toast.error("Please choose image files (JPG, PNG, WebP…)");
        return;
      }
      const room = maxPhotos - value.length;
      if (room <= 0) {
        toast.error(`You can add up to ${maxPhotos} photos`);
        return;
      }
      const slice = list.slice(0, room);
      if (list.length > room) toast.message(`Only ${room} more photo(s) fit — kept the first ${room}.`);

      setBusy(true);
      try {
        const added: UploadedPhoto[] = [];
        for (const file of slice) {
          const url = await compressImage(file);
          added.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            url,
            name: file.name,
            size: Math.round((url.length * 3) / 4),
          });
        }
        onChange([...value, ...added]);
        toast.success(`${added.length} photo${added.length === 1 ? "" : "s"} added & optimized`);
      } catch {
        toast.error("One of those files could not be read as an image");
      } finally {
        setBusy(false);
      }
    },
    [value, onChange, maxPhotos],
  );

  const remove = (id: string) => onChange(value.filter((p) => p.id !== id));

  const makeCover = (index: number) => {
    if (index === 0) return;
    const next = [...value];
    const [item] = next.splice(index, 1);
    next.unshift(item);
    onChange(next);
    toast.success("Cover photo updated");
  };

  const move = (index: number, dir: 1 | -1) => {
    const target = index + dir;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const onDropTile = (index: number) => {
    if (dragIndex.current === null || dragIndex.current === index) return;
    const next = [...value];
    const [item] = next.splice(dragIndex.current, 1);
    next.splice(index, 0, item);
    dragIndex.current = null;
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Drop zone */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void addFiles(e.dataTransfer.files);
        }}
        disabled={busy}
        className={cn(
          "flex min-h-40 flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all",
          dragOver
            ? "border-primary bg-primary/5 scale-[1.01]"
            : "border-input bg-muted/40 hover:border-primary/50 hover:bg-muted/70",
        )}
      >
        {busy ? (
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <ImagePlus className="h-7 w-7 text-primary" />
          </span>
        )}
        <span className="text-sm font-semibold text-foreground">
          {busy ? "Optimizing your photos…" : "Drag & drop photos here, or click to browse"}
        </span>
        <span className="text-xs text-muted-foreground">
          Up to {maxPhotos} photos · auto-resized &amp; compressed on your device · JPG, PNG, WebP
        </span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </button>

      {/* Photo rail */}
      {value.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {value.map((photo, i) => (
              <div
                key={photo.id}
                draggable
                onDragStart={() => { dragIndex.current = i; }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => onDropTile(i)}
                className={cn(
                  "group relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-muted shadow-sm transition-all",
                  i === 0 ? "border-accent ring-2 ring-accent/25" : "border-transparent",
                )}
              >
                <img src={photo.url} alt={photo.name} className="h-full w-full object-cover" />

                {i === 0 && (
                  <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground shadow">
                    <Star className="h-3 w-3 fill-current" /> Cover
                  </span>
                )}

                <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {formatKb(photo.size)}
                </span>

                {/* Controls */}
                <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/55 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="cursor-grab rounded-md bg-black/40 p-1 text-white" title="Drag to reorder">
                    <GripVertical className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex gap-1">
                    {i !== 0 && (
                      <button
                        type="button"
                        title="Make cover"
                        onClick={() => makeCover(i)}
                        className="rounded-md bg-black/40 p-1 text-white hover:bg-accent hover:text-accent-foreground"
                      >
                        <Star className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Remove"
                      onClick={() => remove(photo.id)}
                      className="rounded-md bg-black/40 p-1 text-white hover:bg-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex justify-end gap-1 bg-gradient-to-t from-black/55 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    title="Move left"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="rounded-md bg-black/40 p-1 text-white hover:bg-black/70 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Move right"
                    onClick={() => move(i, 1)}
                    disabled={i === value.length - 1}
                    className="rounded-md bg-black/40 p-1 text-white hover:bg-black/70 disabled:opacity-40"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">{value.length} of {maxPhotos}</strong> photos added.
            The first photo is your <strong className="text-foreground">cover</strong> — hover any
            photo to star it as cover, reorder it, or remove it. Listings with 3+ photos get far more views.
          </p>
        </>
      )}
    </div>
  );
}
