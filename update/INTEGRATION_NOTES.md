# ShambaLink redesign — what's here and how to apply it

Read this before copying files in. It tells you which files are drop-in
replacements, which are new, and the (small) number of manual edits needed
in the two large files I didn't rewrite wholesale.

## Why some files are full rewrites and one isn't

`Layout.tsx`, `ProduceMap.tsx`, `index.css`, and `index.html` are complete,
ready-to-use replacements — I read every line of the originals, so it's
safe to overwrite them outright.

`Marketplace.tsx` (1,493 lines) and `CreateListingModal.tsx` are large
files I only reviewed the relevant sections of. Rather than guess at the
other 80% and risk silently breaking something (a reservation flow, a
sandbox console panel, etc.), I've given you the exact, minimal edits
below instead. Copy-paste them in.

---

## 1. Drop-in file replacements

Copy these over their existing counterparts as-is:

| New file | Replaces |
|---|---|
| `src/components/Layout.tsx` | `src/components/Layout.tsx` |
| `src/index.css` | `src/index.css` |
| `index.html` | `index.html` |

Add these as new files (nothing currently imports them yet — that's what
the edits below are for):

| New file | Purpose |
|---|---|
| `src/components/ProduceMap.tsx` | Replaces `ThreeDMap.tsx` — see edit #1 below |
| `src/components/LocationPicker.tsx` | New — see edit #2 below (optional but recommended) |
| `src/utils/geo.ts` | Distance math, used by ProduceMap and LocationPicker |
| `src/utils/useGeolocation.ts` | Browser geolocation hook, used by both |

You can leave the old `src/components/ThreeDMap.tsx` in place or delete
it — nothing will reference it once edit #1 is applied.

No new npm packages are required. Marker clustering is loaded via the two
extra CDN tags already added to `index.html`, matching how Leaflet itself
is already loaded in this project.

---

## 2. Required edit — `src/pages/Marketplace.tsx`

Two lines. This is the only change required to get the new map working.

**Line 15**, change:
```tsx
const ThreeDMap = lazy(() => import('../components/ThreeDMap'));
```
to:
```tsx
const ProduceMap = lazy(() => import('../components/ProduceMap'));
```

**Around line 413**, change:
```tsx
<ThreeDMap 
  onSelectFarmer={handleFarmerSelectedFromMap}
  onSelectListing={handleOpenDetails}
  searchQuery={searchQuery}
  selectedCounty={selectedCounty}
  selectedCategory={selectedCategory}
  selectedFarmerFilter={selectedFarmerFilter}
  activeMarketTab={activeMarketTab}
/>
```
to:
```tsx
<ProduceMap 
  onSelectFarmer={handleFarmerSelectedFromMap}
  onSelectListing={handleOpenDetails}
  searchQuery={searchQuery}
  selectedCounty={selectedCounty}
  selectedCategory={selectedCategory}
  selectedFarmerFilter={selectedFarmerFilter}
  activeMarketTab={activeMarketTab}
/>
```

That's it — same props, same behavior contract. Everything else (the
"use my location" button, distance sorting, clustering, honest
"Approximate area" labeling) is self-contained inside the component.

**Optional polish**, same area — the loading fallback text currently reads
*"Initializing GPS Network Layer..."*, which overstates what's actually
happening (it's a Leaflet map loading, not a live GPS network). Consider:
```tsx
<span className="text-xs text-neutral-400 font-bold">Loading produce map...</span>
```

---

## 3. Recommended edit — `src/components/CreateListingModal.tsx`

This closes the loop on the map redesign: without it, every listing will
always show as an "Approximate area" pin, because farmers have no way to
set a real location. This is optional in the sense that the map still
works without it — but the map's honesty and usefulness depend on at
least some farmers doing this.

**Add imports**, near the top:
```tsx
import LocationPicker, { type LocationValue } from './LocationPicker';
import { KENYA_COUNTIES } from '../utils/counties';
```

**Add store binding and state**, alongside the existing `currentUserId` line:
```tsx
const profiles = useAppStore((state) => state.profiles);
```
and alongside the other `useState` declarations:
```tsx
const [location, setLocation] = useState<LocationValue>({});
```

**Compute a sensible map starting point**, anywhere before the `return`:
```tsx
const myProfile = profiles.find((p) => p.id === currentUserId);
const countyCenter = KENYA_COUNTIES.find(
  (c) => c.name.toLowerCase() === (myProfile?.county || '').toLowerCase()
);
```

**Insert the picker in the form**, right after the Description field and
before the "Price & Quantity Grid" comment (search for that comment to
find the spot):
```tsx
{/* Farm location */}
<LocationPicker
  value={location}
  onChange={setLocation}
  fallbackCenter={countyCenter ? { lat: countyCenter.lat, lng: countyCenter.lng } : undefined}
/>
```

**Include it in the submit payload** — in `handleSubmit`, the object
passed to `addListing({...})` currently ends with `status: 'pending_payment'`.
Add the three location fields alongside the existing ones:
```tsx
const newId = await addListing({
  farmer_id: currentUserId,
  title,
  description,
  price: priceNum,
  unit,
  quantity: qtyNum,
  listing_type: listingType,
  image_url,
  ready_date: listingType === 'project' ? readyDate : undefined,
  deposit_percentage: listingType === 'project' ? parseInt(depositPercent) : undefined,
  status: 'pending_payment',
  latitude: location.latitude,
  longitude: location.longitude,
  location_name: location.location_name,
}, compressedBlob || undefined);
```

No store or type changes needed — `Listing` already has optional
`latitude` / `longitude` / `location_name` fields, and `addListing`
already passes through whatever it's given.

**Reset the location state** wherever the form resets after a successful
submit (`resetForm()` — add `setLocation({});` near it, or inside
`resetForm` itself if you'd rather edit it there).

---

## 4. What each phase actually changed, briefly

**Phase 1 — `Layout.tsx`**
Seven flat, equal-weight nav items (including a Developer Sandbox tab
visible to every farmer and buyer) become three role modes — Buyer,
Farmer, B2B — each with its own contextual sub-nav. Mobile gets a real
icon-based bottom tab bar instead of a horizontally-scrolling row of text
pills. The offline/eco-mode simulation toggles (dev/demo tools, not
day-to-day farmer/buyer actions) move into a Settings menu; the
Developer Sandbox is only shown to accounts with the `sandbox` role. The
route itself is untouched — `/platform/sandbox` still works if you
navigate there directly, App.tsx needs no changes.

**Phase 2 — `index.css`**
Adds the ~14 custom color shades (`neutral-450`, `emerald-455`,
`gray-955`, etc.) that appear roughly 275 times across the codebase but
were never defined anywhere — Tailwind was silently dropping all of them.
Every existing class name keeps working exactly as written; this just
makes them resolve to real, chosen colors instead of nothing. Also
softens the glass/glow/shadow intensity slightly (less blur, smaller
hover lift, quieter text-glow) so effects read as intentional rather than
layered on top of each other everywhere.

**Phase 3 — `ProduceMap.tsx` + `LocationPicker.tsx`**
- Real "use my location" + distance-based sorting and a radius filter
  (≤5/15/30/50km), instead of the map only re-displaying the same
  county-filtered list as pins.
- Listings without real coordinates are now honestly labeled
  "Approximate area" with a visually distinct (dashed-ring) pin, instead
  of a precise-looking pin sitting on a fabricated position.
- Marker clustering, so dense counties don't render as a pile of
  overlapping pins.
- The map is built once and updates its markers in place, instead of
  tearing down and rebuilding the whole Leaflet instance (and resetting
  your pan/zoom) every time any listing anywhere changes.
- A load-retry loop instead of a blind 100ms timeout, with a visible
  retry state if the map genuinely fails to load — relevant given this
  app already treats poor connectivity as a first-class concern
  elsewhere.
- Fixed a bug where, if a listing's `farmer_id` didn't match any known
  profile, the map silently attributed it to a random other farmer
  (`profiles[0]`) instead of just showing it as unattributed.
- `LocationPicker.tsx` is the other half of this: lets a farmer set a
  real pin (GPS button + drag-to-adjust) when creating a listing, which
  is what makes "Approximate area" the exception rather than the rule
  over time.
