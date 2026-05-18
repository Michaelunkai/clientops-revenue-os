import { expect, test } from "@playwright/test";

test("dashboard loads and shows operational metrics", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: /revenue command center/i })).toBeVisible();
  await expect(page.getByText("MRR")).toBeVisible();
  await expect(page.getByText("$2,400")).toBeVisible();
});
