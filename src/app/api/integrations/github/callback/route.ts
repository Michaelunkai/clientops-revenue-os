import { jsonSuccess } from "@/lib/api/response";

export function GET() {
  return jsonSuccess({ provider: "github", status: "callback_ready", note: "Exchange OAuth code server-side when credentials are configured." });
}
