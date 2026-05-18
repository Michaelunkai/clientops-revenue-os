import { jsonSuccess } from "@/lib/api/response";
import { hasSupabaseConfig } from "@/lib/db/supabase";

export function GET() {
  return jsonSuccess({
    app: "ClientOps Revenue OS",
    version: "0.1.0",
    env: process.env.APP_ENV ?? "local",
    timestamp: new Date().toISOString(),
    supabaseConfigured: hasSupabaseConfig(),
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PRICE_PRO_MONTHLY),
    githubConfigured: Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET),
    netlifyConfigured: Boolean(process.env.NETLIFY_CLIENT_ID && process.env.NETLIFY_CLIENT_SECRET),
  });
}
