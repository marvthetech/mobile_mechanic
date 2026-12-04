import { z } from "zod";
import { serviceCodes } from "./catalog";

export const requestSchema = z.strictObject({
  submissionId: z.uuid(),
  service: z.enum(serviceCodes),
  fullName: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  vehicle: z.string().trim().min(1).max(120),
  city: z.string().trim().min(1).max(100)
});
export const receiptSchema = z.object({ id: z.uuid(), createdAt: z.iso.datetime() });
export const problemSchema = z.object({ error: z.string() });

export type RepairRequestInput = z.infer<typeof requestSchema>;
export type Receipt = z.infer<typeof receiptSchema>;
