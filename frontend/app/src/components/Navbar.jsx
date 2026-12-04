import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/applications", label: "Applications" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];

export default function Navbar() {
  return (
    <header className="flex flex-col gap-2 border-b border-gray-300 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between">
      <NavLink to="/" className="shrink-0">
        <img
          src="/assets/jobops-logo.svg"
          alt="JobOps"
          className="h-7 sm:h-8"
        />
      </NavLink>
      <nav>
        <ul className="flex flex-wrap gap-1 text-sm sm:gap-2 sm:text-base">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-md px-2 py-2 hover:bg-gray-200 sm:px-3 ${
                    isActive ? "font-bold text-[#1E5BB3]" : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
