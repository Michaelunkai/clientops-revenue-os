import { expect, test } from "@playwright/test";

test("signup flows into onboarding workspace", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /start free/i }).first().click();
  await expect(page.getByRole("heading", { name: /create your clientops workspace/i })).toBeVisible();
  await page.getByRole("link", { name: /continue to workspace/i }).click();
  await expect(page.getByRole("heading", { name: /launch checklist/i })).toBeVisible();
});
