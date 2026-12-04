import { getInitials } from "../../lib/format";

const sizeClasses = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-xl",
};

export default function Avatar({ name, size = "lg", className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-brand ring-1 ring-brand/10 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-800 ${sizeClasses[size] ?? sizeClasses.lg} ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}
