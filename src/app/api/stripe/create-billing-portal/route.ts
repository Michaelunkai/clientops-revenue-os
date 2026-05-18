import Stripe from "stripe";
import { jsonFailure, jsonSuccess } from "@/lib/api/response";

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return jsonSuccess({ action: "setup_required", reason: "Stripe secret key is not configured." });
  }

  const { customerId } = (await request.json().catch(() => ({}))) as { customerId?: string };
  if (!customerId) return jsonFailure("CUSTOMER_REQUIRED", "customerId is required to open the billing portal.", 400);

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const siteUrl = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const session = await stripe.billingPortal.sessions.create({ customer: customerId, return_url: `${siteUrl}/settings/billing` });
  return jsonSuccess({ url: session.url });
}
