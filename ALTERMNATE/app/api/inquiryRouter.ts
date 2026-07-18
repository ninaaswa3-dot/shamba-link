import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import { createInquiry, listInquiries, updateInquiryStatus } from "./queries/inquiries";
import { INQUIRY_STATUSES } from "../contracts/catalog";

export const inquiryRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        listingId: z.number().int().positive(),
        buyerName: z.string().trim().min(2, "Tell the seller your name").max(120),
        contact: z.string().trim().min(7, "Add a phone number or email").max(160),
        message: z.string().trim().min(5, "Write a short message").max(2000),
        quantity: z.number().int().min(1).max(1_000_000),
      }),
    )
    .mutation(async ({ input }) => {
      const inquiry = await createInquiry(input);
      if (!inquiry) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      return inquiry;
    }),

  list: publicQuery.query(() => listInquiries()),

  updateStatus: publicQuery
    .input(
      z.object({
        id: z.number().int().positive(),
        status: z.enum(INQUIRY_STATUSES),
      }),
    )
    .mutation(async ({ input }) => {
      const inquiry = await updateInquiryStatus(input.id, input.status);
      if (!inquiry) throw new TRPCError({ code: "NOT_FOUND" });
      return inquiry;
    }),
});
