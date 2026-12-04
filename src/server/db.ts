import { PrismaClient } from "@prisma/client";

const runtime = globalThis as typeof globalThis & { repairDb?: PrismaClient };
export const db = runtime.repairDb ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") runtime.repairDb = db;
