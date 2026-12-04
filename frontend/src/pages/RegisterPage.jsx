import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProfile } from "../context/ProfileContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { registerBenefits } from "../data/siteData";
import { createDefaultProfile } from "../data/profileData";
import { formatMonthYear } from "../lib/format";
import {
  getPasswordStrength,
  validateRegister,
} from "../lib/validation";
import { CheckIcon } from "../components/icons";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import CheckboxField from "../components/ui/CheckboxField";
import InputField from "../components/ui/InputField";
import PasswordField from "../components/ui/PasswordField";
import SocialAuthButtons from "../components/ui/SocialAuthButtons";

const initialValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

export default function RegisterPage() {
  usePageTitle("Create your account");
  const navigate = useNavigate();
  const { register } = useAuth();
  const { saveProfile } = useProfile();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [socialNotice, setSocialNotice] = useState("");
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const strength = getPasswordStrength(values.password);
  const hasErrors = Object.keys(errors).length > 0;

  function handleChange(event) {
    const { name, type, checked, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => {
      if (!current[name] && !(name === "password" && current.confirmPassword)) {
        return current;
      }

      const next = { ...current };
      delete next[name];
      if (name === "password") delete next.confirmPassword;
      return next;
    });
  }

  function handleBlur(event) {
    const { name } = event.target;
    const nextErrors = validateRegister(values);

    setErrors((current) => {
      const next = { ...current };
      if (nextErrors[name]) {
        next[name] = nextErrors[name];
      } else {
        delete next[name];
      }
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);

    const nextErrors = validateRegister(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    const newUser = register(values);

    saveProfile(
      createDefaultProfile({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        memberSince: formatMonthYear(newUser.joinedAt),
      }),
    );

    navigate("/profile", {
      replace: true,
      state: { justRegistered: true },
    });
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 md:gap-16 md:py-12">
      <aside className="order-2 md:order-1">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand dark:text-blue-300">
          Join JobOps
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          A faster way to your dream job
        </h1>
        <p className="mt-6 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          JobOps turns the chaos of job hunting into a clear and simple journey.
          Your next big opportunity should not get lost in a pile of tabs and
          emails, so we bring your entire search into one organized space.
        </p>
        <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          Discover openings that fit you, apply in a few clicks, and watch every
          application move forward. From the first spark of interest to the
          offer letter, JobOps keeps you confident and one step ahead.
        </p>

        <ul className="mt-6 space-y-3">
          {registerBenefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </aside>

      <section className="order-1 w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 md:order-2 md:p-8 dark:border-gray-800 dark:bg-gray-900">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Create your account
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            It takes less than a minute.
          </p>
        </div>

        <div className="mt-6">
          <SocialAuthButtons
            action="Sign up"
            onSelect={(provider) =>
              setSocialNotice(
                `${provider.label} sign-up is not connected in this demo. Use the form below to create your account.`,
              )
            }
          />
        </div>

        {socialNotice && (
          <Alert
            variant="info"
            className="mt-5"
            onDismiss={() => setSocialNotice("")}
          >
            {socialNotice}
          </Alert>
        )}

        <div className="flex items-center gap-3 py-6 text-sm text-gray-500 dark:text-gray-400">
          <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
          <span>Or</span>
          <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
        </div>

        {submitAttempted && hasErrors && (
          <Alert variant="error" className="mb-5">
            Please fix the highlighted fields and try again.
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <InputField
            id="fullName"
            name="fullName"
            label="Full name"
            required
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.fullName}
          />

          <InputField
            id="email"
            name="email"
            label="Email address"
            required
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
          />

          <div>
            <PasswordField
              id="password"
              name="password"
              label="Password"
              required
              autoComplete="new-password"
              placeholder="Choose a strong password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              hint="At least 8 characters with a letter and a number."
            />

            {values.password && (
              <div className="mt-2" aria-live="polite">
                <div className="flex gap-1" aria-hidden="true">
                  {[0, 1, 2, 3].map((index) => (
                    <span
                      key={index}
                      className={`h-1 flex-1 rounded-full ${
                        index < strength.score
                          ? strength.tone
                          : "bg-gray-200 dark:bg-gray-700"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Password strength:{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {strength.label}
                  </span>
                </p>
              </div>
            )}
          </div>

          <PasswordField
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm password"
            required
            autoComplete="new-password"
            placeholder="Confirm your password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.confirmPassword}
          />

          <CheckboxField
            id="acceptedTerms"
            name="acceptedTerms"
            checked={values.acceptedTerms}
            onChange={handleChange}
            error={errors.acceptedTerms}
          >
            <span className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              I agree to the{" "}
              <Link
                to="/terms"
                onClick={(event) => event.stopPropagation()}
                className="font-medium text-brand underline hover:text-brand-dark dark:text-blue-300"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy"
                onClick={(event) => event.stopPropagation()}
                className="font-medium text-brand underline hover:text-brand-dark dark:text-blue-300"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </CheckboxField>

          <Button type="submit" size="lg" className="w-full">
            Create account
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-700 dark:text-gray-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-brand hover:underline dark:text-blue-300"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
