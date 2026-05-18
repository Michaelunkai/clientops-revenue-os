import { expect, test } from "@playwright/test";

test("pricing page exposes Stripe fallback path", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { name: /pay when clientops/i })).toBeVisible();
  const response = await page.request.post("/api/stripe/create-checkout-session", { data: { tier: "pro", email: "buyer@example.com" } });
  const json = await response.json();
  expect(json.ok).toBe(true);
  expect(json.data.action).toBe("lead_capture_fallback");
});
