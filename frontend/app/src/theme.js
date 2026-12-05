const STORAGE_KEY = "jobops_settings";

const DEFAULT_SETTINGS = {
  interview_reminders: true,
  followup_reminders: true,
  weekly_summary: false,
  status_updates: true,
  language: "english",
  mode: "system",
};

export function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    }
  } catch {
    // Ignore invalid stored settings.
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function getSystemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function isDarkMode(mode) {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return getSystemDark();
}

export function applyTheme(mode) {
  const dark = isDarkMode(mode);
  document.documentElement.classList.toggle("dark", dark);
}

export function getThemeMode() {
  return loadSettings().mode || "system";
}

export function setThemeMode(mode) {
  const settings = loadSettings();
  settings.mode = mode;
  saveSettings(settings);
  applyTheme(mode);
  return settings;
}

export function toggleTheme() {
  const current = getThemeMode();
  const next = isDarkMode(current) ? "light" : "dark";
  setThemeMode(next);
  return next;
}

export function initTheme() {
  applyTheme(getThemeMode());

  // Keep in sync when system preference changes while in "system" mode.
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => {
    if (getThemeMode() === "system") {
      applyTheme("system");
    }
  };
  if (media.addEventListener) {
    media.addEventListener("change", handler);
  } else {
    media.addListener(handler);
  }
}
