import { useLocation, useParams } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  SparklesIcon,
} from "../components/icons";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function PlaceholderPage({
  title,
  description,
  icon: Icon = SparklesIcon,
  eyebrow = "Migration in progress",
  primaryTo = "/profile",
  primaryLabel = "Go to profile",
  secondaryTo = "/",
  secondaryLabel = "Back home",
  children,
}) {
  usePageTitle(title);
  const location = useLocation();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 py-12 sm:px-6">
      <Card className="w-full overflow-hidden p-6 text-center sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand dark:bg-blue-950/60 dark:text-blue-300">
          <Icon className="h-7 w-7" />
        </span>
        <span className="mt-5 inline-flex rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
          {eyebrow}
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400">
          {description}
        </p>
        <p className="mx-auto mt-4 inline-flex max-w-full rounded-full bg-gray-100 px-3 py-1 font-mono text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          {location.pathname}
        </p>

        {children}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to={primaryTo}>
            {primaryLabel}
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
          <Button to={secondaryTo} variant="secondary">
            {secondaryLabel}
          </Button>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
          This route is already wired with React Router. The full page belongs
          to a later migration slice.
        </p>
      </Card>
    </main>
  );
}

export function DynamicPlaceholderPage({ mode = "detail" }) {
  const { id } = useParams();
  const isEdit = mode === "edit";

  return (
    <PlaceholderPage
      title={
        isEdit ? `Edit application #${id}` : `Application #${id}`
      }
      description={`The dynamic /applications/:id route is working. This page will load the saved application for ID "${id}" once the applications slice is migrated.`}
      icon={BriefcaseIcon}
      primaryTo="/applications"
      primaryLabel="Back to applications"
      secondaryTo="/profile"
      secondaryLabel="Open profile"
    >
      <p className="mx-auto mt-4 max-w-md rounded-lg border border-dashed border-gray-300 px-4 py-3 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
        URL parameter:{" "}
        <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
          {id}
        </span>
      </p>
    </PlaceholderPage>
  );
}
