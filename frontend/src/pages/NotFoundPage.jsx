import { useLocation } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import { HomeIcon, SearchIcon } from "../components/icons";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  usePageTitle("Page not found");
  const location = useLocation();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6">
      <div className="w-full text-center">
        <p className="text-7xl font-extrabold tracking-tight text-brand/20 dark:text-blue-400/20">
          404
        </p>
        <span className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          <SearchIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
          We could not find that page
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400">
          The page{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {location.pathname}
          </code>{" "}
          does not exist. It may have moved, or the link may be out of date.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/">
            <HomeIcon className="h-4 w-4" />
            Back home
          </Button>
          <Button to="/profile" variant="secondary">
            Go to profile
          </Button>
        </div>
      </div>
    </main>
  );
}
