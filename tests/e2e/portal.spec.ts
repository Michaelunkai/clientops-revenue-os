import { expect, test } from "@playwright/test";

test("client portal and approval route load", async ({ page }) => {
  await page.goto("/portal/atlas-dental-group");
  await expect(page.getByRole("heading", { name: /atlas dental group/i })).toBeVisible();
  await page.getByRole("link", { name: /respond/i }).first().click();
  await expect(page.getByRole("button", { name: /approve delivery/i })).toBeVisible();
});
