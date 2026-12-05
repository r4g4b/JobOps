import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    let valid = true;

    if (email === "") {
      setEmailError("Email is required");
      valid = false;
    } else if (!email.includes("@")) {
      setEmailError("Enter a valid email");
      valid = false;
    } else {
      setEmailError("");
    }

    if (password === "") {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      navigate("/dashboard");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/assets/jobops-logo.svg"
              alt="JobOps home"
              className="h-7 w-auto sm:h-8"
            />
          </Link>
          <div className="flex items-center gap-2 text-sm sm:gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="font-medium text-[#1E5BB3] underline underline-offset-4 dark:text-blue-400"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="whitespace-nowrap rounded-md bg-[#1E5BB3] px-3 py-2 font-medium text-white duration-200 hover:bg-[#174a92] sm:px-4"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 md:grid-cols-2 md:gap-16">
        <section className="order-2 md:order-1">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
            Welcome back
          </h1>
          <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300 sm:mt-6">
            <li>
              <span className="mr-2 text-[#1E5BB3] dark:text-blue-400">-</span>One place for every
              opportunity
            </li>
            <li>
              <span className="mr-2 text-[#1E5BB3] dark:text-blue-400">-</span>A clearer view of
              your progress
            </li>
            <li>
              <span className="mr-2 text-[#1E5BB3] dark:text-blue-400">-</span>Your job search
              stays yours
            </li>
          </ul>
        </section>

        <section className="order-1 mx-auto w-full max-w-md md:order-2 md:mx-0 md:justify-self-end">
          <div className="flex justify-center gap-5">
            <a
              href="#"
              title="Log in with Google"
              aria-label="Log in with Google"
              className="rounded-md border border-gray-300 p-2 duration-200 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <img
                src="/assets/google.svg"
                alt="Google"
                className="block h-5"
              />
            </a>
            <a
              href="#"
              title="Log in with GitHub"
              aria-label="Log in with GitHub"
              className="rounded-md border border-gray-300 p-2 duration-200 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <img
                src="/assets/github_light.svg"
                alt="GitHub"
                className="block h-5 dark:invert"
              />
            </a>
            <a
              href="#"
              title="Log in with LinkedIn"
              aria-label="Log in with LinkedIn"
              className="rounded-md border border-gray-300 p-2 duration-200 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <img
                src="/assets/linkedin.svg"
                alt="LinkedIn"
                className="block h-5"
              />
            </a>
          </div>

          <div className="flex items-center gap-3 py-5 text-base text-gray-500 dark:text-gray-400 sm:py-6">
            <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
            <span>Or</span>
            <hr className="flex-1 border-t border-gray-300 dark:border-gray-700" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 duration-200 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
              />
              {emailError && (
                <p className="mt-1 text-sm text-red-700 dark:text-red-400">{emailError}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 duration-200 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
              />
              {passwordError && (
                <p className="mt-1 text-sm text-red-700 dark:text-red-400">{passwordError}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-gray-300 accent-[#1E5BB3] dark:border-gray-600"
                />
                Remember me
              </label>
              <a
                href="#"
                className="text-[#1E5BB3] hover:underline dark:text-blue-400"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#1E5BB3] px-4 py-3 text-sm font-medium text-white duration-200 hover:bg-[#174a92] sm:py-2.5"
            >
              Log in
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-700 dark:text-gray-300">
            New to JobOps?{" "}
            <Link
              to="/register"
              className="font-medium text-[#1E5BB3] hover:underline dark:text-blue-400"
            >
              Create an account
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
