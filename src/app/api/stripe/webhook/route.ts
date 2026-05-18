import Stripe from "stripe";
import { jsonFailure, jsonSuccess } from "@/lib/api/response";

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return jsonSuccess({ processed: false, reason: "Stripe webhook credentials are not configured." });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) return jsonFailure("MISSING_SIGNATURE", "Stripe signature is required.", 400);

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const payload = await request.text();

  try {
    const event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET);
    return jsonSuccess({ processed: true, eventType: event.type, note: "Persist subscription state with the Supabase service role when configured." });
  } catch {
    return jsonFailure("INVALID_SIGNATURE", "Webhook signature verification failed.", 400);
  }
}
