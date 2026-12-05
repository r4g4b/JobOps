import { Link } from "react-router-dom";
import Footer from "./Footer";
import ThemeToggle from "./ThemeToggle";

export default function PublicPage({ title, intro, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="flex items-center justify-between gap-3 border-b-2 border-gray-300 px-4 py-2 dark:border-gray-800 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src="/assets/jobops-logo.svg"
            alt="JobOps Logo"
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          <ThemeToggle />
          <Link
            to="/login"
            className="rounded-md px-2 py-2 text-sm text-[#1E5BB3] transition-colors duration-200 hover:bg-gray-100 dark:text-blue-400 dark:hover:bg-gray-800"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-[#1E5BB3] px-3 py-2 text-xs text-white transition-colors duration-200 hover:bg-[#174a92] sm:px-4 sm:text-sm"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="text-3xl font-medium sm:text-4xl">{title}</h1>
          {intro && (
            <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400 sm:text-base">
              {intro}
            </p>
          )}
          <div className="mt-8 space-y-8 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
