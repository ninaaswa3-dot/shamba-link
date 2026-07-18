import { createRouter, publicQuery } from "./middleware";
import { catalogRouter } from "./catalogRouter";
import { listingRouter } from "./listingRouter";
import { inquiryRouter } from "./inquiryRouter";
import { statsRouter } from "./statsRouter";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  catalog: catalogRouter,
  listings: listingRouter,
  inquiries: inquiryRouter,
  stats: statsRouter,
});

export type AppRouter = typeof appRouter;
