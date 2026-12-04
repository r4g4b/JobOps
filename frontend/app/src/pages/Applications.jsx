import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { applications } from "../data/applications";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const statusStyles = {
  Saved: "bg-gray-100 text-gray-600",
  Applied: "bg-blue-50 text-[#1E5BB3]",
  Interviewing: "bg-amber-50 text-amber-700",
  Offered: "bg-green-50 text-green-700",
  Closed: "bg-gray-100 text-gray-600",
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

function newestFirst(a, b) {
  return (b.dateApplied || "").localeCompare(a.dateApplied || "");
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
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-left text-sm md:min-w-[700px]">
        <thead className="bg-gray-50 text-xs text-gray-500">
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
            <tr className="border-t border-gray-200">
              <td
                colSpan="5"
                className="px-4 py-8 text-center text-sm text-gray-500"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((application) => (
              <tr
                key={application.id}
                onClick={() => navigate(`/applications/${application.id}`)}
                className="cursor-pointer border-t border-gray-200 transition-colors duration-200 hover:bg-gray-50"
              >
                <td className="px-3 py-3 sm:px-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gray-100 text-xs font-medium">
                      {application.company.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <Link
                        to={`/applications/${application.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="font-medium hover:text-[#1E5BB3] hover:underline"
                      >
                        {application.company}
                      </Link>
                      <p className="text-xs text-gray-500">{application.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <p className="font-medium">{application.role}</p>
                  <p className="text-xs text-gray-500">
                    {application.location}
                  </p>
                </td>
                <td className="px-3 py-3 sm:px-4">
                  <StatusBadge status={application.status} />
                </td>
                <td className="hidden px-3 py-3 text-xs text-gray-500 sm:px-4 md:table-cell">
                  {formatDate(application.dateApplied)}
                </td>
                <td className="hidden px-3 py-3 text-xs text-gray-500 sm:px-4 md:table-cell">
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
  useEffect(() => {
    document.title = "My Applications | JobOps";

    return () => {
      document.title = "JobOps";
    };
  }, []);

  const sortedApplications = [...applications].sort(newestFirst);
  const inProgress = sortedApplications.filter(
    (application) => application.status !== "Closed",
  );
  const closed = sortedApplications.filter(
    (application) => application.status === "Closed",
  );
  const featuredApplication = sortedApplications[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-medium sm:text-3xl">My applications</h1>
          <p className="mt-2 text-sm text-gray-500">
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

      <nav
        aria-label="Application groups"
        className="mt-6 flex gap-4 overflow-x-auto border-b border-gray-200 text-sm sm:mt-8 sm:gap-6"
      >
        <a
          href="#all"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3]"
        >
          All applications{" "}
          <span className="text-xs text-gray-500">{applications.length}</span>
        </a>
        <a
          href="#in-progress"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3]"
        >
          In progress{" "}
          <span className="text-xs text-gray-500">{inProgress.length}</span>
        </a>
        <a
          href="#closed"
          className="whitespace-nowrap pb-3 text-gray-600 hover:text-[#1E5BB3]"
        >
          Closed <span className="text-xs text-gray-500">{closed.length}</span>
        </a>
      </nav>

      <section id="all" className="mt-8 scroll-mt-6">
        <h2 className="mb-3 text-lg font-medium">All applications</h2>
        <ApplicationsTable
          rows={sortedApplications}
          emptyMessage="You have not added any applications yet."
        />
        <p className="mt-4 text-xs text-gray-500">
          Showing all {sortedApplications.length}{" "}
          {sortedApplications.length === 1 ? "application" : "applications"}
        </p>
      </section>

      <section id="in-progress" className="mt-8 scroll-mt-6 sm:mt-12">
        <h2 className="mb-3 text-lg font-medium">In progress</h2>
        <ApplicationsTable
          rows={inProgress}
          emptyMessage="No applications are currently in progress."
        />
        <p className="mt-4 text-xs text-gray-500">
          Showing all {inProgress.length} in-progress{" "}
          {inProgress.length === 1 ? "application" : "applications"}
        </p>
      </section>

      <section id="closed" className="mt-8 scroll-mt-6 sm:mt-12">
        <h2 className="mb-3 text-lg font-medium">Closed</h2>
        <ApplicationsTable
          rows={closed}
          emptyMessage="No closed applications yet."
        />
        <p className="mt-4 text-xs text-gray-500">
          Showing all {closed.length} closed{" "}
          {closed.length === 1 ? "application" : "applications"}
        </p>
      </section>
    </div>
  );
}
