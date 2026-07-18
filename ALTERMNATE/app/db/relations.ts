import { relations } from "drizzle-orm";
import { productTypes, listings, listingPhotos, inquiries } from "./schema";

export const productTypesRelations = relations(productTypes, ({ many }) => ({
  listings: many(listings),
}));

export const listingsRelations = relations(listings, ({ one, many }) => ({
  productType: one(productTypes, {
    fields: [listings.productTypeId],
    references: [productTypes.id],
  }),
  photos: many(listingPhotos),
  inquiries: many(inquiries),
}));

export const listingPhotosRelations = relations(listingPhotos, ({ one }) => ({
  listing: one(listings, {
    fields: [listingPhotos.listingId],
    references: [listings.id],
  }),
}));

export const inquiriesRelations = relations(inquiries, ({ one }) => ({
  listing: one(listings, {
    fields: [inquiries.listingId],
    references: [listings.id],
  }),
}));
