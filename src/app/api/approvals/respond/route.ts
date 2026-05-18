import { jsonFailure, jsonSuccess } from "@/lib/api/response";
import { approvalResponseSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = approvalResponseSchema.safeParse(body);
  if (!parsed.success) return jsonFailure("VALIDATION_FAILED", parsed.error.issues[0]?.message ?? "Invalid approval response", 400);
  return jsonSuccess({ accepted: true, response: parsed.data, note: "Supabase persistence activates when credentials are configured." });
}
