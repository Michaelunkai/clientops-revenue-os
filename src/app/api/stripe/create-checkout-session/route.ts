import Stripe from "stripe";
import { jsonFailure, jsonSuccess } from "@/lib/api/response";
import { canStartCheckout } from "@/lib/billing/plans";
import { checkoutSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const body = contentType.includes("application/json")
    ? await request.json()
    : Object.fromEntries((await request.formData()).entries());
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return jsonFailure("VALIDATION_FAILED", parsed.error.issues[0]?.message ?? "Invalid checkout request", 400);

  const eligibility = canStartCheckout(parsed.data.tier);
  if (!eligibility.eligible) {
    return jsonSuccess({
      action: "lead_capture_fallback",
      reason: eligibility.reason,
      message: "Stripe credentials are not configured. Use .env.local to enable real Checkout.",
    });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const price = parsed.data.tier === "pro" ? process.env.STRIPE_PRICE_PRO_MONTHLY! : process.env.STRIPE_PRICE_AGENCY_MONTHLY!;
  const siteUrl = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: parsed.data.email,
    line_items: [{ price, quantity: 1 }],
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/cancel`,
    allow_promotion_codes: true,
  });

  return jsonSuccess({ action: "redirect", url: session.url });
}
