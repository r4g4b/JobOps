import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";

const STORAGE_KEY = "jobops_profile";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const arrangements = [
  { value: "on-site", label: "On site" },
  { value: "hybrid-remote", label: "Hybrid or remote" },
  { value: "remote", label: "Remote only" },
];

const DEFAULT_PROFILE = {
  fullName: "Ahmed Ragab",
  email: "s-ahmed.ragab@zewailcity.edu.eg",
  currentRole: "Software Engineer",
  location: "Giza, Egypt",
  portfolio: "https://r4g4b.gitbook.io",
  linkedin: "linkedin.com/ahmed-ragab12",
  targetRole: "Exploit Developer",
  arrangement: "hybrid-remote",
  publicProfile: false,
  jobTitle: "",
  company: "",
  workStart: "",
  workEnd: "",
  workDescription: "",
  school: "",
  degree: "",
  fieldOfStudy: "",
  graduationYear: "",
};

function loadProfile() {
  const profile = { ...DEFAULT_PROFILE };

  try {
    const storedProfile = localStorage.getItem(STORAGE_KEY);

    if (storedProfile) {
      return { ...profile, ...JSON.parse(storedProfile) };
    }

    const storedUser = localStorage.getItem("jobops_user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      if (user.name) {
        profile.fullName = user.name;
      }

      if (user.email) {
        profile.email = user.email;
      }
    }
  } catch {
    // Ignore invalid stored data.
  }

  return profile;
}

function validate(profile) {
  const errors = {};

  if (!profile.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!profile.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailPattern.test(profile.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

function Field({ id, label, error, wide = false, textarea = false, ...inputProps }) {
  const inputClasses = `block w-full rounded-md border bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 duration-200 focus:border-[#1E5BB3] focus:outline-none focus:ring-2 focus:ring-[#1E5BB3]/30 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 ${
    error ? "border-red-500" : "border-gray-300 dark:border-gray-700"
  }`;

  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block font-semibold text-gray-900 dark:text-gray-100">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          {...inputProps}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClasses}
        />
      ) : (
        <input
          id={id}
          {...inputProps}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClasses}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Profile() {
  const [profile, setProfile] = useState(loadProfile);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.title = "JobOps Profile";
    let active = true;

    async function load() {
      try {
        const remote = await getProfile();
        delete remote.id;

        if (active && !localStorage.getItem(STORAGE_KEY)) {
          setProfile((current) => ({ ...current, ...remote }));
        }
      } catch {
        // Keep the local profile when the API is unavailable.
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
      document.title = "JobOps";
    };
  }, []);

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  function handleChange(event) {
    const { name, type, checked, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setStatus("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(profile);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSaving(true);
    setStatus("");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));

    try {
      await updateProfile(profile);
      setStatus("Profile saved.");
    } catch {
      setStatus("Profile saved on this device.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setProfile(loadProfile());
    setErrors({});
    setStatus("");
  }

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <p role="status" className="text-gray-600 dark:text-gray-400">
          Loading profile...
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">
      <h1 className="text-3xl font-medium tracking-tight text-gray-900 dark:text-gray-100 md:text-4xl">
        Career profile
      </h1>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 md:mt-10 md:grid-cols-4 md:gap-8">
        <aside className="space-y-6 md:col-span-1">
          <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 md:p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-xl font-medium text-gray-600 dark:text-gray-300">
              {initials || "AR"}
            </div>
            <h2 className="mt-5 text-xl font-semibold text-gray-900 dark:text-gray-100">
              {profile.fullName || "Your name"}
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {profile.currentRole || "Add your current role"}
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {profile.location || "Add your location"}
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Member since <span className="font-bold">October 2026</span>
            </p>

            <div className="mt-6">
              <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100">
                Profile Visibility
              </h2>
              <label className="mt-4 flex items-start gap-3">
                <input
                  type="checkbox"
                  name="publicProfile"
                  checked={profile.publicProfile}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 rounded border-gray-300 dark:border-gray-600 accent-[#1E5BB3]"
                />
                <span>
                  <span className="block font-medium text-gray-900 dark:text-gray-100">
                    Make my profile public
                  </span>
                  <span className="block text-sm text-gray-500 dark:text-gray-400">
                    Employers can view your profile and contact you.
                  </span>
                </span>
              </label>
            </div>
          </section>
        </aside>

        <form onSubmit={handleSubmit} noValidate className="md:col-span-3">
          <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 md:p-6">
            <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
              Personal information
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <Field
                id="full_name"
                label="Full name"
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                autoComplete="name"
                error={errors.fullName}
              />

              <Field
                id="email"
                label="Email address"
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                error={errors.email}
              />

              <Field
                id="current_role"
                label="Current role"
                type="text"
                name="currentRole"
                value={profile.currentRole}
                onChange={handleChange}
              />

              <Field
                id="location"
                label="Location"
                type="text"
                name="location"
                value={profile.location}
                onChange={handleChange}
                autoComplete="address-level2"
              />

              <Field
                id="portfolio"
                label="Portfolio URL"
                type="url"
                name="portfolio"
                value={profile.portfolio}
                onChange={handleChange}
                placeholder="Link to your work"
                autoComplete="url"
                wide
              />

              <Field
                id="linkedin"
                label="Linkedin"
                type="url"
                name="linkedin"
                value={profile.linkedin}
                onChange={handleChange}
                placeholder="linkedin.com/in/USERNAME"
                autoComplete="url"
                wide
              />
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
                Career preferences
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
                <Field
                  id="target_role"
                  label="Target role"
                  type="text"
                  name="targetRole"
                  value={profile.targetRole}
                  onChange={handleChange}
                />

                <fieldset>
                  <legend className="mb-2 block font-semibold text-gray-900 dark:text-gray-100">
                    Preferred work arrangement
                  </legend>
                  <div className="flex flex-col gap-2">
                    {arrangements.map((arrangement) => (
                      <label
                        key={arrangement.value}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="radio"
                          name="arrangement"
                          value={arrangement.value}
                          checked={profile.arrangement === arrangement.value}
                          onChange={handleChange}
                          className="h-4 w-4 border-gray-300 dark:border-gray-600 accent-[#1E5BB3]"
                        />
                        {arrangement.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 md:p-6">
            <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
              Work experience
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <Field
                id="job_title"
                label="Job title"
                type="text"
                name="jobTitle"
                value={profile.jobTitle}
                onChange={handleChange}
                placeholder="Software Engineer"
              />

              <Field
                id="company"
                label="Company"
                type="text"
                name="company"
                value={profile.company}
                onChange={handleChange}
                placeholder="Company name"
              />

              <Field
                id="work_start"
                label="Start date"
                type="text"
                name="workStart"
                value={profile.workStart}
                onChange={handleChange}
                placeholder="MM / YYYY"
              />

              <Field
                id="work_end"
                label="End date"
                type="text"
                name="workEnd"
                value={profile.workEnd}
                onChange={handleChange}
                placeholder="MM / YYYY or Present"
              />

              <Field
                id="work_description"
                label="Description"
                name="workDescription"
                value={profile.workDescription}
                onChange={handleChange}
                placeholder="What did you work on?"
                rows="3"
                textarea
                wide
              />
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 md:p-6">
            <h2 className="text-2xl font-medium text-gray-900 dark:text-gray-100">Education</h2>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <Field
                id="school"
                label="School / University"
                type="text"
                name="school"
                value={profile.school}
                onChange={handleChange}
                placeholder="University name"
              />

              <Field
                id="degree"
                label="Degree"
                type="text"
                name="degree"
                value={profile.degree}
                onChange={handleChange}
                placeholder="Bachelor's degree"
              />

              <Field
                id="field_of_study"
                label="Field of study"
                type="text"
                name="fieldOfStudy"
                value={profile.fieldOfStudy}
                onChange={handleChange}
                placeholder="Computer Science"
              />

              <Field
                id="graduation_year"
                label="Graduation year"
                type="text"
                name="graduationYear"
                value={profile.graduationYear}
                onChange={handleChange}
                placeholder="2026"
              />
            </div>
          </section>

          {status && (
            <p role="status" className="mt-6 text-sm font-medium text-green-700 dark:text-green-400">
              {status}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
