import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { appNavLinks } from "../../data/siteData";
import { useAuth } from "../../context/AuthContext";
import { MenuIcon, XIcon } from "../icons";
import Logo from "../ui/Logo";

const appLinkClasses = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? "bg-brand text-white hover:bg-brand-dark"
      : "text-gray-700 hover:bg-gray-100 hover:text-brand dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
  }`;

const mobileLinkClasses = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? "bg-brand text-white"
      : "text-gray-700 hover:bg-gray-100 hover:text-brand dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
  }`;

export default function Navbar({ variant = "app" }) {
  const isMarketing = variant === "marketing";
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handlePointerDown(event) {
      if (
        menuRef.current?.contains(event.target) ||
        buttonRef.current?.contains(event.target)
      ) {
        return;
      }
      setMobileOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`relative w-full border-b ${
        isMarketing
          ? "border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80"
          : "border-gray-300 bg-white dark:border-gray-800 dark:bg-gray-950"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Logo
          imageClassName={
            isMarketing ? "h-9 w-auto sm:h-10" : "h-10 w-auto sm:h-12"
          }
        />

        {isMarketing ? (
          <nav
            className="flex items-center gap-1 sm:gap-3"
            aria-label="Account"
          >
            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand underline underline-offset-4 dark:text-blue-300"
                        : "text-gray-600 hover:bg-gray-100 hover:text-brand dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
                    }`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors sm:px-4 sm:text-sm ${
                      isActive
                        ? "bg-brand-dark"
                        : "bg-brand hover:bg-brand-dark"
                    }`
                  }
                >
                  Profile
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand underline underline-offset-4 dark:text-blue-300"
                        : "text-brand hover:bg-gray-100 dark:text-blue-300 dark:hover:bg-gray-800"
                    }`
                  }
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors sm:px-4 sm:text-sm ${
                      isActive
                        ? "bg-brand-dark"
                        : "bg-brand hover:bg-brand-dark"
                    }`
                  }
                >
                  Get started
                </NavLink>
              </>
            )}
          </nav>
        ) : (
          <>
            <nav className="hidden md:block" aria-label="Main">
              <ul className="flex items-center gap-1 lg:gap-2">
                {appNavLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} className={appLinkClasses}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              ref={buttonRef}
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 md:hidden dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
            >
              {mobileOpen ? (
                <XIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>

            {mobileOpen && (
              <nav
                ref={menuRef}
                id="mobile-navigation"
                className="absolute right-4 top-full z-30 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-xl md:hidden dark:border-gray-800 dark:bg-gray-900"
                aria-label="Mobile"
              >
                <ul className="flex flex-col gap-1">
                  {appNavLinks.map((link) => (
                    <li key={link.to}>
                      <NavLink to={link.to} className={mobileLinkClasses}>
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </>
        )}
      </div>
    </header>
  );
}
