export type PlanTier = "free" | "pro" | "agency" | "enterprise";

export type Plan = {
  tier: PlanTier;
  name: string;
  price: string;
  description: string;
  cta: string;
  limits: { clients: number | "unlimited"; users: number | "unlimited"; reportsPerMonth: number | "unlimited" };
  features: string[];
};

export const plans: Plan[] = [
  {
    tier: "free",
    name: "Free",
    price: "$0",
    description: "Start with one real client workspace and prove the operating model.",
    cta: "Start free",
    limits: { clients: 1, users: 1, reportsPerMonth: 2 },
    features: ["1 client", "5 deliverables", "Manual evidence", "Basic client portal"],
  },
  {
    tier: "pro",
    name: "Pro",
    price: "$29/mo",
    description: "For solo consultants running retainers with proof, reports, and billing.",
    cta: "Upgrade to Pro",
    limits: { clients: 10, users: 3, reportsPerMonth: "unlimited" },
    features: ["10 clients", "Stripe billing sync", "GitHub evidence", "Netlify deploy proof", "Client approvals"],
  },
  {
    tier: "agency",
    name: "Agency",
    price: "$99/mo",
    description: "For teams that need unlimited client operations, audit history, and advanced reporting.",
    cta: "Upgrade to Agency",
    limits: { clients: "unlimited", users: 15, reportsPerMonth: "unlimited" },
    features: ["Unlimited clients", "Team roles", "Advanced approval center", "Revenue risk dashboard", "Sync history"],
  },
  {
    tier: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "For organizations that need SSO-ready structure, custom support, and export controls.",
    cta: "Contact sales",
    limits: { clients: "unlimited", users: "unlimited", reportsPerMonth: "unlimited" },
    features: ["Custom onboarding", "Advanced audit/export", "Custom integrations", "Priority support"],
  },
];

export function getPlan(tier: PlanTier) {
  return plans.find((plan) => plan.tier === tier) ?? plans[0];
}

export function canStartCheckout(tier: PlanTier, env: Record<string, string | undefined> = process.env) {
  if (tier !== "pro" && tier !== "agency") {
    return { eligible: false, reason: "Only Pro and Agency use self-serve Stripe checkout." };
  }

  const priceKey = tier === "pro" ? "STRIPE_PRICE_PRO_MONTHLY" : "STRIPE_PRICE_AGENCY_MONTHLY";
  if (!env.STRIPE_SECRET_KEY || !env[priceKey]) {
    return { eligible: false, reason: "Stripe is not configured yet. Capture the lead and show setup guidance." };
  }

  return { eligible: true, reason: "Stripe checkout is configured." };
}
