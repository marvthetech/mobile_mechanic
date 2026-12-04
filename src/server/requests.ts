import { Prisma } from "@prisma/client";
import type { Receipt, RepairRequestInput } from "@/lib/contracts";
import { db } from "./db";

export class SubmissionConflict extends Error {}

export async function saveRequest(input: RepairRequestInput): Promise<{ receipt: Receipt; created: boolean }> {
  try {
    const row = await db.repairRequest.create({ data: input, select: { id: true, createdAt: true } });
    return { receipt: { id: row.id, createdAt: row.createdAt.toISOString() }, created: true };
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
    const row = await db.repairRequest.findUniqueOrThrow({ where: { submissionId: input.submissionId } });
    const fields = ["fullName", "email", "city", "service", "vehicle"] as const;
    if (fields.some(key => row[key] !== input[key])) throw new SubmissionConflict();
    return { receipt: { id: row.id, createdAt: row.createdAt.toISOString() }, created: false };
  }
}
