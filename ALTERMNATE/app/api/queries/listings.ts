import { and, asc, desc, eq, gte, inArray, like, lte, ne, or, sql } from "drizzle-orm";
import { getDb } from "./connection";
import { listings, listingPhotos, productTypes } from "@db/schema";
import type { Kind, ListingStatus } from "../../contracts/catalog";

export type ListingSort = "newest" | "price_asc" | "price_desc" | "popular";

export interface ListingFilters {
  q?: string;
  kind?: Kind;
  productTypeIds?: number[];
  tag?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  status?: ListingStatus | "all";
  sort?: ListingSort;
  limit?: number;
}

function orderClause(sort: ListingSort) {
  switch (sort) {
    case "price_asc":
      return [asc(listings.price), desc(listings.createdAt)];
    case "price_desc":
      return [desc(listings.price), desc(listings.createdAt)];
    case "popular":
      return [desc(listings.views), desc(listings.createdAt)];
    default:
      return [desc(listings.featured), desc(listings.createdAt)];
  }
}

export async function listListings(filters: ListingFilters) {
  const db = getDb();

  // Resolve which product types are in scope (kind filter and/or explicit ids).
  let typeIds: number[] | undefined;
  if (filters.kind) {
    const rows = await db.query.productTypes.findMany({
      where: eq(productTypes.kind, filters.kind),
      columns: { id: true },
    });
    typeIds = rows.map((r) => r.id);
    if (filters.productTypeIds?.length) {
      typeIds = typeIds.filter((id) => filters.productTypeIds!.includes(id));
    }
    if (typeIds.length === 0) return { items: [], total: 0 };
  } else if (filters.productTypeIds?.length) {
    typeIds = filters.productTypeIds;
  }

  const conditions = [];
  const status = filters.status ?? "active";
  if (status !== "all") conditions.push(eq(listings.status, status));
  if (typeIds) conditions.push(inArray(listings.productTypeId, typeIds));
  if (filters.featured) conditions.push(eq(listings.featured, true));
  if (filters.minPrice != null)
    conditions.push(gte(listings.price, String(filters.minPrice)));
  if (filters.maxPrice != null)
    conditions.push(lte(listings.price, String(filters.maxPrice)));
  if (filters.q) {
    const q = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        like(listings.title, q),
        like(listings.description, q),
        like(listings.location, q),
        like(listings.farmName, q),
      ),
    );
  }

  const where = conditions.length ? and(...conditions) : undefined;

  const rows = await db.query.listings.findMany({
    where,
    with: {
      productType: true,
      photos: { orderBy: [asc(listingPhotos.sortOrder)] },
    },
    orderBy: orderClause(filters.sort ?? "newest"),
  });

  // Tag filtering happens against the JSON column in JS (catalogue scale).
  const tagged = filters.tag
    ? rows.filter((r) => r.tags.includes(filters.tag!))
    : rows;

  const limit = filters.limit ?? 24;
  return { items: tagged.slice(0, limit), total: tagged.length };
}

export async function getListingById(id: number) {
  return getDb().query.listings.findFirst({
    where: eq(listings.id, id),
    with: {
      productType: true,
      photos: { orderBy: [asc(listingPhotos.sortOrder)] },
    },
  });
}

export async function createListing(data: {
  title: string;
  description: string;
  productTypeId: number;
  price: number;
  unit: string;
  quantity: number;
  tags: string[];
  location: string;
  sellerName: string;
  farmName: string;
  sellerPhone: string;
  photos: { url: string; alt?: string }[];
}) {
  const db = getDb();
  return db.transaction(async (tx) => {
    const [{ id }] = await tx
      .insert(listings)
      .values({
        title: data.title,
        description: data.description,
        productTypeId: data.productTypeId,
        price: String(data.price),
        unit: data.unit,
        quantity: data.quantity,
        tags: data.tags,
        location: data.location,
        sellerName: data.sellerName,
        farmName: data.farmName,
        sellerPhone: data.sellerPhone,
      })
      .$returningId();

    await tx.insert(listingPhotos).values(
      data.photos.map((p, i) => ({
        listingId: id,
        url: p.url,
        alt: p.alt ?? "",
        sortOrder: i,
      })),
    );

    return tx.query.listings.findFirst({
      where: eq(listings.id, id),
      with: {
        productType: true,
        photos: { orderBy: [asc(listingPhotos.sortOrder)] },
      },
    });
  });
}

export async function updateListingStatus(id: number, status: ListingStatus) {
  await getDb().update(listings).set({ status }).where(eq(listings.id, id));
  return getListingById(id);
}

export async function deleteListing(id: number) {
  const db = getDb();
  await db.transaction(async (tx) => {
    await tx.delete(listingPhotos).where(eq(listingPhotos.listingId, id));
    await tx.delete(listings).where(eq(listings.id, id));
  });
}

export async function incrementViews(id: number) {
  await getDb()
    .update(listings)
    .set({ views: sql`${listings.views} + 1` })
    .where(eq(listings.id, id));
}

export async function relatedListings(id: number, limit = 4) {
  const db = getDb();
  const current = await db.query.listings.findFirst({
    where: eq(listings.id, id),
    with: { productType: true },
  });
  if (!current) return [];

  const sameKind = await db.query.productTypes.findMany({
    where: eq(productTypes.kind, current.productType.kind),
    columns: { id: true },
  });
  const kindTypeIds = sameKind.map((r) => r.id);

  return db.query.listings.findMany({
    where: and(
      ne(listings.id, id),
      eq(listings.status, "active"),
      inArray(listings.productTypeId, kindTypeIds),
    ),
    with: {
      productType: true,
      photos: { orderBy: [asc(listingPhotos.sortOrder)] },
    },
    orderBy: [desc(listings.views)],
    limit,
  });
}
