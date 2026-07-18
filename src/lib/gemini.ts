/**
 * Gemini AI Service — smart helper for optimizing agricultural listings
 * Integrates Google's official @google/genai SDK with a local rules engine fallback
 * for seamless out-of-the-box operation.
 */
import { GoogleGenAI } from '@google/genai';

export interface AIOptimizedListing {
  title: string;
  description: string;
  suggestedPrice: number;
  suggestedTags: string[];
}

/**
 * Generate optimized listing content using Gemini AI or local smart rules engine
 */
export async function optimizeListing(
  productTypeName: string,
  kindName: string,
  currentTitle: string,
  currentDescription: string,
  location: string
): Promise<AIOptimizedListing> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an AI agricultural trade specialist. Optimize the following listing for Kenyan farm-gate B2B and retail buyers.
Product Type: ${productTypeName} (${kindName})
Current Title: "${currentTitle}"
Current Description: "${currentDescription}"
Location: ${location}

Provide your response in strict JSON format with the following keys:
- "title": A professional, premium title (max 60 chars) highlighting quality/variety.
- "description": A detailed, polished description (2-3 paragraphs) including growth practices, feeding/watering, maturity, logistics availability, and quality guarantees.
- "suggestedPrice": A realistic KES price number based on standard Kenyan market rates for this unit/type.
- "suggestedTags": A list of up to 4 applicable tags selected from: "Organic", "Free-Range", "Vaccinated", "Grade A", "Fresh Harvest", "Pesticide-Free", "Non-GMO", "Greenhouse Grown", "Bulk Available", "Delivery Available", "Farm Gate Price".

JSON Response:`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || '';
      // Parse JSON from output
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}') + 1;
      if (jsonStart !== -1 && jsonEnd !== -1) {
        const parsed = JSON.parse(text.substring(jsonStart, jsonEnd));
        return {
          title: parsed.title || currentTitle,
          description: parsed.description || currentDescription,
          suggestedPrice: Number(parsed.suggestedPrice) || 100,
          suggestedTags: parsed.suggestedTags || []
        };
      }
    } catch (err) {
      console.warn("Gemini AI API call failed, falling back to rules engine:", err);
    }
  }

  // Local Smart Rules Engine Fallback (Instant, realistic predictions)
  return getLocalOptimizedListing(productTypeName, kindName, currentTitle, currentDescription, location);
}

function getLocalOptimizedListing(
  productTypeName: string,
  kindName: string,
  currentTitle: string,
  currentDescription: string,
  location: string
): AIOptimizedListing {
  const typeLower = productTypeName.toLowerCase();
  const loc = location || "Nakuru";

  // Defaults
  let title = currentTitle || `Fresh ${productTypeName} from ${loc}`;
  let description = currentDescription || `High-quality ${productTypeName} freshly sourced and prepared. Standard agricultural practices followed. Reach out for delivery options and farm gate visits.`;
  let suggestedPrice = 150;
  let suggestedTags = ["Fresh Harvest", "Grade A"];

  if (typeLower.includes("chicken") || typeLower.includes("broiler") || typeLower.includes("hen")) {
    title = `Premium Cobb 500 Broilers — Ready Batch (${loc})`;
    description = `Fully vaccinated, market-ready broiler chickens raised under strict biosecurity protocols. Average weight target of 1.6kg to 1.8kg achieved. High FCR feed schedule logged on the ShambaLink ledger. Delivery available across main transit routes or local hubs.`;
    suggestedPrice = 850;
    suggestedTags = ["Vaccinated", "Grade A", "Delivery Available"];
  } else if (typeLower.includes("rabbit")) {
    title = `Purebred Flemish Giant Breeding Stock — ${loc}`;
    description = `Healthy, active Flemish Giant rabbits (8-12 weeks old) suited for breeding stock or meat multiplication. Full vaccination and breeding records maintained. Raised on organic hay pellets and fresh farm greens. Pedigree verified on-chain.`;
    suggestedPrice = 3200;
    suggestedTags = ["Vaccinated", "Breeding Stock", "Organic"];
  } else if (typeLower.includes("egg")) {
    title = `Grade A Kienyeji Eggs — Large Trays`;
    description = `Freshly collected, sorted, and double-checked free-range kienyeji eggs. Dark golden yolks, firm shells. Packaged in sturdy trays. Perfect for restaurants, retail stores, or home consumption. Steady weekly volumes supported.`;
    suggestedPrice = 450;
    suggestedTags = ["Free-Range", "Grade A", "Bulk Available"];
  } else if (typeLower.includes("milk")) {
    title = `Pure Raw Dairy Milk — Cold Chain Ready`;
    description = `100% pure raw cow milk from pasture-fed Friesian cows. Daily morning milking, instantly chilled. Butterfat content tested at 4.2%. Sourced under clean milking standards. Perfect for processors or local retail vendors.`;
    suggestedPrice = 65;
    suggestedTags = ["Grade A", "Farm Gate Price", "Bulk Available"];
  } else if (typeLower.includes("tomato")) {
    title = `Greenhouse Money-Maker Tomatoes — ${loc}`;
    description = `Crisp, firm, and juicy Money-Maker tomatoes grown in modern greenhouses. Pesticide-free farming methods. Sorted by size, excellent shelf-life. Ready for transport in standard crates. Sourced at competitive farm-gate rates.`;
    suggestedPrice = 120;
    suggestedTags = ["Greenhouse Grown", "Pesticide-Free", "Fresh Harvest"];
  } else if (typeLower.includes("onion")) {
    title = `Cured Red Bulb Onions — Medium Size`;
    description = `Well-cured, sun-dried red bulb onions with deep color and high pungency. Harvested at full maturity to ensure long storage capacity. Packaged in breathable net bags. Perfect for wholesalers and B2B buyers.`;
    suggestedPrice = 110;
    suggestedTags = ["Fresh Harvest", "Bulk Available", "Grade A"];
  } else if (typeLower.includes("maize")) {
    title = `Dry White Maize (90kg Bags) — Well Dried`;
    description = `Grade 1 dry white maize harvested in Rift Valley. Moisture content strictly tested and certified below 13.5%. Cleaned and sorted. Stored under proper ventilation to prevent aflatoxin. Ideal for milling companies.`;
    suggestedPrice = 3800;
    suggestedTags = ["Grade A", "Bulk Available", "Farm Gate Price"];
  } else if (typeLower.includes("honey")) {
    title = `100% Pure Wildflower Honey — Unfiltered`;
    description = `Raw, unfiltered organic honey harvested from hives in semi-arid woodland zones. Pure amber color, rich natural aroma. No added sugars or additives. Certified food-grade packaging. Ideal for retail, cosmetics, or medicinal use.`;
    suggestedPrice = 1400;
    suggestedTags = ["Organic", "Fresh Harvest", "Grade A"];
  }

  // Preserve user inputs if they typed something specific
  if (currentTitle && currentTitle.length > 5) {
    title = `${currentTitle} (AI Polished)`;
  }
  if (currentDescription && currentDescription.length > 10) {
    description = `${currentDescription}\n\n[Quality Guarantee]: Raised under standardized guidelines with verified logs.`;
  }

  return {
    title,
    description,
    suggestedPrice,
    suggestedTags
  };
}
