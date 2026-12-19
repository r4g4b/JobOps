import {
  changePassword,
  deleteAccount,
  loginUser,
  logoutUser,
  registerUser,
} from "../frontend/app/src/services/auth";

beforeEach(() => {
  localStorage.clear();
});

test("registers a new user and stores the session", () => {
  const result = registerUser({
    name: " Sara Ali ",
    email: "Sara@Example.com",
    password: "password123",
  });

  expect(result.ok).toBe(true);
  expect(result.user).toMatchObject({
    name: "Sara Ali",
    email: "sara@example.com",
  });
  expect(JSON.parse(localStorage.getItem("jobops_user"))).toEqual({
    name: "Sara Ali",
    email: "sara@example.com",
  });
});

test("rejects registering the same email twice", () => {
  registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "password123",
  });

  const result = registerUser({
    name: "Sara Again",
    email: "sara@example.com",
    password: "password456",
  });

  expect(result.ok).toBe(false);
  expect(result.error).toBe("An account with this email already exists.");
});

test("logs in with a registered account", () => {
  registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "password123",
  });
  logoutUser();

  expect(loginUser("sara@example.com", "wrongpass").ok).toBe(false);
  expect(loginUser("sara@example.com", "password123").ok).toBe(true);
  expect(localStorage.getItem("jobops_user")).toContain("Sara");
});

test("updates password and deletes account", () => {
  registerUser({
    name: "Sara",
    email: "sara@example.com",
    password: "password123",
  });

  changePassword("sara@example.com", "newpassword");
  expect(loginUser("sara@example.com", "newpassword").ok).toBe(true);

  deleteAccount("sara@example.com");
  expect(localStorage.getItem("jobops_user")).toBeNull();
  expect(JSON.parse(localStorage.getItem("jobops_users"))).toEqual([]);
});
