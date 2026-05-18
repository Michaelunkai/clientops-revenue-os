import { expect, test } from "@playwright/test";

test("user can create deliverable and attach evidence", async ({ page }) => {
  await page.goto("/deliverables");
  await page.getByLabel("Deliverable title").fill("Revenue report automation");
  await page.getByLabel("Client-visible summary").fill("Build a report flow that proves delivered retainer value.");
  await page.getByLabel("Due date").fill("2026-06-01");
  await page.getByLabel("Value estimate").fill("1400");
  await page.getByRole("button", { name: /create deliverable/i }).click();
  await expect(page.getByText("Deliverable created")).toBeVisible();
  await page.getByRole("button", { name: /add evidence/i }).first().click();
  await expect(page.getByText("Evidence attached")).toBeVisible();
});
