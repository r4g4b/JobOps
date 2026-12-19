import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { applications } from "../data/applications";
import { applyTheme, loadSettings, saveSettings } from "../theme";
import { getSettings, updateSettings } from "../services/api";
import { changePassword, deleteAccount, logoutUser } from "../services/auth";

const notifications = [
  {
    name: "interview_reminders",
    title: "Interview reminders",
    description: "A reminder 24 hours before each interview.",
  },
  {
    name: "followup_reminders",
    title: "Follow-up reminders",
    description: "A nudge when it's time to check in.",
  },
  {
    name: "weekly_summary",
    title: "Weekly summary",
    description: "Your application activity, every Monday.",
  },
  {
    name: "status_updates",
    title: "Application status changes",
    description:
      "Receive an email when the status of any application changes.",
  },
];

const languages = [
  { value: "english", label: "English" },
  { value: "arabic", label: "Arabic" },
];

const modes = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function loadEmail() {
  try {
    const storedUser = localStorage.getItem("jobops_user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      if (user.email) {
        return user.email;
      }
    }
  } catch {
    // Ignore invalid stored user data.
  }

  return "s-ahmed.ragab@zewailcity.edu.eg";
}

export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [email] = useState(loadEmail);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "JobOps Settings";

    return () => {
      document.title = "JobOps";
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadRemote() {
      try {
        const remote = await getSettings();
        delete remote.id;

        if (active && !localStorage.getItem("jobops_settings")) {
          setSettings((current) => ({ ...current, ...remote }));
        }
      } catch {
        // Keep the local settings when the API is unavailable.
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadRemote();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    applyTheme(settings.mode);
    window.dispatchEvent(new Event("theme-change"));
  }, [settings.mode]);

  useEffect(() => {
    const sync = () => {
      const stored = loadSettings();
      setSettings((current) =>
        current.mode === stored.mode ? current : { ...current, mode: stored.mode },
      );
    };

    window.addEventListener("theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function handleChange(event) {
    const { name, type, checked, value } = event.target;

    setSettings((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setStatus("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setStatus("");
    saveSettings(settings);
    applyTheme(settings.mode);
    window.dispatchEvent(new Event("theme-change"));

    try {
      await updateSettings(settings);
      setStatus("Settings saved.");
    } catch {
      setStatus("Settings saved on this device.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    const next = loadSettings();
    setSettings(next);
    applyTheme(next.mode);
    window.dispatchEvent(new Event("theme-change"));
    setStatus("");
  }

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }

  function handleExport() {
    const header = ["Company", "Role", "Status", "Type", "Location", "Salary", "Date Applied"];
    const rows = applications.map((item) => [
      item.company,
      item.role,
      item.status,
      item.type,
      item.location,
      item.salary,
      item.dateApplied,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value || "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "jobops-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
    setStatus("Applications exported.");
  }

  function handlePasswordChange() {
    const next = window.prompt("Enter a new password (at least 8 characters):");

    if (!next) {
      return;
    }

    if (next.length < 8) {
      setStatus("Password must be at least 8 characters.");
      return;
    }

    changePassword(email, next);
    setStatus("Password updated on this device.");
  }

  function handleDelete() {
    if (!window.confirm("Delete your account and clear saved data?")) {
      return;
    }

    deleteAccount(email);
    localStorage.removeItem("jobops_profile");
    localStorage.removeItem("jobops_settings");
    navigate("/register");
  }

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <p role="status" className="text-gray-600 dark:text-gray-400">
          Loading settings...
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-medium tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
        Settings and Privacy
      </h1>

      <div className="mt-8 grid items-start gap-6 lg:mt-10 lg:grid-cols-4 lg:gap-8">
        <aside className="lg:col-span-1">
          <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-6">
            <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
              Account Security
            </h2>

            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Email</p>
                <p className="mt-1 break-words text-gray-900 dark:text-gray-100">{email}</p>
                <Link
                  to="/profile"
                  className="mt-1 inline-block font-medium text-[#1E5BB3] dark:text-blue-400 hover:underline"
                >
                  Change email
                </Link>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Password</p>
                <p className="mt-1 text-gray-900 dark:text-gray-100">Updated Oct 1, 2026</p>
                <button
                  type="button"
                  onClick={handlePasswordChange}
                  className="mt-1 inline-block font-medium text-[#1E5BB3] dark:text-blue-400 hover:underline"
                >
                  Change password
                </button>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-block rounded-lg border border-gray-200 dark:border-gray-800 px-4 py-2 font-medium text-[#1E5BB3] dark:text-blue-400 duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Log out
              </button>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">Your data</h2>
              <button
                type="button"
                onClick={handleExport}
                className="mt-4 block w-fit font-medium text-[#1E5BB3] dark:text-blue-400 hover:underline"
              >
                Export applications
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="mt-3 block w-fit font-medium text-red-600 dark:text-red-400 hover:underline"
              >
                Delete my account
              </button>
            </div>
          </section>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 lg:col-span-3 lg:space-y-8"
        >
          <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-6">
            <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 sm:text-2xl">
              Notifications
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Choose which emails you receive from JobOps.
            </p>

            <div className="mt-6 space-y-5">
              {notifications.map((notification) => (
                <label
                  key={notification.name}
                  className="flex items-start gap-3"
                >
                  <input
                    type="checkbox"
                    name={notification.name}
                    checked={settings[notification.name]}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 rounded border-gray-300 dark:border-gray-600 accent-[#1E5BB3]"
                  />
                  <span>
                    <span className="block font-semibold text-gray-900 dark:text-gray-100">
                      {notification.title}
                    </span>
                    <span className="block text-sm text-gray-500 dark:text-gray-400">
                      {notification.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 sm:text-2xl">
                Preferences
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-2 block font-semibold text-gray-900 dark:text-gray-100">
                    Language
                  </legend>
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    {languages.map((language) => (
                      <label
                        key={language.value}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="radio"
                          name="language"
                          value={language.value}
                          checked={settings.language === language.value}
                          onChange={handleChange}
                          className="h-4 w-4 border-gray-300 dark:border-gray-600 accent-[#1E5BB3]"
                        />
                        {language.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 block font-semibold text-gray-900 dark:text-gray-100">
                    Mode
                  </legend>
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    {modes.map((mode) => (
                      <label key={mode.value} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="mode"
                          value={mode.value}
                          checked={settings.mode === mode.value}
                          onChange={handleChange}
                          className="h-4 w-4 border-gray-300 dark:border-gray-600 accent-[#1E5BB3]"
                        />
                        {mode.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>
          </section>

          {status && (
            <p role="status" className="text-sm font-medium text-green-700 dark:text-green-400">
              {status}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-[#1E5BB3] px-6 py-3.5 font-medium text-white duration-200 hover:bg-[#174a92] focus:outline-none focus:ring-2 focus:ring-[#1E5BB3]/40 disabled:opacity-60 sm:w-auto"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 py-3.5 font-medium text-[#1E5BB3] dark:text-blue-400 duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
