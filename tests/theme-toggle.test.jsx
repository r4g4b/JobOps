import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "../frontend/app/src/components/ThemeToggle";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});

test("toggles between light and dark mode", async () => {
  const user = userEvent.setup();
  render(<ThemeToggle />);

  await user.click(
    screen.getByRole("button", { name: "Switch to dark mode" }),
  );

  expect(document.documentElement).toHaveClass("dark");
  expect(JSON.parse(localStorage.getItem("jobops_settings")).mode).toBe("dark");
  expect(
    screen.getByRole("button", { name: "Switch to light mode" }),
  ).toBeInTheDocument();
});
