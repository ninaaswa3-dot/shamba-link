import { getDb } from "../api/queries/connection";
import { inquiries, listingPhotos, listings, productTypes } from "./schema";
import type { Kind } from "../contracts/catalog";

/* ------------------------------------------------------------------ */
/* Product type catalog — the selector farmers pick from               */
/* ------------------------------------------------------------------ */
const TYPES: { name: string; kind: Kind; unit: string }[] = [
  // Live animals
  { name: "Rabbit", kind: "animal", unit: "piece" },
  { name: "Broiler Chicken", kind: "animal", unit: "piece" },
  { name: "Kienyeji Chicken", kind: "animal", unit: "piece" },
  { name: "Duck", kind: "animal", unit: "piece" },
  { name: "Turkey", kind: "animal", unit: "piece" },
  { name: "Goat", kind: "animal", unit: "piece" },
  { name: "Sheep", kind: "animal", unit: "piece" },
  { name: "Pig", kind: "animal", unit: "piece" },
  { name: "Dairy Cow", kind: "animal", unit: "piece" },
  { name: "Tilapia (Fish)", kind: "animal", unit: "kg" },
  // Animal products
  { name: "Eggs", kind: "animal_product", unit: "tray" },
  { name: "Milk", kind: "animal_product", unit: "litre" },
  { name: "Honey", kind: "animal_product", unit: "kg" },
  { name: "Goat Milk", kind: "animal_product", unit: "litre" },
  // Vegetables
  { name: "Tomato", kind: "vegetable", unit: "kg" },
  { name: "Onion", kind: "vegetable", unit: "kg" },
  { name: "Cabbage", kind: "vegetable", unit: "kg" },
  { name: "Kale (Sukuma Wiki)", kind: "vegetable", unit: "bunch" },
  { name: "Carrot", kind: "vegetable", unit: "kg" },
  { name: "Bell Pepper (Hoho)", kind: "vegetable", unit: "kg" },
  { name: "Potato", kind: "vegetable", unit: "kg" },
  { name: "Spinach", kind: "vegetable", unit: "bunch" },
  { name: "Cucumber", kind: "vegetable", unit: "kg" },
  // Fruits
  { name: "Banana", kind: "fruit", unit: "bunch" },
  { name: "Mango", kind: "fruit", unit: "kg" },
  { name: "Avocado (Hass)", kind: "fruit", unit: "kg" },
  { name: "Orange", kind: "fruit", unit: "kg" },
  { name: "Strawberry", kind: "fruit", unit: "kg" },
  { name: "Pineapple", kind: "fruit", unit: "piece" },
  { name: "Watermelon", kind: "fruit", unit: "piece" },
  { name: "Passion Fruit", kind: "fruit", unit: "kg" },
  // Grains & legumes
  { name: "Maize (Dry)", kind: "grain", unit: "bag" },
  { name: "Rice (Pishori)", kind: "grain", unit: "bag" },
  { name: "Beans (Mixed)", kind: "grain", unit: "bag" },
  { name: "Sorghum", kind: "grain", unit: "bag" },
  { name: "Wheat", kind: "grain", unit: "bag" },
  { name: "Groundnuts", kind: "grain", unit: "bag" },
  // Herbs & spices
  { name: "Ginger", kind: "herb_spice", unit: "kg" },
  { name: "Garlic", kind: "herb_spice", unit: "kg" },
  { name: "Coriander (Dhania)", kind: "herb_spice", unit: "bunch" },
  { name: "Turmeric", kind: "herb_spice", unit: "kg" },
  { name: "Chilli", kind: "herb_spice", unit: "kg" },
  { name: "Basil", kind: "herb_spice", unit: "bunch" },
  // Farm supplies & more
  { name: "Vegetable Seedlings", kind: "other", unit: "piece" },
  { name: "Animal Feed", kind: "other", unit: "bag" },
  { name: "Compost Manure", kind: "other", unit: "bag" },
];

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ------------------------------------------------------------------ */
/* Listings                                                             */
/* ------------------------------------------------------------------ */
interface SeedListing {
  title: string;
  type: string; // product type name
  price: number;
  unit?: string;
  quantity: number;
  description: string;
  tags: string[];
  location: string;
  seller: string;
  farm: string;
  phone: string;
  featured?: boolean;
  views: number;
  photos: string[];
}

const L: SeedListing[] = [
  // ---- Live animals ----
  {
    title: "New Zealand White Rabbits — Breeding Stock",
    type: "Rabbit", price: 3200, quantity: 40, views: 812, featured: true,
    description: "Healthy New Zealand White rabbits, 4–6 months old, ideal for breeding or meat production. De-wormed, vaccinated and raised on quality pellets and fresh greens. Breeding pairs and colony starter packs available. Free advice on hutch setup for first-time farmers.",
    tags: ["Vaccinated", "Breeding Stock", "Farm Gate Price"],
    location: "Nakuru", seller: "Wanjiru Kamau", farm: "Green Acres Rabbitry", phone: "+254 712 345 678",
    photos: ["rabbit-1"],
  },
  {
    title: "Broiler Chickens — 6 Weeks, Market Ready",
    type: "Broiler Chicken", price: 780, quantity: 500, views: 1240,
    description: "Uniform 2.0–2.4 kg broilers ready for slaughter. Fed on quality finisher pellets with clean water and strict biosecurity. Vaccinated against Newcastle and Gumboro. Discounts on orders above 100 birds; delivery within Nakuru and Nyahururu.",
    tags: ["Vaccinated", "Bulk Available", "Delivery Available"],
    location: "Nyahururu", seller: "Peter Mwangi", farm: "Highland Poultry Farm", phone: "+254 722 456 789",
    photos: ["chicken-broiler-1", "chicken-broiler-2"],
  },
  {
    title: "Improved Kienyeji Hens — Free Range",
    type: "Kienyeji Chicken", price: 1250, quantity: 150, views: 640,
    description: "Hardy improved Kienyeji hens raised free-range on pasture and kitchen waste supplemented with grains. Excellent layers and mothers. 8–14 months old, currently laying. Perfect for upgrading backyard flocks.",
    tags: ["Free-Range", "Vaccinated", "Breeding Stock"],
    location: "Machakos", seller: "Agnes Nduta", farm: "Kyamwee Agribusiness", phone: "+254 733 567 890",
    photos: ["chicken-broiler-2"],
  },
  {
    title: "Saanen Cross Dairy Goats",
    type: "Goat", price: 24000, quantity: 12, views: 530,
    description: "Pure and crossbred Saanen dairy goats from high-yield lines (3–4 litres/day). Does in milk, in-kid does and bucklings available. Records kept for every animal. Delivery negotiable within the Rift Valley.",
    tags: ["Breeding Stock", "Vaccinated", "Delivery Available"],
    location: "Eldoret", seller: "Kiprop Bett", farm: "Kapsoya Dairy Goats", phone: "+254 745 678 901",
    photos: ["goat-1", "goat-2"],
  },
  {
    title: "Friesian Dairy Cows — High Yield",
    type: "Dairy Cow", price: 145000, quantity: 5, views: 468,
    description: "Registered Friesian cows, 18–22 litres/day, second and third calvers. Tick-free, dewormed, and served by AI. Sale includes service records and a week of transition feed. Viewing welcome any day.",
    tags: ["Breeding Stock", "Grade A"],
    location: "Kericho", seller: "Samuel Rotich", farm: "Chepseon Dairy Farm", phone: "+254 756 789 012",
    photos: ["cow-1"],
  },
  {
    title: "Dorper Sheep — Breeding Flock",
    type: "Sheep", price: 15500, quantity: 25, views: 392,
    description: "Fast-growing Dorper sheep selected for meat conformation. Rams, ewes and weaners available. Hardy breed that thrives on pasture with minimal inputs. Sold with vaccination and deworming records.",
    tags: ["Breeding Stock", "Vaccinated"],
    location: "Kajiado", seller: "Lemayian Ole Saitoti", farm: "Osiligi Ranch", phone: "+254 767 890 123",
    photos: ["sheep-1", "sheep-2"],
  },
  {
    title: "Large White Weaner Pigs",
    type: "Pig", price: 9800, quantity: 30, views: 288,
    description: "8–10 week old Large White weaners averaging 18–22 kg. From a high-health piggery with strict all-in-all-out management. Iron injected, castrated males available. Grow-out ration advice included.",
    tags: ["Vaccinated", "Bulk Available"],
    location: "Thika", seller: "George Njoroge", farm: "Komu Piggery", phone: "+254 778 901 234",
    photos: ["pig-1", "pig-2"],
  },
  {
    title: "White Pekin Ducks",
    type: "Duck", price: 950, quantity: 80, views: 176,
    description: "Plump White Pekin ducks, 10–14 weeks, pond-raised with access to pasture. Great for meat and eggs. Calm birds used to handling. Minimum order of 5 ducks for delivery.",
    tags: ["Free-Range", "Farm Gate Price"],
    location: "Kisumu", seller: "Otieno Ouma", farm: "Lakeside Waterfowl", phone: "+254 789 012 345",
    photos: ["duck-1", "duck-2"],
  },
  {
    title: "Fresh Pond-Raised Tilapia",
    type: "Tilapia (Fish)", price: 620, unit: "kg", quantity: 300, views: 455,
    description: "Fresh tilapia averaging 350–500 g, harvested to order from aerated earthen ponds fed on quality floating pellets. Sold whole; gutting available on request. Ice-packed transport for bulk orders.",
    tags: ["Fresh Harvest", "Bulk Available", "Delivery Available"],
    location: "Busia", seller: "Mercy Achieng", farm: "Sio River Aquaculture", phone: "+254 790 123 456",
    photos: ["tilapia-1"],
  },

  // ---- Animal products ----
  {
    title: "Farm Fresh Brown Eggs — Tray of 30",
    type: "Eggs", price: 460, unit: "tray", quantity: 200, views: 1560, featured: true,
    description: "Large Grade A brown eggs collected daily from deep-litter layers fed on quality mash and greens. Clean, unwashed and graded by weight. Consistent weekly supply of up to 200 trays for shops, schools and hotels.",
    tags: ["Grade A", "Fresh Harvest", "Bulk Available"],
    location: "Nakuru", seller: "Wanjiru Kamau", farm: "Green Acres Rabbitry & Poultry", phone: "+254 712 345 678",
    photos: ["eggs-1"],
  },
  {
    title: "Raw Organic Milk — Morning & Evening",
    type: "Milk", price: 65, unit: "litre", quantity: 120, views: 730,
    description: "Fresh raw milk from grass-fed Friesians, chilled within 30 minutes of milking. No hormones, no antibiotics — withdrawal periods strictly observed. Available mornings and evenings; 20-litre cans for bulk buyers.",
    tags: ["Organic", "Hormone-Free", "Farm Gate Price"],
    location: "Kericho", seller: "Samuel Rotich", farm: "Chepseon Dairy Farm", phone: "+254 756 789 012",
    photos: ["milk-1", "milk-2"],
  },
  {
    title: "Raw Wildflower Honey — Unfiltered",
    type: "Honey", price: 1450, unit: "kg", quantity: 60, views: 980, featured: true,
    description: "Pure raw honey from apiaries bordering indigenous forest. Cold-extracted and coarse-filtered — never heated — so it keeps all its enzymes and pollen. Available in 500 g, 1 kg and bulk buckets for resellers.",
    tags: ["Organic", "Grade A", "Bulk Available"],
    location: "Kitui", seller: "Mwangangi Musyoka", farm: "Mwingi Beekeepers Co-op", phone: "+254 701 234 567",
    photos: ["honey-1"],
  },

  // ---- Vegetables ----
  {
    title: "Greenhouse Tomatoes — Fresh Pick",
    type: "Tomato", price: 115, unit: "kg", quantity: 800, views: 1320, featured: true,
    description: "Firm, vine-ripened Anna F1 tomatoes picked every morning. Graded and packed in 25 kg crates. Harvesting three times a week — reliable volumes for markets, institutions and processors through the season.",
    tags: ["Greenhouse Grown", "Fresh Harvest", "Grade A"],
    location: "Kirinyaga", seller: "Faith Wambui", farm: "Sagana Greens Ltd", phone: "+254 712 098 765",
    photos: ["tomato-1", "tomato-2"],
  },
  {
    title: "Red Onions — Well Cured",
    type: "Onion", price: 95, unit: "kg", quantity: 2000, views: 610,
    description: "Red Creole onions, properly cured for 3 weeks so they store up to 3 months without rotting. Medium and large bulbs in 50 kg nets. Direct from the field — no middlemen.",
    tags: ["Bulk Available", "Farm Gate Price"],
    location: "Nyeri", seller: "James Maina", farm: "Gatitu Horticulture", phone: "+254 723 109 876",
    photos: ["onion-1"],
  },
  {
    title: "Green Cabbages — Gloria F1",
    type: "Cabbage", price: 70, unit: "kg", quantity: 1200, views: 340,
    description: "Compact, sweet Gloria F1 cabbages averaging 3–4 kg a head. Irrigated and sprayed responsibly with a strict pre-harvest interval. Harvesting to order so heads arrive crisp.",
    tags: ["Irrigated", "Fresh Harvest"],
    location: "Nyahururu", seller: "Peter Mwangi", farm: "Highland Poultry & Crops", phone: "+254 722 456 789",
    photos: ["cabbage-1"],
  },
  {
    title: "Curly Kale Bunches — Cut Daily",
    type: "Kale (Sukuma Wiki)", price: 40, unit: "bunch", quantity: 500, views: 420,
    description: "Tender curly kale cut at dawn and bunched in 250 g bundles. Grown with compost and drip irrigation — no synthetic pesticides. Standing weekly orders welcome from groceries and eateries.",
    tags: ["Organic", "Pesticide-Free", "Fresh Harvest"],
    location: "Kiambu", seller: "Ruth Njeri", farm: "Ting'ang'a Kitchen Garden", phone: "+254 734 210 987",
    photos: ["kale-1"],
  },
  {
    title: "Sweet Nantes Carrots",
    type: "Carrot", price: 110, unit: "kg", quantity: 600, views: 265,
    description: "Crisp, sweet Nantes carrots from deep volcanic soils — straight roots, no forking. Washed and packed in 20 kg sacks, or unwashed in bulk at a discount. Planting every month for continuity.",
    tags: ["Fresh Harvest", "Grade A"],
    location: "Nyeri", seller: "James Maina", farm: "Gatitu Horticulture", phone: "+254 723 109 876",
    photos: ["carrot-1", "carrot-2"],
  },
  {
    title: "Red Bell Peppers (Hoho) — Greenhouse",
    type: "Bell Pepper (Hoho)", price: 320, unit: "kg", quantity: 250, views: 388,
    description: "Blocky, thick-walled red bell peppers grown under greenhouse with drip fertigation. Uniform size, glossy finish — supermarket grade. Weekly harvests of up to 250 kg.",
    tags: ["Greenhouse Grown", "Grade A", "Export Quality"],
    location: "Kirinyaga", seller: "Faith Wambui", farm: "Sagana Greens Ltd", phone: "+254 712 098 765",
    photos: ["pepper-1", "pepper-2"],
  },
  {
    title: "Irish Potatoes — Shangi",
    type: "Potato", price: 65, unit: "kg", quantity: 5000, views: 700,
    description: "Clean Shangi potatoes, medium to large tubers, harvested mature for good keeping quality. Sold per kg or in 110 kg bags at wholesale. Loading and weighing done on farm.",
    tags: ["Bulk Available", "Farm Gate Price"],
    location: "Nyandarua", seller: "Daniel Kibet", farm: "Ol Kalou Potatoes", phone: "+254 745 321 098",
    photos: ["potato-1"],
  },

  // ---- Fruits ----
  {
    title: "Sweet Williams Bananas — Per Bunch",
    type: "Banana", price: 380, unit: "bunch", quantity: 300, views: 890, featured: true,
    description: "Field-ripened Williams bananas, full hands weighing 18–25 kg a bunch. Also available as ripening-grade for fruit vendors. Harvest weekly — book your bunches ahead of market day.",
    tags: ["Fresh Harvest", "Bulk Available"],
    location: "Embu", seller: "Catherine Nyaga", farm: "Runyenjes Fruit Farm", phone: "+254 756 432 109",
    photos: ["banana-1", "banana-2"],
  },
  {
    title: "Ripe Tommy Atkins Mangoes",
    type: "Mango", price: 150, unit: "kg", quantity: 1500, views: 520,
    description: "Tree-ripened Tommy Atkins mangoes, sweet and fibre-light. Picked at colour break so they travel well. Ideal for fresh market, juicing and drying. Crates provided for orders above 100 kg.",
    tags: ["Fresh Harvest", "Grade A"],
    location: "Machakos", seller: "Agnes Nduta", farm: "Kyamwee Agribusiness", phone: "+254 733 567 890",
    photos: ["mango-1"],
  },
  {
    title: "Hass Avocados — Export Grade",
    type: "Avocado (Hass)", price: 250, unit: "kg", quantity: 900, views: 1105, featured: true,
    description: "Mature Hass avocados with dry matter tested above 23% — creamy, nutty, no watery fruit. Graded 12–18 count. Supply runs through the season; exporters and oil processors welcome.",
    tags: ["Export Quality", "Grade A", "Bulk Available"],
    location: "Murang'a", seller: "John Kamande", farm: "Gatanga Avocado Growers", phone: "+254 767 543 210",
    photos: ["avocado-1"],
  },
  {
    title: "Valencia Oranges — Juicing Grade",
    type: "Orange", price: 180, unit: "kg", quantity: 700, views: 298,
    description: "Sweet, high-juice Valencia oranges from mature orchard. Thin-skinned and heavy with juice — perfect for fresh juice vendors. Available in 50 kg nets straight from the grove.",
    tags: ["Fresh Harvest", "Bulk Available"],
    location: "Embu", seller: "Catherine Nyaga", farm: "Runyenjes Fruit Farm", phone: "+254 756 432 109",
    photos: ["orange-1"],
  },
  {
    title: "Fresh Strawberries — Chandler",
    type: "Strawberry", price: 550, unit: "kg", quantity: 80, views: 645,
    description: "Fragrant Chandler strawberries picked fully red every other day. Packed in 250 g punnets or 2 kg flats. Cold chain maintained from field — orders close at 6 pm for next-morning harvest.",
    tags: ["Grade A", "Fresh Harvest", "Delivery Available"],
    location: "Kiambu", seller: "Ruth Njeri", farm: "Ting'ang'a Kitchen Garden", phone: "+254 734 210 987",
    photos: ["strawberry-1"],
  },
  {
    title: "MD2 Pineapples — Extra Sweet",
    type: "Pineapple", price: 220, unit: "piece", quantity: 400, views: 376,
    description: "Golden MD2 pineapples, low-acid and extra sweet, weighing 1.5–2 kg each. Harvested at half-yellow for the perfect shelf window. Wholesale prices for lorry loads.",
    tags: ["Fresh Harvest", "Bulk Available"],
    location: "Malindi", seller: "Baraka Charo", farm: "Sabaki Fruit Estate", phone: "+254 778 654 321",
    photos: ["pineapple-1", "pineapple-2"],
  },

  // ---- Grains & legumes ----
  {
    title: "Dry Maize — Grade 1, 90 kg Bags",
    type: "Maize (Dry)", price: 3400, unit: "bag", quantity: 300, views: 480,
    description: "Properly dried Grade 1 maize at 13.5% moisture, aflatoxin-tested and fumigated. Clean white hybrid, minimal broken grains. Bags weighed and stitched on farm; transport arranged at cost.",
    tags: ["Grade A", "Bulk Available", "Farm Gate Price"],
    location: "Eldoret", seller: "Kiprop Bett", farm: "Kapsoya Grains", phone: "+254 745 678 901",
    photos: ["maize-1"],
  },
  {
    title: "Pishori Rice — Aromatic, 25 kg",
    type: "Rice (Pishori)", price: 3850, unit: "bag", quantity: 120, views: 350,
    description: "Genuine aromatic Pishori rice from Mwea irrigation scheme, milled this month. Fluffy and fragrant — the one your customers ask for by name. Also available in 5 kg retail packs.",
    tags: ["Grade A", "Fresh Harvest"],
    location: "Kirinyaga", seller: "Faith Wambui", farm: "Sagana Greens Ltd", phone: "+254 712 098 765",
    photos: ["rice-1"],
  },
  {
    title: "Mixed Dry Beans — Rosecoco & Red Haricot",
    type: "Beans (Mixed)", price: 2900, unit: "bag", quantity: 90, views: 240,
    description: "Well-dried Rosecoco and Red Haricot beans, hand-sorted and bagged in 90 kg. No weevils — fumigated before storage. Sample bags available for institutions before bulk commitment.",
    tags: ["Bulk Available", "Grade A"],
    location: "Nyandarua", seller: "Daniel Kibet", farm: "Ol Kalou Potatoes & Cereals", phone: "+254 745 321 098",
    photos: ["beans-1"],
  },

  // ---- Herbs & spices ----
  {
    title: "Fresh Ginger Rhizomes",
    type: "Ginger", price: 280, unit: "kg", quantity: 250, views: 198,
    description: "Young, juicy ginger lifted to order — thin skin, strong aroma, no drying fibres. Sold washed or field-fresh with soil for longer keeping. Contract growing available for processors.",
    tags: ["Fresh Harvest", "Organic"],
    location: "Busia", seller: "Mercy Achieng", farm: "Sio River Spice Beds", phone: "+254 790 123 456",
    photos: ["ginger-1", "ginger-2"],
  },
  {
    title: "Garlic Bulbs — Cured",
    type: "Garlic", price: 390, unit: "kg", quantity: 180, views: 210,
    description: "Hardneck garlic, fully cured with tight skins for a 6-month shelf life. Bold cloves, strong flavour. Supplied in 5 kg and 20 kg nets to restaurants, retailers and herbalists.",
    tags: ["Grade A", "Bulk Available"],
    location: "Nakuru", seller: "Wanjiru Kamau", farm: "Green Acres", phone: "+254 712 345 678",
    photos: ["garlic-1", "garlic-2"],
  },
  {
    title: "Coriander (Dhania) Bunches",
    type: "Coriander (Dhania)", price: 35, unit: "bunch", quantity: 400, views: 156,
    description: "Lush coriander cut at dawn and hydro-cooled. Bunched at 100 g — the standard market bundle. Daily supply for open-air markets and supermarkets; planting weekly for consistency.",
    tags: ["Fresh Harvest", "Pesticide-Free"],
    location: "Kiambu", seller: "Ruth Njeri", farm: "Ting'ang'a Kitchen Garden", phone: "+254 734 210 987",
    photos: ["coriander-1"],
  },

  // ---- Farm supplies & more ----
  {
    title: "Vegetable Seedlings — Hardened, Tray Ready",
    type: "Vegetable Seedlings", price: 15, unit: "piece", quantity: 20000, views: 540,
    description: "Certified-seed tomato, cabbage, pepper and onion seedlings raised in trays and hardened for transplant shock resistance. 4–6 weeks old with strong root balls. Order a week ahead for large acreage.",
    tags: ["Certified Seed", "Grade A", "Bulk Available"],
    location: "Thika", seller: "George Njoroge", farm: "Komu Nurseries", phone: "+254 778 901 234",
    photos: ["seedlings-1"],
  },
  {
    title: "Layers Mash — 50 kg Bags",
    type: "Animal Feed", price: 3300, unit: "bag", quantity: 150, views: 432,
    description: "Complete layers mash milled from maize, sunflower cake, fish meal and premix — 17% protein for sustained lay. Milled weekly so feed arrives fresh. Broiler starter, grower and finisher also available.",
    tags: ["Grade A", "Bulk Available", "Delivery Available"],
    location: "Nakuru", seller: "Peter Mwangi", farm: "Highland Feeds", phone: "+254 722 456 789",
    photos: ["feed-1", "feed-2"],
  },
  {
    title: "Organic Compost Manure — Fully Decomposed",
    type: "Compost Manure", price: 850, unit: "bag", quantity: 400, views: 310,
    description: "Well-rotted composted cattle manure, turned for 4 months and screened — no weed seeds, no smell. Lab-tested NPK with high organic matter for rebuilding tired soils. 50 kg bags; tipping trailers available for bulk.",
    tags: ["Organic", "Bulk Available", "Delivery Available"],
    location: "Kericho", seller: "Samuel Rotich", farm: "Chepseon Dairy Farm", phone: "+254 756 789 012",
    photos: ["compost-1"],
  },
];

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // 1. Product type catalog
  await db.delete(listingPhotos);
  await db.delete(inquiries);
  await db.delete(listings);
  await db.delete(productTypes);

  await db.insert(productTypes).values(
    TYPES.map((t) => ({ name: t.name, slug: slug(t.name), kind: t.kind, defaultUnit: t.unit })),
  );
  const typeRows = await db.query.productTypes.findMany();
  const typeId = new Map(typeRows.map((t) => [t.name, t.id]));
  console.log(`  ${typeRows.length} product types`);

  // 2. Listings + photos
  let listingCount = 0;
  let photoCount = 0;
  for (const [i, item] of L.entries()) {
    const ptId = typeId.get(item.type);
    if (!ptId) throw new Error(`Unknown product type: ${item.type}`);
    const [{ id }] = await db
      .insert(listings)
      .values({
        title: item.title,
        description: item.description,
        productTypeId: ptId,
        price: String(item.price),
        unit: item.unit ?? TYPES.find((t) => t.name === item.type)!.unit,
        quantity: item.quantity,
        tags: item.tags,
        location: item.location,
        sellerName: item.seller,
        farmName: item.farm,
        sellerPhone: item.phone,
        featured: item.featured ?? false,
        views: item.views,
      })
      .$returningId();

    await db.insert(listingPhotos).values(
      item.photos.map((p, j) => ({
        listingId: id,
        url: `/img/${p}.jpg`,
        alt: item.title,
        sortOrder: j,
      })),
    );
    listingCount += 1;
    photoCount += item.photos.length;

    // Deterministic-ish stagger on a few inquiries below
    void i;
  }
  console.log(`  ${listingCount} listings, ${photoCount} photos`);

  // 3. Sample buyer inquiries
  const seededListings = await db.query.listings.findMany({
    columns: { id: true, title: true },
  });
  const findId = (frag: string) =>
    seededListings.find((l) => l.title.includes(frag))!.id;

  await db.insert(inquiries).values([
    {
      listingId: findId("Brown Eggs"),
      buyerName: "Collins Wekesa",
      contact: "+254 720 111 222",
      message: "I run a grocery in Kitale and need 30 trays weekly. Can you sustain that supply, and what is your wholesale price per tray?",
      quantity: 30,
      status: "new",
    },
    {
      listingId: findId("Greenhouse Tomatoes"),
      buyerName: "Nafula Barasa",
      contact: "nafula.barasa@example.com",
      message: "Please quote for 200 kg per week delivered to Bungoma market. Also confirm your crate sizes.",
      quantity: 200,
      status: "new",
    },
    {
      listingId: findId("Hass Avocados"),
      buyerName: "David Otieno",
      contact: "+254 735 333 444",
      message: "Exporter here. Do you have GlobalG.A.P certification, and can you supply 2 tonnes weekly through the season?",
      quantity: 2000,
      status: "replied",
    },
    {
      listingId: findId("White Rabbits"),
      buyerName: "Esther Chebet",
      contact: "+254 746 555 666",
      message: "I'm starting rabbit keeping. Do you sell a breeding trio (1 buck, 2 does), and do you offer any training for beginners?",
      quantity: 3,
      status: "replied",
    },
    {
      listingId: findId("Wildflower Honey"),
      buyerName: "Mutiso Kilonzo",
      contact: "+254 757 777 888",
      message: "Interested in 20 kg monthly for my health shop. Do you supply in bulk buckets, and can I get a sample first?",
      quantity: 20,
      status: "closed",
    },
    {
      listingId: findId("Broiler Chickens"),
      buyerName: "Halima Said",
      contact: "+254 768 999 000",
      message: "Need 150 birds for a hotel order on the 28th. Can you deliver dressed, and at what extra cost per bird?",
      quantity: 150,
      status: "new",
    },
  ]);
  console.log("  6 inquiries");

  console.log("Done.");
  process.exit(0); // close MySQL connection pool
}

seed();
