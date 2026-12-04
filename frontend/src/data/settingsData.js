export const notificationOptions = [
  {
    id: "interviewReminders",
    label: "Interview reminders",
    description: "A reminder 24 hours before each interview.",
  },
  {
    id: "followUpReminders",
    label: "Follow-up reminders",
    description: "A nudge when it is time to check in.",
  },
  {
    id: "weeklySummary",
    label: "Weekly summary",
    description: "Your application activity, every Monday.",
  },
  {
    id: "statusUpdates",
    label: "Application status changes",
    description:
      "Receive an email when the status of any application changes.",
  },
];

export const languageOptions = [
  { value: "english", label: "English" },
  { value: "arabic", label: "Arabic" },
];

export const themeOptions = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export const defaultSettings = {
  notifications: {
    interviewReminders: true,
    followUpReminders: true,
    weeklySummary: false,
    statusUpdates: true,
  },
  language: "english",
  updatedAt: null,
};

export function createDefaultSettings(overrides = {}) {
  const safeOverrides =
    overrides && typeof overrides === "object" ? overrides : {};

  return {
    ...defaultSettings,
    ...safeOverrides,
    notifications: {
      ...defaultSettings.notifications,
      ...(safeOverrides.notifications ?? {}),
    },
  };
}
