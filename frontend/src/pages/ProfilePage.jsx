import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProfile } from "../context/ProfileContext";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  arrangementOptions,
  createEducationEntry,
  createWorkEntry,
  getProfileCompleteness,
} from "../data/profileData";
import { formatDateTime } from "../lib/format";
import { validateProfile } from "../lib/validation";
import {
  MapPinIcon,
  PlusIcon,
  TrashIcon,
} from "../components/icons";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import CheckboxField from "../components/ui/CheckboxField";
import FormSection from "../components/ui/FormSection";
import InputField from "../components/ui/InputField";
import PageHeader from "../components/ui/PageHeader";
import RadioGroup from "../components/ui/RadioGroup";
import TextareaField from "../components/ui/TextareaField";

function getFirstErrorId(validationErrors) {
  const topLevelFields = ["fullName", "email", "portfolio", "linkedin"];
  const topLevelField = topLevelFields.find((field) => validationErrors[field]);
  if (topLevelField) return `profile-${topLevelField}`;

  const workEntry = Object.entries(validationErrors.workExperience ?? {})[0];
  if (workEntry) {
    const [entryId, entryErrors] = workEntry;
    const field = Object.keys(entryErrors)[0];
    return `${entryId}-${field}`;
  }

  const educationEntry = Object.entries(validationErrors.education ?? {})[0];
  if (educationEntry) {
    const [entryId, entryErrors] = educationEntry;
    const field = Object.keys(entryErrors)[0];
    return `${entryId}-${field}`;
  }

  return null;
}

export default function ProfilePage() {
  usePageTitle("Career profile");
  const location = useLocation();
  const { user } = useAuth();
  const { profile, saveProfile } = useProfile();
  const [values, setValues] = useState(() => profile);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [showWelcome, setShowWelcome] = useState(
    Boolean(location.state?.justRegistered),
  );

  const completeness = useMemo(
    () => getProfileCompleteness(values),
    [values],
  );

  useEffect(() => {
    if (!status) return undefined;

    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  function updateField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));

    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function updateEntry(collection, id, field, value) {
    setValues((current) => ({
      ...current,
      [collection]: current[collection].map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    }));

    setErrors((current) => {
      if (!current[collection]?.[id]) return current;

      const next = { ...current, [collection]: { ...current[collection] } };
      delete next[collection][id];
      if (!Object.keys(next[collection]).length) delete next[collection];
      return next;
    });
  }

  function addEntry(collection, factory) {
    setValues((current) => ({
      ...current,
      [collection]: [...current[collection], factory()],
    }));
  }

  function removeEntry(collection, id) {
    setValues((current) => ({
      ...current,
      [collection]: current[collection].filter((entry) => entry.id !== id),
    }));

    setErrors((current) => {
      if (!current[collection]?.[id]) return current;

      const next = { ...current, [collection]: { ...current[collection] } };
      delete next[collection][id];
      if (!Object.keys(next[collection]).length) delete next[collection];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateProfile(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before saving.",
      });

      const firstErrorId = getFirstErrorId(nextErrors);
      if (firstErrorId) {
        const field = document.getElementById(firstErrorId);
        field?.focus();
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const nextProfile = {
      ...values,
      updatedAt: new Date().toISOString(),
    };

    saveProfile(nextProfile);
    setValues(nextProfile);
    setStatus({
      type: "success",
      message: "Profile saved to this browser.",
    });
  }

  function handleCancel() {
    setValues(profile);
    setErrors({});
    setStatus({
      type: "info",
      message: "Unsaved changes were discarded.",
    });
  }

  const memberSince =
    values.memberSince || (user ? "Recently" : "October 2026");

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        eyebrow="Your details"
        title="Career profile"
        description="Keep your details current so every application starts from a strong foundation."
      />

      <div className="mt-6 space-y-3">
        {showWelcome && (
          <Alert
            variant="success"
            title="Your account is ready"
            onDismiss={() => setShowWelcome(false)}
          >
            Add a little more detail to your profile to make your next
            application easier.
          </Alert>
        )}

        {status && (
          <Alert
            variant={status.type}
            onDismiss={() => setStatus(null)}
          >
            {status.message}
          </Alert>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid grid-cols-1 items-start gap-6 md:mt-10 md:grid-cols-4 md:gap-8"
      >
        <aside className="space-y-6 md:col-span-1">
          <Card className="p-4 md:p-6">
            <Avatar name={values.fullName} />
            <h2 className="mt-5 text-xl font-semibold text-gray-900 dark:text-white">
              {values.fullName || "Your name"}
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {values.currentRole || "Add your current role"}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <MapPinIcon className="h-4 w-4 shrink-0" />
              {values.location || "Add your location"}
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Member since{" "}
              <span className="font-bold text-gray-700 dark:text-gray-300">
                {memberSince}
              </span>
            </p>

            <div className="mt-6 border-t border-gray-200 pt-6 dark:border-gray-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Profile visibility
              </h2>
              <CheckboxField
                id="profile-publicProfile"
                name="publicProfile"
                className="mt-4"
                checked={values.publicProfile}
                onChange={(event) =>
                  updateField("publicProfile", event.target.checked)
                }
                label="Make my profile public"
                description="Employers can view your profile and contact you."
              />
            </div>
          </Card>

          <Card className="p-4 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                Profile strength
              </h2>
              <span className="text-sm font-semibold text-brand dark:text-blue-300">
                {completeness}%
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className="h-full rounded-full bg-brand transition-all duration-300 dark:bg-blue-500"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {completeness === 100
                ? "Your profile is complete. Nice work."
                : "Add your role, links, and one work or education entry to strengthen your profile."}
            </p>
          </Card>
        </aside>

        <div className="space-y-8 md:col-span-3">
          <FormSection title="Personal information">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <InputField
                id="profile-fullName"
                name="fullName"
                label="Full name"
                required
                autoComplete="name"
                value={values.fullName}
                onChange={(event) =>
                  updateField("fullName", event.target.value)
                }
                error={errors.fullName}
              />
              <InputField
                id="profile-email"
                name="email"
                label="Email address"
                required
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={values.email}
                onChange={(event) => updateField("email", event.target.value)}
                error={errors.email}
              />
              <InputField
                id="profile-currentRole"
                name="currentRole"
                label="Current role"
                autoComplete="organization-title"
                value={values.currentRole}
                onChange={(event) =>
                  updateField("currentRole", event.target.value)
                }
              />
              <InputField
                id="profile-location"
                name="location"
                label="Location"
                autoComplete="address-level2"
                value={values.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
              />
              <InputField
                id="profile-portfolio"
                name="portfolio"
                label="Portfolio URL"
                type="url"
                autoComplete="url"
                placeholder="Link to your work"
                value={values.portfolio}
                onChange={(event) =>
                  updateField("portfolio", event.target.value)
                }
                error={errors.portfolio}
                className="md:col-span-2"
              />
              <InputField
                id="profile-linkedin"
                name="linkedin"
                label="LinkedIn"
                type="url"
                autoComplete="url"
                placeholder="linkedin.com/in/USERNAME"
                value={values.linkedin}
                onChange={(event) =>
                  updateField("linkedin", event.target.value)
                }
                error={errors.linkedin}
                className="md:col-span-2"
              />
            </div>

            <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
                Career preferences
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
                <InputField
                  id="profile-targetRole"
                  name="targetRole"
                  label="Target role"
                  value={values.targetRole}
                  onChange={(event) =>
                    updateField("targetRole", event.target.value)
                  }
                />
                <RadioGroup
                  name="arrangement"
                  legend="Preferred work arrangement"
                  options={arrangementOptions}
                  value={values.arrangement}
                  onChange={(value) => updateField("arrangement", value)}
                />
              </div>
            </div>
          </FormSection>

          <FormSection
            title="Work experience"
            description="Add the roles that tell your story."
            actions={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => addEntry("workExperience", createWorkEntry)}
              >
                <PlusIcon className="h-4 w-4" />
                Add role
              </Button>
            }
          >
            <div className="space-y-4">
              {values.workExperience.length === 0 && (
                <p className="rounded-xl border border-dashed border-gray-300 p-5 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  No work experience added yet. Use “Add role” to add one.
                </p>
              )}

              {values.workExperience.map((entry, index) => {
                const entryErrors = errors.workExperience?.[entry.id] ?? {};

                return (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-gray-200 p-4 dark:border-gray-800"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Role {index + 1}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          removeEntry("workExperience", entry.id)
                        }
                        className="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 dark:text-gray-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                        aria-label={`Remove role ${index + 1}`}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                      <InputField
                        id={`${entry.id}-jobTitle`}
                        name={`${entry.id}-jobTitle`}
                        label="Job title"
                        placeholder="Software Engineer"
                        value={entry.jobTitle}
                        onChange={(event) =>
                          updateEntry(
                            "workExperience",
                            entry.id,
                            "jobTitle",
                            event.target.value,
                          )
                        }
                        error={entryErrors.jobTitle}
                      />
                      <InputField
                        id={`${entry.id}-company`}
                        name={`${entry.id}-company`}
                        label="Company"
                        placeholder="Company name"
                        value={entry.company}
                        onChange={(event) =>
                          updateEntry(
                            "workExperience",
                            entry.id,
                            "company",
                            event.target.value,
                          )
                        }
                        error={entryErrors.company}
                      />
                      <InputField
                        id={`${entry.id}-startDate`}
                        name={`${entry.id}-startDate`}
                        label="Start date"
                        placeholder="MM / YYYY"
                        value={entry.startDate}
                        onChange={(event) =>
                          updateEntry(
                            "workExperience",
                            entry.id,
                            "startDate",
                            event.target.value,
                          )
                        }
                      />
                      <InputField
                        id={`${entry.id}-endDate`}
                        name={`${entry.id}-endDate`}
                        label="End date"
                        placeholder="MM / YYYY or Present"
                        value={entry.endDate}
                        onChange={(event) =>
                          updateEntry(
                            "workExperience",
                            entry.id,
                            "endDate",
                            event.target.value,
                          )
                        }
                      />
                      <TextareaField
                        id={`${entry.id}-description`}
                        name={`${entry.id}-description`}
                        label="Description"
                        placeholder="What did you work on?"
                        rows={3}
                        value={entry.description}
                        onChange={(event) =>
                          updateEntry(
                            "workExperience",
                            entry.id,
                            "description",
                            event.target.value,
                          )
                        }
                        className="md:col-span-2"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </FormSection>

          <FormSection
            title="Education"
            description="Add the learning that supports your career."
            actions={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => addEntry("education", createEducationEntry)}
              >
                <PlusIcon className="h-4 w-4" />
                Add education
              </Button>
            }
          >
            <div className="space-y-4">
              {values.education.length === 0 && (
                <p className="rounded-xl border border-dashed border-gray-300 p-5 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  No education added yet. Use “Add education” to add one.
                </p>
              )}

              {values.education.map((entry, index) => {
                const entryErrors = errors.education?.[entry.id] ?? {};

                return (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-gray-200 p-4 dark:border-gray-800"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Education {index + 1}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeEntry("education", entry.id)}
                        className="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 dark:text-gray-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                        aria-label={`Remove education ${index + 1}`}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                      <InputField
                        id={`${entry.id}-school`}
                        name={`${entry.id}-school`}
                        label="School / University"
                        placeholder="University name"
                        value={entry.school}
                        onChange={(event) =>
                          updateEntry(
                            "education",
                            entry.id,
                            "school",
                            event.target.value,
                          )
                        }
                        error={entryErrors.school}
                      />
                      <InputField
                        id={`${entry.id}-degree`}
                        name={`${entry.id}-degree`}
                        label="Degree"
                        placeholder="Bachelor's degree"
                        value={entry.degree}
                        onChange={(event) =>
                          updateEntry(
                            "education",
                            entry.id,
                            "degree",
                            event.target.value,
                          )
                        }
                        error={entryErrors.degree}
                      />
                      <InputField
                        id={`${entry.id}-fieldOfStudy`}
                        name={`${entry.id}-fieldOfStudy`}
                        label="Field of study"
                        placeholder="Computer Science"
                        value={entry.fieldOfStudy}
                        onChange={(event) =>
                          updateEntry(
                            "education",
                            entry.id,
                            "fieldOfStudy",
                            event.target.value,
                          )
                        }
                      />
                      <InputField
                        id={`${entry.id}-graduationYear`}
                        name={`${entry.id}-graduationYear`}
                        label="Graduation year"
                        placeholder="2026"
                        inputMode="numeric"
                        value={entry.graduationYear}
                        onChange={(event) =>
                          updateEntry(
                            "education",
                            entry.id,
                            "graduationYear",
                            event.target.value,
                          )
                        }
                      />
                    </div>
                  </div>
                );
              })}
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
            {values.updatedAt && (
              <p className="text-xs text-gray-500 sm:ml-auto dark:text-gray-400">
                Last saved {formatDateTime(values.updatedAt)}
              </p>
            )}
          </div>
        </div>
      </form>
    </main>
  );
}
