import { expect, test } from "@playwright/test";

test("user can create a real client in local workspace", async ({ page }) => {
  await page.goto("/clients");
  await page.getByLabel("Client name").fill(`BrightLedger ${Date.now()}`);
  await page.getByLabel("Industry").fill("Finance");
  await page.getByLabel("Main contact").fill("Ari Client");
  await page.getByLabel("Billing email").fill("billing@example.com");
  await page.getByLabel("Monthly retainer").fill("3200");
  await page.getByRole("button", { name: /create real client/i }).click();
  await expect(page.getByText("Client created and saved")).toBeVisible();
  await expect(page.getByText("$3,200")).toBeVisible();
});
