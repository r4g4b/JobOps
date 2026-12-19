import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { registerUser } from "../services/auth";

const socials = [
  { name: "Google", icon: "/assets/google.svg" },
  { name: "GitHub", icon: "/assets/github_light.svg" },
  { name: "LinkedIn", icon: "/assets/linkedin.svg" },
];

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agree: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};

  if (!form.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  } else if (form.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!form.agree) {
    errors.agree = "Please accept the Terms of Service and Privacy Policy.";
  }

  return errors;
}

function Field({ id, label, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-base font-medium dark:text-gray-100">
        {label}
      </label>
      <input
        id={id}
        {...inputProps}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`block w-full rounded-md border bg-white px-3 py-2.5 text-gray-900 duration-200 placeholder:text-gray-400 focus:border-[#1E5BB3] focus:outline-none focus:ring-2 focus:ring-[#1E5BB3]/30 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 ${
          error ? "border-red-500" : "border-gray-300 dark:border-gray-700"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Create Your JobOps Account";

    return () => {
      document.title = "JobOps";
    };
  }, []);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const result = registerUser({
      name: form.fullName,
      email: form.email,
      password: form.password,
    });

    if (!result.ok) {
      setErrors({ email: result.error });
      return;
    }

    navigate("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <header className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="shrink-0">
          <img
            src="/assets/jobops-logo.svg"
            alt="JobOps home"
            className="h-12 w-auto"
          />
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-4 sm:text-base">
          <ThemeToggle />
          <Link
            to="/login"
            className="rounded-md px-3 py-2 text-gray-900 transition-all duration-300 hover:bg-gray-200 hover:text-black dark:text-gray-100 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-blue-600 px-4 py-2 text-white duration-300 hover:bg-[#174a92]"
          >
            Create an Account
          </Link>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 md:gap-16">
        <aside className="order-2 md:order-1">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            A faster way to your dream job
          </h1>
          <p className="mt-6 text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
            JobOps turns the chaos of job hunting into a clear and simple
            journey. Your next big opportunity should not get lost in a pile of
            tabs and emails, so we bring your entire search into one organized
            space. Discover openings that fit you, apply in a few clicks, and
            watch every application move forward. From the first spark of
            interest to the moment the offer letter lands, JobOps keeps you
            confident and always one step ahead.
          </p>
        </aside>

        <section className="order-1 w-full rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm sm:p-6 md:order-2">
          <div className="flex justify-center gap-4 sm:gap-6">
            {socials.map((social) => (
              <button
                key={social.name}
                type="button"
                title={`Sign up with ${social.name}`}
                aria-label={`Sign up with ${social.name}`}
                className="rounded-md border border-gray-300 dark:border-gray-700 p-2 duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  className={
                    social.name === "GitHub"
                      ? "block h-5 dark:invert"
                      : "block h-5"
                  }
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 py-6 text-base text-gray-500 dark:text-gray-400">
            <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
            <span>Or</span>
            <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Field
              id="full_name"
              label="Full Name"
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
              placeholder="Enter Your Full Name"
              error={errors.fullName}
            />

            <Field
              id="email"
              label="Email Address"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="Enter Your Email Address"
              error={errors.email}
            />

            <Field
              id="password"
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Choose A Strong Password"
              error={errors.password}
            />

            <Field
              id="confirm_password"
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Confirm Your Password"
              error={errors.confirmPassword}
            />

            <div>
              <label className="flex items-start gap-2 text-base text-gray-600 dark:text-gray-400">
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                  aria-invalid={errors.agree ? "true" : undefined}
                  aria-describedby={errors.agree ? "agree-error" : undefined}
                  className="mt-1 rounded border-gray-300 dark:border-gray-700 accent-[#1E5BB3]"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-[#1E5BB3] dark:text-blue-400 underline hover:text-[#174a92] dark:hover:text-blue-300"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-[#1E5BB3] dark:text-blue-400 underline hover:text-[#174a92] dark:hover:text-blue-300"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.agree && (
                <p id="agree-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.agree}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#1E5BB3] px-4 py-2.5 font-semibold text-white duration-200 hover:bg-[#174a92] focus:outline-none focus:ring-2 focus:ring-[#1E5BB3]/40"
            >
              Create Account
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-[#1E5BB3] hover:underline dark:text-blue-400"
            >
              Log in
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
