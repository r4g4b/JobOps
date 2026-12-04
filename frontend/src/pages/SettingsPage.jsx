import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProfile } from "../context/ProfileContext";
import { useTheme } from "../context/ThemeContext";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  createDefaultSettings,
  defaultSettings,
  languageOptions,
  notificationOptions,
  themeOptions,
} from "../data/settingsData";
import {
  clearJobOpsStorage,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from "../lib/storage";
import {
  downloadJson,
  formatDate,
  todaySlug,
} from "../lib/format";
import {
  validateEmailChange,
  validatePasswordChange,
} from "../lib/validation";
import {
  DownloadIcon,
  LogOutIcon,
  TrashIcon,
} from "../components/icons";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import CheckboxField from "../components/ui/CheckboxField";
import FormSection from "../components/ui/FormSection";
import InputField from "../components/ui/InputField";
import Modal from "../components/ui/Modal";
import PageHeader from "../components/ui/PageHeader";
import PasswordField from "../components/ui/PasswordField";
import RadioGroup from "../components/ui/RadioGroup";

const emptyPasswordForm = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function SettingsPage() {
  usePageTitle("Settings and privacy");
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();
  const { profile, saveProfile, resetProfile } = useProfile();
  const { theme, setTheme } = useTheme();
  const [values, setValues] = useState(() =>
    createDefaultSettings(readStorage(STORAGE_KEYS.settings, defaultSettings)),
  );
  const [status, setStatus] = useState(null);
  const initialValuesRef = useRef(values);
  const initialThemeRef = useRef(theme);

  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailForm, setEmailForm] = useState({ email: profile.email });
  const [emailError, setEmailError] = useState("");

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState(emptyPasswordForm);
  const [passwordErrors, setPasswordErrors] = useState({});

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!status) return undefined;

    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    document.documentElement.lang =
      values.language === "arabic" ? "ar" : "en";
  }, [values.language]);

  function handleNotificationChange(id) {
    setValues((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        [id]: !current.notifications[id],
      },
    }));
  }

  function handleLanguageChange(language) {
    setValues((current) => ({ ...current, language }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextSettings = {
      ...values,
      updatedAt: new Date().toISOString(),
    };

    writeStorage(STORAGE_KEYS.settings, nextSettings);
    setValues(nextSettings);
    initialValuesRef.current = nextSettings;
    initialThemeRef.current = theme;
    setStatus({
      type: "success",
      message: "Settings saved to this browser.",
    });
  }

  function handleCancel() {
    setValues(initialValuesRef.current);
    setTheme(initialThemeRef.current);
    setStatus({
      type: "info",
      message: "Unsaved changes were discarded.",
    });
  }

  function openEmailModal() {
    setEmailForm({ email: profile.email });
    setEmailError("");
    setEmailModalOpen(true);
  }

  function handleEmailSubmit(event) {
    event.preventDefault();

    const error = validateEmailChange(emailForm.email);
    if (error) {
      setEmailError(error);
      return;
    }

    saveProfile({
      ...profile,
      email: emailForm.email.trim(),
      updatedAt: new Date().toISOString(),
    });
    setEmailModalOpen(false);
    setStatus({
      type: "success",
      message: "Email address updated.",
    });
  }

  function openPasswordModal() {
    setPasswordForm(emptyPasswordForm);
    setPasswordErrors({});
    setPasswordModalOpen(true);
  }

  function handlePasswordChange(field, value) {
    setPasswordForm((current) => ({ ...current, [field]: value }));

    setPasswordErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();

    const nextErrors = validatePasswordChange(passwordForm);
    setPasswordErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    if (user) {
      updateUser({ passwordUpdatedAt: new Date().toISOString() });
    }

    setPasswordModalOpen(false);
    setStatus({
      type: "success",
      message: "Password updated for this demo session.",
    });
  }

  function handleExport() {
    downloadJson(`jobops-data-${todaySlug()}.json`, {
      exportedAt: new Date().toISOString(),
      profile,
      settings: values,
      theme,
    });

    setStatus({
      type: "success",
      message: "Your data export has been downloaded.",
    });
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  function openDeleteModal() {
    setDeleteConfirm("");
    setDeleteError("");
    setDeleteModalOpen(true);
  }

  function handleDeleteAccount() {
    if (deleteConfirm.trim().toUpperCase() !== "DELETE") {
      setDeleteError("Type DELETE exactly to confirm.");
      return;
    }

    clearJobOpsStorage();
    logout();
    resetProfile();
    setTheme("system");
    setDeleteModalOpen(false);
    navigate("/", { replace: true });
  }

  const passwordUpdatedLabel = formatDate(
    user?.passwordUpdatedAt,
    "October 1, 2026",
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <PageHeader
        eyebrow="Your account"
        title="Settings and privacy"
        description="Control your notifications, appearance, and the data JobOps keeps on this device."
      />

      {status && (
        <Alert
          variant={status.type}
          className="mt-6"
          onDismiss={() => setStatus(null)}
        >
          {status.message}
        </Alert>
      )}

      <div className="mt-8 grid items-start gap-6 lg:mt-10 lg:grid-cols-4 lg:gap-8">
        <aside className="lg:col-span-1">
          <Card className="p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Account security
            </h2>

            <div className="mt-4 space-y-5 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Email</p>
                <p className="mt-1 break-words font-medium text-gray-900 dark:text-gray-100">
                  {profile.email}
                </p>
                <button
                  type="button"
                  onClick={openEmailModal}
                  className="mt-1 font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-blue-300"
                >
                  Change email
                </button>
              </div>

              <div>
                <p className="text-gray-500 dark:text-gray-400">Password</p>
                <p className="mt-1 text-gray-900 dark:text-gray-100">
                  Updated {passwordUpdatedLabel}
                </p>
                <button
                  type="button"
                  onClick={openPasswordModal}
                  className="mt-1 font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-blue-300"
                >
                  Change password
                </button>
              </div>

              <Button
                variant="secondary"
                onClick={handleLogout}
                className="w-full sm:w-auto"
              >
                <LogOutIcon className="h-4 w-4" />
                Log out
              </Button>
            </div>

            <div className="mt-6 border-t border-gray-200 pt-6 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Your data
              </h2>
              <div className="mt-4 flex flex-col items-start gap-3">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-blue-300"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Export my data
                </button>
                <button
                  type="button"
                  onClick={openDeleteModal}
                  className="inline-flex items-center gap-2 font-medium text-red-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 dark:text-red-400"
                >
                  <TrashIcon className="h-4 w-4" />
                  Delete my account
                </button>
              </div>
            </div>
          </Card>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 lg:col-span-3 lg:space-y-8"
        >
          <FormSection
            title="Notifications"
            description="Choose which emails you receive from JobOps."
          >
            <div className="space-y-5">
              {notificationOptions.map((option) => (
                <CheckboxField
                  key={option.id}
                  id={`notification-${option.id}`}
                  name={option.id}
                  label={option.label}
                  description={option.description}
                  checked={Boolean(values.notifications[option.id])}
                  onChange={() => handleNotificationChange(option.id)}
                />
              ))}
            </div>

            <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
                Preferences
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <RadioGroup
                  name="language"
                  legend="Language"
                  options={languageOptions}
                  value={values.language}
                  onChange={handleLanguageChange}
                  inline
                />
                <RadioGroup
                  name="mode"
                  legend="Mode"
                  options={themeOptions}
                  value={theme}
                  onChange={setTheme}
                  inline
                />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                Theme changes apply immediately and are remembered on this
                device.
              </p>
            </div>
          </FormSection>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Save changes
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>

      <Modal
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        title="Change email"
        description="Update the email address saved with your JobOps profile."
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setEmailModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="email-form">
              Save email
            </Button>
          </>
        }
      >
        <form id="email-form" onSubmit={handleEmailSubmit} noValidate>
          <InputField
            id="account-email"
            label="Email address"
            type="email"
            autoComplete="email"
            value={emailForm.email}
            onChange={(event) => {
              setEmailForm({ email: event.target.value });
              setEmailError("");
            }}
            error={emailError}
          />
        </form>
      </Modal>

      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="Change password"
        description="Choose a strong password you have not used elsewhere."
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setPasswordModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="password-form">
              Update password
            </Button>
          </>
        }
      >
        <form
          id="password-form"
          onSubmit={handlePasswordSubmit}
          noValidate
          className="space-y-5"
        >
          <PasswordField
            id="currentPassword"
            label="Current password"
            required
            autoComplete="current-password"
            value={passwordForm.currentPassword}
            onChange={(event) =>
              handlePasswordChange("currentPassword", event.target.value)
            }
            error={passwordErrors.currentPassword}
          />
          <PasswordField
            id="newPassword"
            label="New password"
            required
            autoComplete="new-password"
            hint="At least 8 characters with a letter and a number."
            value={passwordForm.newPassword}
            onChange={(event) =>
              handlePasswordChange("newPassword", event.target.value)
            }
            error={passwordErrors.newPassword}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm new password"
            required
            autoComplete="new-password"
            value={passwordForm.confirmPassword}
            onChange={(event) =>
              handlePasswordChange("confirmPassword", event.target.value)
            }
            error={passwordErrors.confirmPassword}
          />
        </form>
      </Modal>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete your account?"
        description="This removes your JobOps profile and preferences from this browser. This action cannot be undone."
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Keep my account
            </Button>
            <Button variant="danger" onClick={handleDeleteAccount}>
              Delete account
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Alert variant="warning">
            Deleting your account clears your saved profile, settings, and
            sign-in state on this device.
          </Alert>
          <InputField
            id="delete-confirm"
            label="Type DELETE to confirm"
            autoComplete="off"
            value={deleteConfirm}
            onChange={(event) => {
              setDeleteConfirm(event.target.value);
              setDeleteError("");
            }}
            error={deleteError}
          />
        </div>
      </Modal>
    </main>
  );
}
