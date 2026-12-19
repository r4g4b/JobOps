import {
  loadSettings,
  saveSettings,
  setThemeMode,
  toggleTheme,
} from "../frontend/app/src/theme";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});

test("loads default settings when storage is empty", () => {
  const settings = loadSettings();
  expect(settings.mode).toBe("system");
  expect(settings.language).toBe("english");
  expect(settings.interview_reminders).toBe(true);
});

test("saves and merges custom settings", () => {
  saveSettings({ mode: "dark", weekly_summary: true });
  const settings = loadSettings();
  expect(settings.mode).toBe("dark");
  expect(settings.weekly_summary).toBe(true);
  expect(settings.status_updates).toBe(true);
});

test("applies and toggles dark mode", () => {
  setThemeMode("dark");
  expect(document.documentElement).toHaveClass("dark");
  expect(loadSettings().mode).toBe("dark");

  expect(toggleTheme()).toBe("light");
  expect(document.documentElement).not.toHaveClass("dark");
});

test("returns default settings for invalid stored data", () => {
  localStorage.setItem("jobops_settings", "not-json");
  expect(loadSettings().mode).toBe("system");
});
