import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import {
  createListing,
  deleteListing,
  getListingById,
  incrementViews,
  listListings,
  relatedListings,
  updateListingStatus,
} from "./queries/listings";
import { KIND_VALUES, LISTING_STATUSES, MAX_PHOTOS, UNITS } from "../contracts/catalog";

const sortEnum = z.enum(["newest", "price_asc", "price_desc", "popular"]);

export const listingRouter = createRouter({
  list: publicQuery
    .input(
      z
        .object({
          q: z.string().trim().max(120).optional(),
          kind: z.enum(KIND_VALUES).optional(),
          productTypeIds: z.array(z.number().int().positive()).max(20).optional(),
          tag: z.string().trim().max(40).optional(),
          minPrice: z.number().min(0).optional(),
          maxPrice: z.number().min(0).optional(),
          featured: z.boolean().optional(),
          status: z.enum([...LISTING_STATUSES, "all"]).optional(),
          sort: sortEnum.optional(),
          limit: z.number().int().min(1).max(100).optional(),
        })
        .optional(),
    )
    .query(({ input }) => listListings(input ?? {})),

  byId: publicQuery
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ input }) => {
      const listing = await getListingById(input.id);
      if (!listing) throw new TRPCError({ code: "NOT_FOUND", message: "Listing not found" });
      return listing;
    }),

  related: publicQuery
    .input(z.object({ id: z.number().int().positive() }))
    .query(({ input }) => relatedListings(input.id)),

  create: publicQuery
    .input(
      z.object({
        title: z.string().trim().min(4, "Give your listing a clear title").max(180),
        description: z.string().trim().min(20, "Describe your produce in at least 20 characters").max(4000),
        productTypeId: z.number().int().positive(),
        price: z.number().positive("Price must be greater than zero").max(100_000_000),
        unit: z.enum(UNITS),
        quantity: z.number().int().min(1).max(1_000_000),
        tags: z.array(z.string().trim().min(1).max(40)).max(10),
        location: z.string().trim().min(2).max(160),
        sellerName: z.string().trim().min(2).max(120),
        farmName: z.string().trim().min(2).max(160),
        sellerPhone: z.string().trim().min(7).max(40),
        photos: z
          .array(z.object({ url: z.string().min(1), alt: z.string().max(200).optional() }))
          .min(1, "Add at least one photo")
          .max(MAX_PHOTOS),
      }),
    )
    .mutation(async ({ input }) => {
      const listing = await createListing(input);
      if (!listing) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      return listing;
    }),

  updateStatus: publicQuery
    .input(
      z.object({
        id: z.number().int().positive(),
        status: z.enum(LISTING_STATUSES),
      }),
    )
    .mutation(async ({ input }) => {
      const listing = await updateListingStatus(input.id, input.status);
      if (!listing) throw new TRPCError({ code: "NOT_FOUND" });
      return listing;
    }),

  remove: publicQuery
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      await deleteListing(input.id);
      return { ok: true };
    }),

  view: publicQuery
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(({ input }) => incrementViews(input.id)),
});
