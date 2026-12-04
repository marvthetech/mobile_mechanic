import { requestSchema } from "@/lib/contracts";
import { saveRequest, SubmissionConflict } from "@/server/requests";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Send a JSON request." }, { status: 415 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Check the service and contact details." }, { status: 422 });
  try {
    const result = await saveRequest(parsed.data);
    return Response.json(result.receipt, { status: result.created ? 201 : 200 });
  } catch (error) {
    if (error instanceof SubmissionConflict) {
      return Response.json({ error: "This submission ID already belongs to a different request." }, { status: 409 });
    }
    console.error("Repair request persistence failed", { category: error instanceof Error ? error.name : "Unknown" });
    return Response.json({ error: "Unable to save your request. Please try again." }, { status: 503 });
  }
}
