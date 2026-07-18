import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Tags,
  FileText,
  Camera,
  Eye,
  Loader2,
  PartyPopper,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductTypePicker } from "@/components/ProductTypePicker";
import { PhotoUploader, type UploadedPhoto } from "@/components/PhotoUploader";
import { KindBadge } from "@/components/KindBadge";
import { formatPrice } from "@/lib/format";
import { trpc } from "@/providers/trpc";
import { ATTRIBUTE_TAGS, UNITS, type Unit } from "@contracts/catalog";
import type { ProductTypeDto } from "@/lib/types";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "Product type", icon: Tags },
  { id: 2, label: "Details", icon: FileText },
  { id: 3, label: "Photos", icon: Camera },
  { id: 4, label: "Review", icon: Eye },
];

export default function Sell() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<ProductTypeDto | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState<Unit>("piece");
  const [quantity, setQuantity] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [createdId, setCreatedId] = useState<number | null>(null);

  const { data: types, isLoading: typesLoading } = trpc.catalog.productTypes.useQuery();
  const utils = trpc.useUtils();
  const create = trpc.listings.create.useMutation({
    onSuccess: (listing) => {
      setCreatedId(listing.id);
      void utils.listings.list.invalidate();
      void utils.stats.overview.invalidate();
      void utils.stats.kindCounts.invalidate();
      toast.success("Your listing is live!");
    },
    onError: (err) => toast.error("Could not publish listing", { description: err.message }),
  });

  const pickType = (t: ProductTypeDto) => {
    setType(t);
    setUnit(t.defaultUnit as Unit);
  };

  const toggleTag = (t: string) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const step1Valid = type !== null;
  const step2Valid = useMemo(
    () =>
      title.trim().length >= 4 &&
      description.trim().length >= 20 &&
      Number(price) > 0 &&
      Number(quantity) >= 1 &&
      location.trim().length >= 2 &&
      sellerName.trim().length >= 2 &&
      farmName.trim().length >= 2 &&
      sellerPhone.trim().length >= 7,
    [title, description, price, quantity, location, sellerName, farmName, sellerPhone],
  );
  const step3Valid = photos.length >= 1;

  const canContinue = step === 1 ? step1Valid : step === 2 ? step2Valid : step === 3 ? step3Valid : true;

  const publish = () => {
    if (!type) return;
    create.mutate({
      title: title.trim(),
      description: description.trim(),
      productTypeId: type.id,
      price: Number(price),
      unit,
      quantity: Math.floor(Number(quantity)),
      tags,
      location: location.trim(),
      sellerName: sellerName.trim(),
      farmName: farmName.trim(),
      sellerPhone: sellerPhone.trim(),
      photos: photos.map((p) => ({ url: p.url, alt: title.trim() })),
    });
  };

  /* ---------------- Success screen ---------------- */
  if (createdId) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <PartyPopper className="h-10 w-10 text-primary" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold">Your produce is on the market!</h1>
        <p className="mt-3 text-muted-foreground">
          “{title}” is now live{/* */} and tagged <KindBadge kind={type!.kind} size="sm" className="mx-1 align-middle" />.
          Buyers can already see it — watch the views roll in from your Seller Console.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full font-semibold">
            <Link to={`/listing/${createdId}`}>View your listing</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full font-semibold">
            <Link to="/dashboard">
              <Store className="mr-2 h-4 w-4" /> Open Seller Console
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => {
              setCreatedId(null);
              setStep(1);
              setType(null);
              setTitle(""); setDescription(""); setPrice(""); setQuantity("");
              setTags([]); setLocation(""); setPhotos([]);
            }}
          >
            List another product
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Sell your produce</h1>
        <p className="mt-2 text-muted-foreground">
          Any agri-product goes — pick its type and we'll tag it for the right buyers.
        </p>
      </div>

      {/* Stepper */}
      <ol className="mt-8 flex items-center justify-center gap-1 sm:gap-2">
        {STEPS.map(({ id, label, icon: Icon }) => {
          const done = step > id;
          const active = step === id;
          return (
            <li key={id} className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => id < step && setStep(id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  active && "bg-primary text-primary-foreground",
                  done && "bg-secondary text-foreground hover:bg-secondary/70",
                  !active && !done && "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
                    active && "bg-white/20",
                    done && "bg-primary text-primary-foreground",
                    !active && !done && "bg-muted",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : id}
                </span>
                <Icon className="hidden h-4 w-4 sm:block" />
                <span className="hidden md:inline">{label}</span>
              </button>
              {id < STEPS.length && <span className="h-px w-4 bg-border sm:w-8" />}
            </li>
          );
        })}
      </ol>

      <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
        {/* ---------------- STEP 1: TYPE ---------------- */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl font-semibold">What are you selling?</h2>
            <p className="mb-5 mt-1 text-sm text-muted-foreground">
              Choose the product type — vegetables get a <strong>Vegetable</strong> tag, live
              animals an <strong>Animal</strong> tag, eggs &amp; milk an <strong>Animal Product</strong> tag, and so on.
            </p>
            {typesLoading ? (
              <div className="flex h-48 items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : (
              <ProductTypePicker types={types ?? []} selectedId={type?.id ?? null} onSelect={pickType} />
            )}
          </div>
        )}

        {/* ---------------- STEP 2: DETAILS ---------------- */}
        {step === 2 && type && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-display text-2xl font-semibold">Tell buyers about it</h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                Listing a <strong className="text-foreground">{type.name}</strong>
                <KindBadge kind={type.kind} size="sm" />
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="title">Listing title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={`e.g. Fresh ${type.name} — Grade A, ready now`}
                className="h-11 rounded-xl"
                maxLength={180}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Breed or variety, age/maturity, feeding or growing practices, volumes you can sustain, delivery options…"
                className="rounded-xl"
                maxLength={4000}
              />
              <span className="text-right text-xs text-muted-foreground">
                {description.trim().length < 20
                  ? `${20 - description.trim().length} more characters needed`
                  : `${description.length}/4000`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="price">Price (KSh)</Label>
                <Input
                  id="price"
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="500"
                  className="h-11 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Per unit</Label>
                <Select value={unit} onValueChange={(v) => setUnit(v as Unit)}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UNITS.map((u) => (
                      <SelectItem key={u} value={u}>per {u}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="qty">Quantity available ({unit}s)</Label>
                <Input
                  id="qty"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 50"
                  className="h-11 rounded-xl"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label>Quality tags <span className="font-normal text-muted-foreground">(pick all that apply)</span></Label>
              <div className="flex flex-wrap gap-1.5">
                {ATTRIBUTE_TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTag(t)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                      tags.includes(t)
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-card hover:border-accent/50",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="location">Location (town / area)</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Nakuru"
                  className="h-11 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  placeholder="+254 7xx xxx xxx"
                  className="h-11 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="seller">Your name</Label>
                <Input
                  id="seller"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Jane Muthoni"
                  className="h-11 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="farm">Farm / business name</Label>
                <Input
                  id="farm"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  placeholder="Green Valley Farm"
                  className="h-11 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* ---------------- STEP 3: PHOTOS ---------------- */}
        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl font-semibold">Show it off</h2>
            <p className="mb-5 mt-1 text-sm text-muted-foreground">
              Great photos sell produce. Add up to 8 — the first becomes your cover shot.
            </p>
            <PhotoUploader value={photos} onChange={setPhotos} />
          </div>
        )}

        {/* ---------------- STEP 4: REVIEW ---------------- */}
        {step === 4 && type && (
          <div>
            <h2 className="font-display text-2xl font-semibold">Review &amp; publish</h2>
            <p className="mb-6 mt-1 text-sm text-muted-foreground">
              This is how your listing will appear. Happy? Put it on the market.
            </p>

            <div className="grid gap-6 md:grid-cols-[240px_1fr]">
              <div className="overflow-hidden rounded-2xl border border-border">
                <img src={photos[0]?.url} alt="Cover" className="aspect-[4/3] w-full object-cover" />
                <div className="flex items-center justify-between bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                  <span>{photos.length} photo{photos.length === 1 ? "" : "s"}</span>
                  <span>cover shown</span>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <KindBadge kind={type.kind} />
                  <Badge variant="outline" className="rounded-full text-xs">{type.name}</Badge>
                  {tags.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full text-xs">{t}</Badge>
                  ))}
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 font-display text-3xl font-bold text-primary">
                  {formatPrice(Number(price))}
                  <span className="ml-1 font-sans text-sm font-medium text-muted-foreground">/ {unit}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {Number(quantity).toLocaleString()} {unit}{Number(quantity) === 1 ? "" : "s"} available · {location}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/80">{description}</p>
                <p className="mt-4 text-sm">
                  <span className="font-semibold">{farmName}</span>
                  <span className="text-muted-foreground"> · {sellerName} · {sellerPhone}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1 || create.isPending}
            className="rounded-full"
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Back
          </Button>

          {step < 4 ? (
            <Button
              onClick={() => canContinue && setStep((s) => s + 1)}
              disabled={!canContinue}
              className="rounded-full px-6 font-semibold"
            >
              Continue <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={publish}
              disabled={create.isPending}
              className="rounded-full bg-accent px-8 font-bold text-accent-foreground hover:bg-accent/90"
            >
              {create.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Check className="mr-2 h-4 w-4" />
              )}
              Publish listing
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
