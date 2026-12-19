const { test, expect } = require("@playwright/test");

test.describe("Settings page", () => {
  test("saves notification preferences and dark mode", async ({ page }) => {
    await page.goto("/settings");

    await expect(
      page.getByRole("heading", { name: "Settings and Privacy" }),
    ).toBeVisible();

    await page.getByRole("checkbox", { name: /Weekly summary/i }).check();
    await page.getByRole("radio", { name: "Dark" }).check();
    await page.getByRole("button", { name: "Save changes" }).click();

    await expect(page.getByRole("status")).toContainText("Settings saved");

    const stored = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("jobops_settings")),
    );
    expect(stored.weekly_summary).toBe(true);
    expect(stored.mode).toBe("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("logs out and redirects to the login page", async ({ page }) => {
    await page.goto("/settings");

    await expect(
      page.getByRole("heading", { name: "Settings and Privacy" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Log out" }).click();

    await expect(page).toHaveURL(/\/login$/);
  });
});
