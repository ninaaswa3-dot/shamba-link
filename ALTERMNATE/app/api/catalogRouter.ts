import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { listProductTypes } from "./queries/catalog";
import { KIND_VALUES } from "../contracts/catalog";

export const catalogRouter = createRouter({
  productTypes: publicQuery
    .input(z.object({ kind: z.enum(KIND_VALUES).optional() }).optional())
    .query(({ input }) => listProductTypes(input?.kind)),
});
