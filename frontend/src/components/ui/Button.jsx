import { Link } from "react-router-dom";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-gray-950";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary:
    "border border-gray-200 bg-white text-brand hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300 dark:hover:bg-gray-800",
  light:
    "border border-white/20 bg-white text-brand hover:bg-blue-50 focus-visible:ring-white/50",
  outline:
    "border border-brand/30 bg-transparent text-brand hover:bg-brand-soft dark:border-blue-400/30 dark:text-blue-300 dark:hover:bg-blue-950/40",
  ghost:
    "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500/40",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = `${baseClasses} ${variants[variant] ?? variants.primary} ${
    sizes[size] ?? sizes.md
  } ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
