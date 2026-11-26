import { test, expect } from "@playwright/test";

test("home page shows the discount button and computes a total", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Apply discount" });
  await expect(button).toBeVisible();
  await button.click();
  await expect(page.locator("#result")).toContainText("Total: $");
});
