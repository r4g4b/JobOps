const { test, expect } = require("@playwright/test");

test.describe("Registration page", () => {
  test("shows validation errors for an empty form", async ({ page }) => {
    await page.goto("/register");

    await page.getByRole("button", { name: "Create Account" }).click();

    await expect(page.getByText("Full name is required.")).toBeVisible();
    await expect(page.getByText("Email address is required.")).toBeVisible();
    await expect(page.getByText("Password is required.")).toBeVisible();
  });

  test("registers a new user and stores the account", async ({ page }) => {
    await page.goto("/register");

    await page.getByLabel("Full Name").fill("Sara Ali");
    await page.getByLabel("Email Address").fill("sara@example.com");
    await page.getByLabel("Password", { exact: true }).fill("password123");
    await page.getByLabel("Confirm Password").fill("password123");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Create Account" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);

    const users = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("jobops_users")),
    );
    expect(users).toHaveLength(1);
    expect(users[0].email).toBe("sara@example.com");
  });
});
