import { describe, expect, it } from "vitest";
import { canStartCheckout } from "@/lib/billing/plans";
import { initialWorkspace } from "@/lib/db/demo-workspace";
import { buildReport, calculateMrr, calculateRevenueAtRisk, clientHealthScore } from "@/lib/reports/report-builder";
import { currency, titleCase } from "@/lib/utils/format";
import { clientSchema } from "@/lib/validation/schemas";

describe("business logic", () => {
  it("calculates MRR from active client retainers", () => {
    expect(calculateMrr(initialWorkspace)).toBe(2400);
  });

  it("calculates client health score with approval pressure", () => {
    expect(clientHealthScore(initialWorkspace.clients[0], initialWorkspace.deliverables)).toBeGreaterThan(70);
  });

  it("builds deterministic report sections from real workspace records", () => {
    const report = buildReport(initialWorkspace, "client_atlas", "May 2026");
    expect(report.executiveSummary).toContain("Atlas Dental Group");
    expect(report.sections.map((section) => section.heading)).toContain("Evidence");
  });

  it("returns Stripe fallback until credentials are configured", () => {
    expect(canStartCheckout("pro", {}).eligible).toBe(false);
  });

  it("formats user-facing values", () => {
    expect(currency(2400)).toBe("$2,400");
    expect(titleCase("needs_approval")).toBe("Needs Approval");
  });

  it("validates client input", () => {
    const parsed = clientSchema.safeParse({
      name: "Real Client",
      industry: "B2B",
      contactName: "Maya",
      billingEmail: "maya@example.com",
      monthlyRetainer: 5000,
    });
    expect(parsed.success).toBe(true);
  });

  it("reports zero at-risk revenue for stable seed workspace", () => {
    expect(calculateRevenueAtRisk(initialWorkspace)).toBe(0);
  });
});
