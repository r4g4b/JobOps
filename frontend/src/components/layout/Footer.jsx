import { Link } from "react-router-dom";
import { footerLinks, footerSocialLinks } from "../../data/siteData";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <nav
          className="flex flex-col items-center gap-1 text-sm font-medium text-gray-600 md:flex-row md:flex-wrap md:justify-center dark:text-gray-400"
          aria-label="Footer"
        >
          {footerLinks.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className="rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-gray-100 hover:text-brand dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-gray-100 hover:text-brand dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {footerSocialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              title={link.label}
              aria-label={link.label}
              className="rounded-md border border-gray-300 bg-white p-2 transition-colors duration-200 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-100 dark:hover:bg-white"
            >
              <img
                src={link.icon}
                alt=""
                className="block h-5 w-5 object-contain"
              />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 py-4 dark:border-gray-800">
        <p className="mx-auto max-w-6xl px-4 text-center text-xs text-gray-500 sm:px-6 dark:text-gray-500">
          © {new Date().getFullYear()} JobOps. Built for a calmer job search.
        </p>
      </div>
    </footer>
  );
}
