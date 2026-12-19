import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Profile from "../frontend/app/src/pages/Profile";

const originalFetch = global.fetch;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  global.fetch = originalFetch;
});

test("loads profile data from the API when nothing is stored locally", async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          id: 1,
          fullName: "Remote User",
          email: "remote@example.com",
          currentRole: "Engineer",
          location: "Cairo",
          portfolio: "",
          linkedin: "",
          targetRole: "",
          arrangement: "remote",
          publicProfile: false,
          jobTitle: "",
          company: "",
          workStart: "",
          workEnd: "",
          workDescription: "",
          school: "",
          degree: "",
          fieldOfStudy: "",
          graduationYear: "",
        }),
    }),
  );

  render(<Profile />);

  expect(await screen.findByLabelText("Full name")).toHaveValue("Remote User");
  expect(screen.getByLabelText("Email address")).toHaveValue("remote@example.com");
});

test("shows validation errors for empty name and invalid email", async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  render(<Profile />);

  const nameInput = await screen.findByLabelText("Full name");
  const emailInput = screen.getByLabelText("Email address");

  await user.clear(nameInput);
  await user.clear(emailInput);
  await user.type(emailInput, "not-an-email");
  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(screen.getByText("Full name is required.")).toBeInTheDocument();
  expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
});

test("saves profile changes locally and through the API", async () => {
  const fetchMock = jest.fn((url, options = {}) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(options.body ? JSON.parse(options.body) : { id: 1 }),
    }),
  );
  global.fetch = fetchMock;
  const user = userEvent.setup();
  render(<Profile />);

  const nameInput = await screen.findByLabelText("Full name");
  await user.clear(nameInput);
  await user.type(nameInput, "Mona Hassan");
  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(await screen.findByText("Profile saved.")).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("jobops_profile")).fullName).toBe(
    "Mona Hassan",
  );

  const putCall = fetchMock.mock.calls.find(
    (call) => call[1]?.method === "PUT",
  );
  expect(putCall[0]).toBe("/api/profiles/1");
});

test("keeps local changes when the API save fails", async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  render(<Profile />);

  const nameInput = await screen.findByLabelText("Full name");
  await user.clear(nameInput);
  await user.type(nameInput, "Local User");
  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(
    await screen.findByText("Profile saved on this device."),
  ).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("jobops_profile")).fullName).toBe(
    "Local User",
  );
});

test("cancel restores the last saved profile", async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
  const user = userEvent.setup();
  render(<Profile />);

  const nameInput = await screen.findByLabelText("Full name");
  const originalName = nameInput.value;

  await user.clear(nameInput);
  await user.type(nameInput, "Unsaved Name");
  await user.click(screen.getByRole("button", { name: "Cancel" }));

  expect(screen.getByLabelText("Full name")).toHaveValue(originalName);
});
