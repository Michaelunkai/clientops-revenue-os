import { jsonSuccess } from "@/lib/api/response";

export function POST() {
  const configured = Boolean(process.env.NETLIFY_CLIENT_ID && process.env.NETLIFY_CLIENT_SECRET);
  return jsonSuccess({
    provider: "netlify",
    configured,
    action: configured ? "oauth_redirect_ready" : "credential_gate",
    message: configured ? "Netlify OAuth can redirect from this route." : "Add NETLIFY_CLIENT_ID and NETLIFY_CLIENT_SECRET to activate deploy proof sync.",
  });
}
