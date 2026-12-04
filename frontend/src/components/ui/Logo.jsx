import { Link } from "react-router-dom";

export default function Logo({
  className = "",
  imageClassName = "h-10 w-auto sm:h-12",
}) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${className}`}
      aria-label="JobOps home"
    >
      <img
        src="/assets/jobops-logo.svg"
        alt=""
        className={`${imageClassName} dark:hidden`}
      />
      <img
        src="/assets/jobops-logo-dark.svg"
        alt=""
        className={`hidden ${imageClassName} dark:block`}
      />
    </Link>
  );
}
