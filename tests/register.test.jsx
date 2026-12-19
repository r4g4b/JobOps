import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Register from "../frontend/app/src/pages/Register";
import { registerUser } from "../frontend/app/src/services/auth";

function renderRegister() {
  return render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

test("shows validation errors for an empty form", async () => {
  const user = userEvent.setup();
  renderRegister();

  await user.click(screen.getByRole("button", { name: "Create Account" }));

  expect(screen.getByText("Full name is required.")).toBeInTheDocument();
  expect(screen.getByText("Email address is required.")).toBeInTheDocument();
  expect(screen.getByText("Password is required.")).toBeInTheDocument();
  expect(screen.getByText("Please confirm your password.")).toBeInTheDocument();
  expect(
    screen.getByText("Please accept the Terms of Service and Privacy Policy."),
  ).toBeInTheDocument();
});

test("shows errors for invalid email, short password, and mismatch", async () => {
  const user = userEvent.setup();
  renderRegister();

  await user.type(screen.getByLabelText("Full Name"), "Sara Ali");
  await user.type(screen.getByLabelText("Email Address"), "not-an-email");
  await user.type(screen.getByLabelText("Password"), "short");
  await user.type(screen.getByLabelText("Confirm Password"), "different");

  await user.click(screen.getByRole("button", { name: "Create Account" }));

  expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  expect(
    screen.getByText("Password must be at least 8 characters."),
  ).toBeInTheDocument();
  expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
});

test("registers a valid user and stores the account for login", async () => {
  const user = userEvent.setup();
  renderRegister();

  await user.type(screen.getByLabelText("Full Name"), "Sara Ali");
  await user.type(screen.getByLabelText("Email Address"), "sara@example.com");
  await user.type(screen.getByLabelText("Password"), "password123");
  await user.type(screen.getByLabelText("Confirm Password"), "password123");
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: "Create Account" }));

  const users = JSON.parse(localStorage.getItem("jobops_users"));
  expect(users).toHaveLength(1);
  expect(users[0].email).toBe("sara@example.com");
  expect(JSON.parse(localStorage.getItem("jobops_user"))).toEqual({
    name: "Sara Ali",
    email: "sara@example.com",
  });
});

test("shows an error when the email is already registered", async () => {
  registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "password123",
  });

  const user = userEvent.setup();
  renderRegister();

  await user.type(screen.getByLabelText("Full Name"), "Sara Ali");
  await user.type(screen.getByLabelText("Email Address"), "sara@example.com");
  await user.type(screen.getByLabelText("Password"), "password123");
  await user.type(screen.getByLabelText("Confirm Password"), "password123");
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: "Create Account" }));

  expect(
    screen.getByText("An account with this email already exists."),
  ).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("jobops_users"))).toHaveLength(1);
});
