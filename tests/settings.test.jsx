import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Settings from "../frontend/app/src/pages/Settings";

const originalFetch = global.fetch;

function renderSettings() {
  return render(
    <MemoryRouter initialEntries={["/settings"]}>
      <Routes>
        <Route path="/settings" element={<Settings />} />
        <Route path="/login" element={<p>Login page</p>} />
        <Route path="/register" element={<p>Register page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

test("saves notification preferences and theme mode", async () => {
  const fetchMock = jest.fn((url, options = {}) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(options.body ? JSON.parse(options.body) : { id: 1 }),
    }),
  );
  global.fetch = fetchMock;
  const user = userEvent.setup();
  renderSettings();

  const weekly = await screen.findByRole("checkbox", {
    name: /Weekly summary/i,
  });
  await user.click(weekly);
  await user.click(screen.getByLabelText("Dark"));
  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(await screen.findByText("Settings saved.")).toBeInTheDocument();
  const stored = JSON.parse(localStorage.getItem("jobops_settings"));
  expect(stored.weekly_summary).toBe(true);
  expect(stored.mode).toBe("dark");
  expect(document.documentElement).toHaveClass("dark");
  expect(fetchMock.mock.calls.some((call) => call[1]?.method === "PUT")).toBe(
    true,
  );
});

test("saves settings locally when the API is unavailable", async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  renderSettings();

  const weekly = await screen.findByRole("checkbox", {
    name: /Weekly summary/i,
  });
  await user.click(weekly);
  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(
    await screen.findByText("Settings saved on this device."),
  ).toBeInTheDocument();
  expect(
    JSON.parse(localStorage.getItem("jobops_settings")).weekly_summary,
  ).toBe(true);
});

test("cancel restores the saved settings", async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ id: 1 }),
    }),
  );
  const user = userEvent.setup();
  renderSettings();

  const weekly = await screen.findByRole("checkbox", {
    name: /Weekly summary/i,
  });
  expect(weekly).not.toBeChecked();
  await user.click(weekly);
  expect(weekly).toBeChecked();
  await user.click(screen.getByRole("button", { name: "Cancel" }));

  expect(
    screen.getByRole("checkbox", { name: /Weekly summary/i }),
  ).not.toBeChecked();
});

test("logs out and redirects to login", async () => {
  localStorage.setItem(
    "jobops_user",
    JSON.stringify({ name: "Sara", email: "sara@example.com" }),
  );
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  renderSettings();

  await screen.findByRole("heading", { name: "Settings and Privacy" });
  expect(screen.getByText("sara@example.com")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Log out" }));

  expect(screen.getByText("Login page")).toBeInTheDocument();
  expect(localStorage.getItem("jobops_user")).toBeNull();
});

test("deletes the account after confirmation", async () => {
  localStorage.setItem(
    "jobops_user",
    JSON.stringify({ name: "Sara", email: "sara@example.com" }),
  );
  localStorage.setItem(
    "jobops_profile",
    JSON.stringify({ fullName: "Sara" }),
  );
  jest.spyOn(window, "confirm").mockReturnValue(true);
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  renderSettings();

  await screen.findByRole("heading", { name: "Settings and Privacy" });
  await user.click(screen.getByRole("button", { name: "Delete my account" }));

  expect(window.confirm).toHaveBeenCalled();
  expect(screen.getByText("Register page")).toBeInTheDocument();
  expect(localStorage.getItem("jobops_user")).toBeNull();
  expect(localStorage.getItem("jobops_profile")).toBeNull();
});
