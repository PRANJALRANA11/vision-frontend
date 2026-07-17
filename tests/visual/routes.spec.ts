import { expect, test } from "@playwright/test";

test.describe("visual regression", () => {
  test("landing page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Vision AI" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Get Started" })).toBeVisible();

    await expect(page).toHaveScreenshot("landing-page.png");
  });

  test("dashboard stream page", async ({ page }) => {
    await page.goto("/dash");
    await expect(page.getByRole("heading", { name: "Live Transcript" })).toBeVisible();
    await expect(page.getByText("Waiting for video stream...")).toBeVisible();

    await expect(page).toHaveScreenshot("dashboard-stream.png");
  });
});
