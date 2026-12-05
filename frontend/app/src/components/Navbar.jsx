import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/applications", label: "Applications" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];

export default function Navbar() {
  return (
    <header className="flex flex-col gap-2 border-b border-gray-300 px-4 py-3 dark:border-gray-800 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center justify-between gap-3">
        <NavLink to="/" className="shrink-0">
          <img
            src="/assets/jobops-logo.svg"
            alt="JobOps"
            className="h-7 sm:h-8"
          />
        </NavLink>
        <div className="md:hidden">
          <ThemeToggle />
        </div>
      </div>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
        <nav>
          <ul className="flex flex-wrap gap-1 text-sm sm:gap-2 sm:text-base">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block rounded-md px-2 py-2 transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-gray-800 sm:px-3 ${
                      isActive
                        ? "font-bold text-[#1E5BB3] dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-200"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
