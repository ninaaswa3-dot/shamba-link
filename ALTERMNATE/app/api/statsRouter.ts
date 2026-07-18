import { createRouter, publicQuery } from "./middleware";
import { getKindCounts, getOverview } from "./queries/stats";

export const statsRouter = createRouter({
  overview: publicQuery.query(() => getOverview()),
  kindCounts: publicQuery.query(() => getKindCounts()),
});
