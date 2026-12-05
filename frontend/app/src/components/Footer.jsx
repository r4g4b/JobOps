import { Link } from "react-router-dom";

const footerLinks = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact Us" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
];

const socials = [
  { name: "GitHub", icon: "/assets/github_light.svg" },
  { name: "Facebook", icon: "/assets/facebook-icon.svg" },
  { name: "LinkedIn", icon: "/assets/linkedin.svg" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-5 sm:px-6 md:flex-row md:justify-between md:gap-6 md:py-6">
        <nav className="flex flex-col items-center gap-1 text-sm font-medium text-gray-600 md:flex-row">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-gray-100 hover:text-[#1E5BB3]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.name}
              href="#"
              title={s.name}
              aria-label={s.name}
              className="rounded-md border border-gray-300 p-2 transition-colors duration-200 hover:bg-gray-100"
            >
              <img src={s.icon} alt={s.name} className="block h-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
