import { useMemo, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  Sparkles,
} from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import ProductTypePicker from "../components/ProductTypePicker";
import PhotoUploader, { type UploadedPhoto } from "../components/PhotoUploader";
import KindBadge from "../components/KindBadge";
import { formatPrice } from "../lib/format";
import { ATTRIBUTE_TAGS, UNITS, PRODUCT_TYPES, type Unit, type ProductType } from "../lib/catalog";
import { optimizeListing } from "../lib/gemini";
import { cn } from "../lib/utils";
import { KENYA_COUNTIES } from "../utils/counties";

const STEPS = [
  { id: 1, label: "Product type", icon: Tags },
  { id: 2, label: "Details", icon: FileText },
  { id: 3, label: "Photos", icon: Camera },
  { id: 4, label: "Review", icon: Eye },
];

export default function Sell() {
  const navigate = useNavigate();
  const addListing = useAppStore((state) => state.addListing);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const addNotification = useAppStore((state) => state.addNotification);
  const profiles = useAppStore((state) => state.profiles);

  const activeProfile = useMemo(() => profiles.find(p => p.id === currentUserId) || profiles[0], [profiles, currentUserId]);

  const [step, setStep] = useState(1);
  const [type, setType] = useState<ProductType | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState<Unit>("piece");
  const [quantity, setQuantity] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [listingType, setListingType] = useState<'standard' | 'project'>('standard');
  const [readyDate, setReadyDate] = useState("");
  const [depositPercentage, setDepositPercentage] = useState("20");
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [isAiOptimizing, setIsAiOptimizing] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const launchConfetti = () => {
    const colors = ['#E3A857', '#4C7A52', '#B54A32', '#10b981', '#ffffff'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.top = '-20px';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = (Math.random() * 8 + 6) + 'px';
      piece.style.height = (Math.random() * 8 + 6) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDelay = Math.random() * 1.5 + 's';
      piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  };

  // Location states
  const [selectedCounty, setSelectedCounty] = useState(activeProfile?.county || "Kiambu");
  const countyCoordsMap = useMemo(() => {
    return KENYA_COUNTIES.reduce((acc, c) => {
      acc[c.name] = { lat: c.lat, lng: c.lng };
      return acc;
    }, {} as Record<string, { lat: number; lng: number }>);
  }, []);

  const [latitude, setLatitude] = useState(() => {
    const cName = activeProfile?.county || "Kiambu";
    return countyCoordsMap[cName]?.lat ?? -1.1667;
  });
  const [longitude, setLongitude] = useState(() => {
    const cName = activeProfile?.county || "Kiambu";
    return countyCoordsMap[cName]?.lng ?? 36.8333;
  });

  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const handleCountyChange = (cName: string) => {
    setSelectedCounty(cName);
    const coords = countyCoordsMap[cName];
    if (coords) {
      setLatitude(coords.lat);
      setLongitude(coords.lng);
      if (mapRef.current) {
        mapRef.current.setView([coords.lat, coords.lng], 10);
      }
      if (markerRef.current) {
        markerRef.current.setLatLng([coords.lat, coords.lng]);
      }
    }
  };

  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => {
        const container = document.getElementById("sell-map-picker");
        if (container && !mapRef.current) {
          const L = (window as any).L;
          if (L) {
            const map = L.map(container, {
              center: [latitude, longitude],
              zoom: 10,
              zoomControl: true,
              attributionControl: false
            });

            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);

            const dragPinIcon = L.divIcon({
              className: 'custom-map-pin-drag',
              html: `<div class="relative w-8 h-8 flex items-center justify-center bg-gray-900/90 border border-emerald-450 rounded-full shadow-lg">
                       <span class="absolute w-6 h-6 bg-emerald-500/20 border border-emerald-400 rounded-full animate-ping"></span>
                       <span class="w-3.5 h-3.5 bg-emerald-450 rounded-full border border-slate-950"></span>
                     </div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            });

            const marker = L.marker([latitude, longitude], {
              icon: dragPinIcon,
              draggable: true
            }).addTo(map);

            marker.on('dragend', () => {
              const position = marker.getLatLng();
              setLatitude(position.lat);
              setLongitude(position.lng);
            });

            map.on('click', (e: any) => {
              marker.setLatLng(e.latlng);
              setLatitude(e.latlng.lat);
              setLongitude(e.latlng.lng);
            });

            mapRef.current = map;
            markerRef.current = marker;
          }
        }
      }, 200);

      return () => {
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
          markerRef.current = null;
        }
        clearTimeout(timer);
      };
    }
  }, [step]);

  const pickType = (t: ProductType) => {
    setType(t);
    setUnit(t.defaultUnit as Unit);
  };

  const handleAiOptimize = async () => {
    if (!type) return;
    setIsAiOptimizing(true);
    try {
      const result = await optimizeListing(type.name, type.kind, title, description, location);
      // Animate title typing
      setTitle('');
      const ttl = result.title;
      let tidx = 0;
      const typeTitle = () => {
        tidx++;
        setTitle(ttl.slice(0, tidx));
        if (tidx < ttl.length) setTimeout(typeTitle, 30);
      };
      setTimeout(typeTitle, 100);

      // Animate description typing
      setDescription('');
      const desc = result.description;
      let idx = 0;
      const typeNext = () => {
        idx++;
        setDescription(desc.slice(0, idx));
        if (idx < desc.length) setTimeout(typeNext, 12);
      };
      setTimeout(typeNext, 200);

      setPrice(String(result.suggestedPrice));
      
      setTags((prev) => {
        const unique = new Set([...prev, ...result.suggestedTags]);
        return Array.from(unique);
      });
    } catch (e: any) {
      alert(`AI Optimization failed: ${e.message || e}`);
    } finally {
      setIsAiOptimizing(false);
    }
  };

  const toggleTag = (t: string) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const priceRange = useMemo(() => {
    if (!type) return { min: 100, max: 200, label: "piece" };
    const nameLower = type.name.toLowerCase();
    if (nameLower.includes("chicken") || nameLower.includes("broiler") || nameLower.includes("hen")) {
      return { min: 700, max: 900, label: "chicken" };
    }
    if (nameLower.includes("rabbit")) {
      return { min: 2500, max: 4000, label: "rabbit" };
    }
    if (nameLower.includes("egg")) {
      return { min: 380, max: 480, label: "tray" };
    }
    if (nameLower.includes("milk")) {
      return { min: 50, max: 70, label: "litre" };
    }
    if (nameLower.includes("tomato")) {
      return { min: 90, max: 130, label: "kg" };
    }
    if (nameLower.includes("onion")) {
      return { min: 80, max: 120, label: "kg" };
    }
    if (nameLower.includes("maize")) {
      return { min: 3000, max: 4200, label: "90kg bag" };
    }
    if (nameLower.includes("honey")) {
      return { min: 1200, max: 1600, label: "kg" };
    }
    return { min: 100, max: 300, label: type.defaultUnit };
  }, [type]);

  const step1Valid = type !== null;
  const step2Valid = useMemo(
    () =>
      title.trim().length >= 4 &&
      description.trim().length >= 20 &&
      Number(price) > 0 &&
      Number(quantity) >= 1 &&
      location.trim().length >= 2 &&
      (listingType === 'standard' || (readyDate && Number(depositPercentage) > 0)),
    [title, description, price, quantity, location, listingType, readyDate, depositPercentage]
  );
  const step3Valid = photos.length >= 1;

  const canContinue = step === 1 ? step1Valid : step === 2 ? step2Valid : step === 3 ? step3Valid : true;

  const publish = async () => {
    if (!type) return;
    setIsPending(true);

    try {
      // Prepare image_url. If multiple photos exist, store all URLs as JSON string in image_url
      let image_url = "";
      let imageBlob: Blob | undefined = undefined;

      if (photos.length > 0) {
        // Convert first photo (cover) back to blob for Supabase upload
        const response = await fetch(photos[0].url);
        imageBlob = await response.blob();

        if (photos.length > 1) {
          // Serialize all photo dataUrls/urls into JSON to keep them inside the Listing
          const urls = photos.map(p => p.url);
          image_url = JSON.stringify(urls);
        } else {
          image_url = photos[0].url;
        }
      }

      const cleanListing = {
        farmer_id: currentUserId || 'farm-1',
        title: title.trim(),
        description: description.trim(),
        price: Number(price),
        unit,
        quantity: Math.floor(Number(quantity)),
        listing_type: listingType,
        image_url: image_url || undefined,
        ready_date: listingType === 'project' ? readyDate : undefined,
        deposit_percentage: listingType === 'project' ? Number(depositPercentage) : undefined,
        // Carry product type details in description or tags for search filtering
        tags: [...tags, type.name, type.kind],
        county: selectedCounty,
        location_name: location.trim(),
        latitude,
        longitude
      };

      const listingId = await addListing(cleanListing, imageBlob);
      setCreatedId(listingId);
      launchConfetti();
      
      addNotification(
        "Listing Published Successfully",
        `Your listing "${title}" is now active in the buyer catalog.`,
        "system"
      );
    } catch (err: any) {
      alert(`Could not publish listing: ${err.message || err}`);
    } finally {
      setIsPending(false);
    }
  };

  /* ---------------- Success screen ---------------- */
  if (createdId) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center text-white">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--maize)]/10">
          <PartyPopper className="h-10 w-10 text-[var(--maize)]" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold">Your produce is listed!</h1>
        <p className="mt-3 text-neutral-400">
          “{title}” is now active on the marketplace catalog for immediate preview!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate(`/platform/catalog`)}
            className="px-6 py-2.5 rounded-full font-semibold bg-[var(--clay)] text-white hover:bg-[var(--clay)]/90 cursor-pointer"
          >
            Open Marketplace
          </button>
          <button
            onClick={() => navigate(`/platform/farmer`)}
            className="px-6 py-2.5 rounded-full font-semibold border border-white/10 hover:bg-[#2B2320]/30 text-white cursor-pointer"
          >
            <Store className="inline-block mr-2 h-4 w-4" /> Open Seller Dashboard
          </button>
          <button
            className="px-4 py-2 rounded-full text-xs text-neutral-450 hover:text-white cursor-pointer"
            onClick={() => {
              setCreatedId(null);
              setStep(1);
              setType(null);
              setTitle(""); setDescription(""); setPrice(""); setQuantity("");
              setTags([]); setLocation(""); setPhotos([]);
            }}
          >
            List another product
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 text-white">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Sell your produce</h1>
        <p className="mt-2 text-neutral-450 text-sm">
          Any agricultural product is welcome — specify its type, and we'll tag it for the right buyers.
        </p>
      </div>

      {/* Stepper */}
      <ol className="mt-8 flex items-center justify-center gap-1 sm:gap-2 select-none">
        {STEPS.map(({ id, label, icon: Icon }) => {
          const done = step > id;
          const active = step === id;
          return (
            <li key={id} className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => id < step && setStep(id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer",
                  active && "bg-[var(--maize)] text-[#2B2320]",
                  done && "bg-[#2B2320]/60 text-white hover:bg-[#2B2320]",
                  !active && !done && "text-neutral-500",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold",
                    active && "bg-white/20",
                    done && "bg-[var(--maize)] text-[#2B2320]",
                    !active && !done && "bg-[#1D1714]",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : id}
                </span>
                <Icon className="hidden h-4 w-4 sm:block" />
                <span className="hidden md:inline">{label}</span>
              </button>
              {id < STEPS.length && <span className="h-px w-4 bg-[#F7F1E4]/10 sm:w-8" />}
            </li>
          );
        })}
      </ol>
      {/* Animated progress bar */}
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-4">
        <div 
          className="h-full step-progress-fill rounded-full bg-[var(--maize)] transition-all duration-500 ease-in-out"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      <div className="mt-8 rounded-3xl border border-[#F7F1E4]/10 bg-[#1D1714]/40 p-6 shadow-soft sm:p-8">
        {/* ---------------- STEP 1: TYPE ---------------- */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl font-semibold">What are you selling?</h2>
            <p className="mb-5 mt-1 text-sm text-neutral-450">
              Choose the product type — vegetables get a <strong>Vegetable</strong> tag, live
              animals an <strong>Animal</strong> tag, and so on.
            </p>
            <ProductTypePicker types={PRODUCT_TYPES} selectedId={type?.id ?? null} onSelect={pickType} />
          </div>
        )}

        {/* ---------------- STEP 2: DETAILS ---------------- */}
        {step === 2 && type && (
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold">Tell buyers about it</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-neutral-450">
                  Listing a <strong className="text-white">{type.name}</strong>
                  <KindBadge kind={type.kind} size="sm" />
                </p>
              </div>
              <button
                type="button"
                onClick={handleAiOptimize}
                disabled={isAiOptimizing}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 transition-all shadow-md shadow-amber-500/15 cursor-pointer active:scale-[0.98] disabled:opacity-50 shrink-0"
              >
                {isAiOptimizing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 fill-current" />
                    <span>AI Listing Polish</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Listing title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={`e.g. Fresh ${type.name} — Cobb 500 poultry batch`}
                className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                maxLength={180}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Description</label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Breed, variety, weight targets, vaccination record, feed schedule, county hub dropoff dates, delivery availability..."
                className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl p-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                maxLength={4000}
              />
              {/* Character count ring */}
              <div className="flex items-center justify-end gap-2">
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
                  <circle 
                    cx="14" cy="14" r="11" 
                    fill="none" 
                    stroke={description.length > 3600 ? '#ef4444' : description.length > 2000 ? '#facc15' : '#4ade80'}
                    strokeWidth="2.5" 
                    strokeDasharray={`${(description.length / 4000) * 69.1} 69.1`}
                    strokeLinecap="round"
                    transform="rotate(-90 14 14)"
                  />
                </svg>
                <span className="text-xs" style={{ color: description.length > 3600 ? '#ef4444' : 'rgba(255,255,255,0.35)' }}>
                  {description.trim().length < 20
                    ? `${20 - description.trim().length} more needed`
                    : `${description.length}/4000`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Price (KES)</label>
                <input
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="500"
                  className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Per unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as Unit)}
                  className="w-full bg-[#181310]/80 border border-[#F7F1E4]/10 rounded-2xl h-11 px-3 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                >
                  {UNITS.map((u) => (
                    <option key={u} value={u} className="bg-[#1D1714]">per {u}</option>
                  ))}
                </select>
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Quantity available ({unit}s)</label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                />
              </div>
            </div>

            {/* AI Price recommendation card */}
            {type && (() => {
              const pNum = Number(price);
              const isOptimal = pNum >= priceRange.min && pNum <= priceRange.max;
              const isHigh = pNum > priceRange.max;
              const isLow = pNum > 0 && pNum < priceRange.min;
              const mid = Math.round((priceRange.min + priceRange.max) / 2);

              return (
                <div className="rounded-2xl border border-white/5 bg-[#181310]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <p className="font-semibold text-[#F7F1E4] flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-current" />
                      Standard Market Rate: <strong className="text-[var(--maize)]">KES {priceRange.min} - KES {priceRange.max}</strong> per {priceRange.label}
                    </p>
                    {price && (
                      <p className="text-neutral-450">
                        Status:{" "}
                        {isOptimal && <span className="text-green-400 font-bold">Optimal Market Match</span>}
                        {isHigh && <span className="text-rose-400 font-bold">Above Average Rate</span>}
                        {isLow && <span className="text-blue-400 font-bold">Below Average Rate (High demand target)</span>}
                      </p>
                    )}
                  </div>
                  {pNum !== mid && (
                    <button
                      type="button"
                      onClick={() => setPrice(String(mid))}
                      className="px-3.5 py-1.5 rounded-lg border border-[var(--maize)]/30 hover:bg-[var(--maize)]/10 text-[var(--maize)] font-bold transition-all shrink-0 cursor-pointer text-center text-[10px]"
                    >
                      Align to Market Midpoint (KES {mid})
                    </button>
                  )}
                </div>
              );
            })()}

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Fulfillment Model</label>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => setListingType('standard')}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer",
                      listingType === 'standard'
                        ? "border-[var(--maize)] bg-[var(--maize)]/10 text-[var(--maize)]"
                        : "border-[#F7F1E4]/10 bg-transparent text-neutral-400"
                    )}
                  >
                    Immediate Spot Sell
                  </button>
                  <button
                    type="button"
                    onClick={() => setListingType('project')}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer",
                      listingType === 'project'
                        ? "border-[var(--maize)] bg-[var(--maize)]/10 text-[var(--maize)]"
                        : "border-[#F7F1E4]/10 bg-transparent text-neutral-400"
                    )}
                  >
                    Forward Order
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">County Hub</label>
                  <select
                    value={selectedCounty}
                    onChange={(e) => handleCountyChange(e.target.value)}
                    className="w-full bg-[#181310]/80 border border-[#F7F1E4]/10 rounded-2xl h-11 px-3 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                  >
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c.code} value={c.name} className="bg-[#1D1714]">
                        {c.name} County
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Town / Area / Village</label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Lanet, Thika"
                    className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                  />
                </div>
              </div>

              {/* Sleek Interactive Map Picker */}
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-450">Tag Shamba GPS Coordinates</label>
                  <span className="text-[10px] text-emerald-405 font-mono">
                    {latitude.toFixed(5)}° S, {longitude.toFixed(5)}° E
                  </span>
                </div>
                <div 
                  id="sell-map-picker" 
                  className="w-full h-52 rounded-2xl border border-white/10 overflow-hidden relative shadow-inner bg-[#0b0f19] z-10" 
                  style={{ minHeight: '200px' }}
                />
                <p className="text-[9px] text-neutral-500 font-semibold leading-relaxed pl-1">
                  Click anywhere on the map or drag the pin to set the exact coordinates of your produce dispatch hub.
                </p>
              </div>
            </div>

            {listingType === 'project' && (
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl border border-[var(--maize)]/20 bg-[var(--maize)]/5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--maize)]">Estimated Ready Date</label>
                  <input
                    type="date"
                    value={readyDate}
                    onChange={(e) => setReadyDate(e.target.value)}
                    className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--maize)]">Escrow Booking Deposit (%)</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={depositPercentage}
                    onChange={(e) => setDepositPercentage(e.target.value)}
                    placeholder="20"
                    className="w-full bg-[#181310]/60 border border-[#F7F1E4]/10 rounded-2xl h-11 px-4 text-sm text-white outline-none focus:border-[var(--maize)]/50"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Quality tags <span className="font-normal text-neutral-500">(pick all that apply)</span></label>
              <div className="flex flex-wrap gap-1.5">
                {ATTRIBUTE_TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTag(t)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                      tags.includes(t)
                        ? "border-[var(--maize)] bg-[var(--maize)]/10 text-[var(--maize)]"
                        : "border-[#F7F1E4]/10 bg-transparent text-[#F7F1E4] hover:border-[var(--maize)]/40",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------------- STEP 3: PHOTOS ---------------- */}
        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl font-semibold">Show it off</h2>
            <p className="mb-5 mt-1 text-sm text-neutral-450">
              Great photos sell produce. Add up to 8 — the first becomes your cover shot.
            </p>
            <PhotoUploader value={photos} onChange={setPhotos} />
          </div>
        )}

        {/* ---------------- STEP 4: REVIEW ---------------- */}
        {step === 4 && type && (
          <div>
            <h2 className="font-display text-2xl font-semibold">Review &amp; publish</h2>
            <p className="mb-6 mt-1 text-sm text-neutral-450">
              This is how your listing will appear. Happy? Put it on the market.
            </p>

            <div className="grid gap-6 md:grid-cols-[240px_1fr]">
              <div className="overflow-hidden rounded-2xl border border-[#F7F1E4]/10 bg-[#1D1714]">
                {photos[0] ? (
                  <img src={photos[0].url} alt="Cover" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <div className="aspect-[4/3] w-full bg-[#2B2320] flex items-center justify-center text-neutral-500 text-xs">No Photo</div>
                )}
                <div className="flex items-center justify-between px-3 py-2 text-xs text-neutral-450">
                  <span>{photos.length} photo{photos.length === 1 ? "" : "s"}</span>
                  <span>cover shown</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <KindBadge kind={type.kind} />
                  <span className="px-2 py-0.5 rounded-full border border-white/10 text-xs">{type.name}</span>
                  {tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full bg-[#2B2320] text-xs text-neutral-300">{t}</span>
                  ))}
                </div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="font-display text-3xl font-bold text-[var(--maize)]">
                  {formatPrice(Number(price))}
                  <span className="ml-1 font-sans text-sm font-medium text-neutral-450">/ {unit}</span>
                </p>
                <p className="text-sm text-neutral-400">
                  {Number(quantity).toLocaleString()} {unit}{Number(quantity) === 1 ? "" : "s"} available · {location}
                </p>
                {listingType === 'project' && (
                  <div className="text-xs text-[var(--maize)] font-semibold border-l-2 border-[var(--maize)] pl-2">
                    Forward Order · Ready target {readyDate} · {depositPercentage}% Escrow Deposit required
                  </div>
                )}
                <p className="line-clamp-3 text-sm leading-relaxed text-neutral-300">{description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-[#F7F1E4]/10 pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1 || isPending}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-transparent hover:border-white/10 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>

          {step < 4 ? (
            <button
              onClick={() => canContinue && setStep((s) => s + 1)}
              disabled={!canContinue}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-full font-semibold bg-[var(--clay)] text-white hover:bg-[var(--clay)]/95 disabled:opacity-45 cursor-pointer shadow-lg shadow-[var(--clay)]/20"
            >
              Continue <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={publish}
              disabled={isPending}
              className="flex items-center gap-1.5 px-8 py-3 rounded-full font-bold bg-[var(--maize)] text-[#2B2320] hover:opacity-90 disabled:opacity-40 cursor-pointer shadow-lg shadow-[var(--maize)]/20"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Publish Listing
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
