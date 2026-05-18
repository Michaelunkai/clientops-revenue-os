import { expect, test } from "@playwright/test";

test("approval center can approve a request", async ({ page }) => {
  await page.goto("/approvals");
  await expect(page.getByRole("heading", { name: /approval center/i })).toBeVisible();
  await page.getByRole("button", { name: /^approve$/i }).first().click();
  await expect(page.getByText("Approval marked approved")).toBeVisible();
});
