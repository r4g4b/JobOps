const { test, expect } = require("@playwright/test");

test.describe("Profile page", () => {
  test("validates and saves profile changes across reloads", async ({ page }) => {
    await page.goto("/profile");

    await expect(
      page.getByRole("heading", { name: "Career profile" }),
    ).toBeVisible();

    await page.getByLabel("Full name").fill("Mona Hassan");
    await page.getByLabel("Email address").fill("not-an-email");
    await page.getByRole("button", { name: "Save changes" }).click();

    await expect(page.getByText("Enter a valid email address.")).toBeVisible();

    await page.getByLabel("Email address").fill("mona@example.com");
    await page.getByRole("button", { name: "Save changes" }).click();

    await expect(page.getByRole("status")).toContainText("Profile saved");
    await page.reload();
    await expect(page.getByLabel("Full name")).toHaveValue("Mona Hassan");
  });

  test("cancel restores the saved profile", async ({ page }) => {
    await page.goto("/profile");

    const nameInput = page.getByLabel("Full name");
    await expect(nameInput).toBeVisible();
    const originalName = await nameInput.inputValue();

    await nameInput.fill("Unsaved Name");
    await page.getByRole("button", { name: "Cancel" }).click();

    await expect(page.getByLabel("Full name")).toHaveValue(originalName);
  });
});
