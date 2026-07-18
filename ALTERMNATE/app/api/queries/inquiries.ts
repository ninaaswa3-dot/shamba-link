import { desc, eq } from "drizzle-orm";
import { getDb } from "./connection";
import { inquiries } from "@db/schema";
import type { InquiryStatus } from "../../contracts/catalog";

export async function createInquiry(data: {
  listingId: number;
  buyerName: string;
  contact: string;
  message: string;
  quantity: number;
}) {
  const db = getDb();
  const [{ id }] = await db.insert(inquiries).values(data).$returningId();
  return db.query.inquiries.findFirst({ where: eq(inquiries.id, id) });
}

export async function listInquiries() {
  return getDb().query.inquiries.findMany({
    with: {
      listing: {
        columns: { id: true, title: true, unit: true, price: true, status: true },
      },
    },
    orderBy: [desc(inquiries.createdAt)],
  });
}

export async function updateInquiryStatus(id: number, status: InquiryStatus) {
  await getDb().update(inquiries).set({ status }).where(eq(inquiries.id, id));
  return getDb().query.inquiries.findFirst({ where: eq(inquiries.id, id) });
}
