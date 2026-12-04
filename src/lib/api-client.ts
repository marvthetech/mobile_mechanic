import { problemSchema, receiptSchema, requestSchema, type Receipt, type RepairRequestInput } from "./contracts";

export interface RepairApi {
  createRequest(input: RepairRequestInput): Promise<Receipt>;
}

export const repairApi: RepairApi = {
  async createRequest(input) {
    const response = await fetch("/api/v1/repair-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestSchema.parse(input))
    });
    const body: unknown = await response.json();
    if (!response.ok) {
      const problem = problemSchema.safeParse(body);
      throw new Error(problem.success ? problem.data.error : "Unable to submit your request.");
    }
    return receiptSchema.parse(body);
  }
};
