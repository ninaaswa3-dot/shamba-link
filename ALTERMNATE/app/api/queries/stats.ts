import { count, eq, sum } from "drizzle-orm";
import { getDb } from "./connection";
import { inquiries, listings, productTypes } from "@db/schema";

export async function getOverview() {
  const db = getDb();

  const [listingCounts] = await db
    .select({ total: count() })
    .from(listings);
  const [activeCounts] = await db
    .select({ total: count() })
    .from(listings)
    .where(eq(listings.status, "active"));
  const [viewCounts] = await db
    .select({ total: sum(listings.views) })
    .from(listings);
  const [inquiryCounts] = await db
    .select({ total: count() })
    .from(inquiries);
  const [newInquiryCounts] = await db
    .select({ total: count() })
    .from(inquiries)
    .where(eq(inquiries.status, "new"));
  const [typeCounts] = await db
    .select({ total: count() })
    .from(productTypes);

  return {
    totalListings: listingCounts?.total ?? 0,
    activeListings: activeCounts?.total ?? 0,
    totalViews: Number(viewCounts?.total ?? 0),
    totalInquiries: inquiryCounts?.total ?? 0,
    newInquiries: newInquiryCounts?.total ?? 0,
    productTypes: typeCounts?.total ?? 0,
  };
}

/** Listing counts per produce kind — powers the landing-page category tiles. */
export async function getKindCounts() {
  const db = getDb();
  const rows = await db
    .select({ kind: productTypes.kind, total: count() })
    .from(listings)
    .innerJoin(productTypes, eq(listings.productTypeId, productTypes.id))
    .where(eq(listings.status, "active"))
    .groupBy(productTypes.kind);
  return rows;
}
