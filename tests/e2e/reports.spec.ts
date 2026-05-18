import { expect, test } from "@playwright/test";

test("user can generate and publish a report", async ({ page }) => {
  await page.goto("/reports");
  await page.getByRole("button", { name: /generate report/i }).click();
  await expect(page.getByText("Report generated from current client records")).toBeVisible();
  await page.getByRole("button", { name: /publish to portal/i }).first().click();
  await expect(page.getByText("Report published to the client portal")).toBeVisible();
});
