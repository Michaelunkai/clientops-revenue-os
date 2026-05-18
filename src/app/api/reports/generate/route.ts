import { jsonFailure, jsonSuccess } from "@/lib/api/response";
import { initialWorkspace } from "@/lib/db/demo-workspace";
import { buildReport } from "@/lib/reports/report-builder";
import { reportRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = reportRequestSchema.safeParse(body);
  if (!parsed.success) return jsonFailure("VALIDATION_FAILED", parsed.error.issues[0]?.message ?? "Invalid report request", 400);

  const report = buildReport(initialWorkspace, parsed.data.clientId, parsed.data.period);
  return jsonSuccess({ report, source: "demo_workspace_until_supabase_credentials_are_configured" });
}
