import { jsonSuccess } from "@/lib/api/response";

export function POST() {
  const configured = Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
  return jsonSuccess({
    provider: "github",
    configured,
    action: configured ? "oauth_redirect_ready" : "credential_gate",
    message: configured ? "GitHub OAuth can redirect from this route." : "Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to activate GitHub sync.",
  });
}
