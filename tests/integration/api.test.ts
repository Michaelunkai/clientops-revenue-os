import { describe, expect, it } from "vitest";
import { GET as health } from "@/app/api/health/route";
import { POST as checkout } from "@/app/api/stripe/create-checkout-session/route";
import { POST as report } from "@/app/api/reports/generate/route";

describe("api routes", () => {
  it("returns safe health status", async () => {
    const response = await health();
    const json = await response.json();
    expect(json.ok).toBe(true);
    expect(json.data.app).toBe("ClientOps Revenue OS");
    expect(json.data).not.toHaveProperty("secrets");
  });

  it("returns checkout fallback without Stripe credentials", async () => {
    const response = await checkout(
      new Request("http://localhost/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ tier: "pro", email: "buyer@example.com" }),
      }),
    );
    const json = await response.json();
    expect(json.ok).toBe(true);
    expect(json.data.action).toBe("lead_capture_fallback");
  });

  it("generates a report payload", async () => {
    const response = await report(
      new Request("http://localhost/api/reports/generate", {
        method: "POST",
        body: JSON.stringify({ clientId: "client_atlas", period: "May 2026" }),
      }),
    );
    const json = await response.json();
    expect(json.ok).toBe(true);
    expect(json.data.report.title).toContain("Atlas Dental Group");
  });
});
