import { jsonSuccess } from "@/lib/api/response";

export function POST() {
  return jsonSuccess({
    provider: "netlify",
    synced: false,
    reason: "Netlify credential gate is implemented. Add OAuth credentials to sync sites, deploys, URLs, status, and commit metadata.",
  });
}
