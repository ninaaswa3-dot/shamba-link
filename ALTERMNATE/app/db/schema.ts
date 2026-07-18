import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  longtext,
  timestamp,
  bigint,
  int,
  boolean,
  decimal,
  json,
  index,
} from "drizzle-orm/mysql-core";
import { KIND_VALUES, LISTING_STATUSES, INQUIRY_STATUSES } from "../contracts/catalog";

/**
 * Product type catalog — the "selector" a farmer picks from when listing
 * produce (e.g. Rabbit, Broiler Chicken, Tomato, Eggs). Every type maps to
 * exactly one produce `kind`, which is what generates the marketplace tag
 * (Animal / Animal Product / Vegetable / Fruit / Grain / Herb & Spice / Farm Supply).
 */
export const productTypes = mysqlTable(
  "product_types",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    slug: varchar("slug", { length: 140 }).notNull().unique(),
    kind: mysqlEnum("kind", KIND_VALUES).notNull(),
    defaultUnit: varchar("defaultUnit", { length: 24 }).notNull().default("piece"),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
  },
  (t) => ({
    kindIdx: index("pt_kind_idx").on(t.kind),
  }),
);

export const listings = mysqlTable(
  "listings",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 180 }).notNull(),
    description: text("description").notNull(),
    productTypeId: bigint("productTypeId", { mode: "number", unsigned: true }).notNull(),
    price: decimal("price", { precision: 12, scale: 2 }).notNull(),
    unit: varchar("unit", { length: 24 }).notNull().default("piece"),
    quantity: int("quantity").notNull().default(1),
    tags: json("tags").$type<string[]>().notNull(),
    location: varchar("location", { length: 160 }).notNull(),
    sellerName: varchar("sellerName", { length: 120 }).notNull(),
    farmName: varchar("farmName", { length: 160 }).notNull(),
    sellerPhone: varchar("sellerPhone", { length: 40 }).notNull(),
    status: mysqlEnum("status", LISTING_STATUSES).notNull().default("active"),
    featured: boolean("featured").notNull().default(false),
    views: int("views").notNull().default(0),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
    updatedAt: timestamp("updatedAt").notNull().defaultNow().onUpdateNow(),
  },
  (t) => ({
    typeIdx: index("listing_type_idx").on(t.productTypeId),
    statusIdx: index("listing_status_idx").on(t.status),
    featuredIdx: index("listing_featured_idx").on(t.featured),
  }),
);

/** A listing can carry up to MAX_PHOTOS photos; the lowest sortOrder is the cover. */
export const listingPhotos = mysqlTable(
  "listing_photos",
  {
    id: serial("id").primaryKey(),
    listingId: bigint("listingId", { mode: "number", unsigned: true }).notNull(),
    url: longtext("url").notNull(),
    alt: varchar("alt", { length: 200 }).notNull().default(""),
    sortOrder: int("sortOrder").notNull().default(0),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
  },
  (t) => ({
    listingIdx: index("photo_listing_idx").on(t.listingId),
  }),
);

export const inquiries = mysqlTable(
  "inquiries",
  {
    id: serial("id").primaryKey(),
    listingId: bigint("listingId", { mode: "number", unsigned: true }).notNull(),
    buyerName: varchar("buyerName", { length: 120 }).notNull(),
    contact: varchar("contact", { length: 160 }).notNull(),
    message: text("message").notNull(),
    quantity: int("quantity").notNull().default(1),
    status: mysqlEnum("status", INQUIRY_STATUSES).notNull().default("new"),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
  },
  (t) => ({
    listingIdx: index("inq_listing_idx").on(t.listingId),
  }),
);

export type ProductType = typeof productTypes.$inferSelect;
export type Listing = typeof listings.$inferSelect;
export type ListingPhoto = typeof listingPhotos.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
