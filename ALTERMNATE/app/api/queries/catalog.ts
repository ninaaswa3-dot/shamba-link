import { asc } from "drizzle-orm";
import { getDb } from "./connection";
import { productTypes } from "@db/schema";
import type { Kind } from "../../contracts/catalog";

export async function listProductTypes(kind?: Kind) {
  const db = getDb();
  if (kind) {
    return db.query.productTypes.findMany({
      where: (pt, { eq }) => eq(pt.kind, kind),
      orderBy: [asc(productTypes.name)],
    });
  }
  return db.query.productTypes.findMany({
    orderBy: [asc(productTypes.kind), asc(productTypes.name)],
  });
}
