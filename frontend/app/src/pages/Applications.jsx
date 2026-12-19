import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { applications, STATUSES, TYPES } from "../data/applications";
import { useDebounce } from "../hooks/useDebounce";
import { useSearchParamsState } from "../hooks/useSearchParamsState";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const statusStyles = {
  Saved: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
  Applied: "bg-blue-50 text-[#1E5BB3] dark:bg-blue-950/40 dark:text-blue-400",
  Interviewing: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  Offered: "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400",
  Closed: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
};

const sorters = {
  newest: (a, b) => (b.dateApplied || "").localeCompare(a.dateApplied || ""),
  oldest: (a, b) =>
    (a.dateApplied || "9999-12-31").localeCompare(b.dateApplied || "9999-12-31"),
  company: (a, b) => a.company.localeCompare(b.company),
};

function formatDate(value) {
  if (!value) {
    return "—";
  }

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return dateFormatter.format(date);
}

function StatusBadge({ status }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${
        statusStyles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function ApplicationsTable({ rows, emptyMessage }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
      <table className="w-full text-left text-sm md:min-w-[700px]">
        <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-gray-900 dark:text-gray-400">
          <tr>
            <th className="px-3 py-3 font-medium sm:px-4">Company</th>
            <th className="px-3 py-3 font-medium sm:px-4">Role</th>
            <th className="px-3 py-3 font-medium sm:px-4">Status</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Date applied
            </th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Last updated
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr className="border-t border-gray-200 dark:border-gray-800">
              <td
                colSpan="5"
                className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((application) => (
              <tr
                key={application.id}
                onClick={() => navigate(`/applications/${application.id}`)}
                className="cursor-pointer border-t border-gray-200 transition-colors duration-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
              >
                <td className="px-3 py-3 sm:px-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gray-100 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                      {application.company.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <Link
                        to={`/applications/${application.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="font-medium hover:text-[#1E5BB3] hover:underline dark:hover:text-blue-400"
                      >
                        {application.company}
                      </Link>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{application.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <p className="font-medium">{application.role}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {application.location}
                  </p>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <StatusBadge status={application.status} />
                </td>
                <td className="hidden px-3 py-3 text-xs text-gray-500 dark:text-gray-400 sm:px-4 md:table-cell">
                  {formatDate(application.dateApplied)}
                </td>
                <td className="hidden px-3 py-3 text-xs text-gray-500 dark:text-gray-400 sm:px-4 md:table-cell">
                  {formatDate(application.dateApplied)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function Applications() {
  const [, setParams] = useSearchParams();
  const [query, setQuery] = useSearchParamsState("q", "");
  const [status, setStatus] = useSearchParamsState("status", "All");
  const [type, setType] = useSearchParamsState("type", "All");
  const [sort, setSort] = useSearchParamsState("sort", "newest");
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    document.title = "My Applications | JobOps";

    return () => {
      document.title = "JobOps";
    };
  }, []);

  const term = debouncedQuery.trim().toLowerCase();

  const visible = applications.filter((application) => {
    const text =
      `${application.company} ${application.role} ${application.location}`.toLowerCase();

    return (
      (!term || text.includes(term)) &&
      (status === "All" || application.status === status) &&
      (type === "All" || application.type === type)
    );
  });

  const sortedApplications = [...visible].sort(sorters[sort] ?? sorters.newest);
  const inProgress = sortedApplications.filter(
    (application) => application.status !== "Closed",
  );
  const closed = sortedApplications.filter(
    (application) => application.status === "Closed",
  );
  const featuredApplication = sortedApplications[0];
  const hasFilters =
    query !== "" || status !== "All" || type !== "All" || sort !== "newest";
  const emptyMessage = hasFilters
    ? "No applications match your filters."
    : "You have not added any applications yet.";

  function clearFilters() {
    setParams({}, { replace: true });
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-medium sm:text-3xl">My applications</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Check the history of your applications.
          </p>
        </div>
        <Link
          to={
            featuredApplication
              ? `/applications/${featuredApplication.id}`
              : "/applications/new"
          }
          className="w-full rounded-md bg-[#1E5BB3] px-5 py-2 text-center text-sm text-white transition-colors duration-200 hover:bg-[#174a92] sm:w-auto"
        >
          View application details
        </Link>
      </section>

      <section className="mt-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:mt-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1 text-xs text-gray-500 dark:text-gray-400">
            Search
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Company, role, or location"
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1E5BB3] focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs text-gray-500 dark:text-gray-400">
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#1E5BB3] focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
            >
              <option value="All">All statuses</option>
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs text-gray-500 dark:text-gray-400">
            Type
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#1E5BB3] focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
            >
              <option value="All">All types</option>
              {TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs text-gray-500 dark:text-gray-400">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#1E5BB3] focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="company">Company A-Z</option>
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
          <p>
            Showing {sortedApplications.length} of {applications.length} applications
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="font-medium text-[#1E5BB3] hover:underline dark:text-blue-400"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      <nav
        aria-label="Application groups"
        className="mt-6 flex gap-4 overflow-x-auto border-b border-gray-200 text-sm dark:border-gray-800 sm:mt-8 sm:gap-6"
      >
        <a
          href="#all"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3] dark:text-gray-300 dark:hover:text-blue-400"
        >
          All applications{" "}
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {sortedApplications.length}
          </span>
        </a>
        <a
          href="#in-progress"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3] dark:text-gray-300 dark:hover:text-blue-400"
        >
          In progress{" "}
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {inProgress.length}
          </span>
        </a>
        <a
          href="#closed"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3] dark:text-gray-300 dark:hover:text-blue-400"
        >
          Closed{" "}
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {closed.length}
          </span>
        </a>
      </nav>

      <section id="all" className="mt-8 scroll-mt-6">
        <h2 className="mb-3 text-lg font-medium">All applications</h2>
        <ApplicationsTable
          rows={sortedApplications}
          emptyMessage={emptyMessage}
        />
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Showing {sortedApplications.length}{" "}
          {sortedApplications.length === 1 ? "application" : "applications"}
        </p>
      </section>

      <section id="in-progress" className="mt-8 scroll-mt-6 sm:mt-12">
        <h2 className="mb-3 text-lg font-medium">In progress</h2>
        <ApplicationsTable rows={inProgress} emptyMessage={emptyMessage} />
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Showing {inProgress.length} in-progress{" "}
          {inProgress.length === 1 ? "application" : "applications"}
        </p>
      </section>

      <section id="closed" className="mt-8 scroll-mt-6 sm:mt-12">
        <h2 className="mb-3 text-lg font-medium">Closed</h2>
        <ApplicationsTable rows={closed} emptyMessage={emptyMessage} />
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Showing {closed.length} closed{" "}
          {closed.length === 1 ? "application" : "applications"}
        </p>
      </section>
    </div>
  );
}
