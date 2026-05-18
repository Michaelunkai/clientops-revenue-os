import { expect, test } from "@playwright/test";

test("health endpoint and deep links work", async ({ page }) => {
  await page.goto("/api/health");
  await expect(page.locator("body")).toContainText("ClientOps Revenue OS");
  await page.goto("/clients");
  await expect(page.getByRole("heading", { name: /^clients$/i })).toBeVisible();
});
