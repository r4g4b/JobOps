export const STORAGE_KEYS = Object.freeze({
  auth: "jobops.auth",
  profile: "jobops.profile",
  settings: "jobops.settings",
  theme: "jobops.theme",
});

export function readStorage(key, fallback = null) {
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode, quota). The app should still work.
  }
}

export function removeStorage(key) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures.
  }
}

export function clearJobOpsStorage() {
  Object.values(STORAGE_KEYS).forEach(removeStorage);
}
