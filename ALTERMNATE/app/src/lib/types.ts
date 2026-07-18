import type { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "../../api/router";

export type RouterOutputs = inferRouterOutputs<AppRouter>;

export type ListingSummary = RouterOutputs["listings"]["list"]["items"][number];
export type ListingDetailData = RouterOutputs["listings"]["byId"];
export type ProductTypeDto = RouterOutputs["catalog"]["productTypes"][number];
export type InquiryDto = RouterOutputs["inquiries"]["list"][number];
export type OverviewStats = RouterOutputs["stats"]["overview"];
export type KindCount = RouterOutputs["stats"]["kindCounts"][number];
