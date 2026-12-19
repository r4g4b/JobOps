const USERS_KEY = "jobops_users";
const USER_KEY = "jobops_user";

function readUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function registerUser({ name, email, password }) {
  const users = readUsers();
  const cleanEmail = email.trim().toLowerCase();

  if (users.some((user) => user.email === cleanEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const user = {
    id: Date.now(),
    name: name.trim(),
    email: cleanEmail,
    password,
  };

  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({ name: user.name, email: user.email }),
  );

  return { ok: true, user };
}

export function loginUser(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const user = readUsers().find(
    (item) => item.email === cleanEmail && item.password === password,
  );

  if (!user) {
    return { ok: false, error: "Invalid email or password." };
  }

  localStorage.setItem(
    USER_KEY,
    JSON.stringify({ name: user.name, email: user.email }),
  );

  return { ok: true, user };
}

export function changePassword(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const users = readUsers().map((user) =>
    user.email === cleanEmail ? { ...user, password } : user,
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function deleteAccount(email) {
  const cleanEmail = email.trim().toLowerCase();
  const users = readUsers().filter((user) => user.email !== cleanEmail);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.removeItem(USER_KEY);
}

export function logoutUser() {
  localStorage.removeItem(USER_KEY);
}
