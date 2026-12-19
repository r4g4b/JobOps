import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { applications } from "../data/applications";
import { useLocalStorage } from "../hooks/useLocalStorage";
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

const activityTitles = {
  Saved: "Application saved",
  Applied: "Application submitted",
  Interviewing: "Moved to interviewing",
  Offered: "Offer received",
  Closed: "Application closed",
};

const activityDescriptions = {
  Saved: "This application has not been submitted yet.",
  Applied: "Applied through the company careers site.",
  Interviewing: "You are currently in the interview process.",
  Offered: "The company has extended an offer.",
  Closed: "This application is no longer active.",
};

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "details", label: "Details" },
];

function formatDate(value) {
  if (!value) {
    return "";
  }

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return dateFormatter.format(date);
}

function formatSalary(value) {
  if (!value) {
    return "Not provided";
  }

  return value.includes("/") ? value : `${value} / year`;
}

function SectionHeading({ children }) {
  return (
    <h2 className="border-l-4 border-[#1E5BB3] pl-3 text-lg font-bold sm:text-xl">
      {children}
    </h2>
  );
}

export default function ApplicationDetail() {
  const { id } = useParams();
  const application = applications.find((item) => item.id === Number(id));
  const [tab, setTab] = useSearchParamsState("tab", "overview");
  const [archivedIds, setArchivedIds] = useLocalStorage("jobops-archived", []);
  const activeTab = tabs.some((item) => item.id === tab) ? tab : "overview";
  const archived = application ? archivedIds.includes(application.id) : false;

  useEffect(() => {
    document.title = application
      ? `${application.role} at ${application.company} | JobOps`
      : "Application not found | JobOps";

    return () => {
      document.title = "JobOps";
    };
  }, [application]);

  if (!application) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Application not found
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          We could not find an application with this ID.
        </p>
        <Link
          to="/applications"
          className="mt-4 inline-block rounded-md bg-[#1E5BB3] px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#174a92]"
        >
          Back to applications
        </Link>
      </div>
    );
  }

  function toggleArchive() {
    setArchivedIds((ids) =>
      ids.includes(application.id)
        ? ids.filter((item) => item !== application.id)
        : [...ids, application.id],
    );
  }

  const appliedDate = formatDate(application.dateApplied);
  const activityDate = appliedDate || "Not submitted yet";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        to="/applications"
        className="text-sm text-[#1E5BB3] hover:underline dark:text-blue-400"
      >
        &larr; All applications
      </Link>

      <div className="mt-4 flex flex-col gap-3 pb-5 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {application.role}
            </h1>
            <span
              className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${
                statusStyles[application.status] ??
                "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
              }`}
            >
              {application.status}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            {application.company} · {application.location} · {application.type}
          </p>
        </div>
        <div className="flex w-full gap-2 md:w-auto md:shrink-0">
          <button
            type="button"
            onClick={toggleArchive}
            aria-pressed={archived}
            className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800 md:flex-none"
          >
            {archived ? "Restore application" : "Archive application"}
          </button>
          <Link
            to={`/applications/${application.id}/edit`}
            className="flex-1 rounded-md bg-[#1E5BB3] px-4 py-2 text-center text-sm font-medium text-white hover:bg-[#174a92] md:flex-none"
          >
            Edit application
          </Link>
        </div>
      </div>

      {archived && (
        <p
          role="status"
          className="mb-4 rounded-md bg-green-50 px-4 py-2 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400"
        >
          This application is archived. Select &quot;Restore application&quot; to
          bring it back.
        </p>
      )}

      <nav
        aria-label="Application sections"
        className="flex gap-4 overflow-x-auto border-b border-gray-200 text-sm dark:border-gray-800"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-current={activeTab === item.id ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 pb-3 transition-colors duration-200 ${
              activeTab === item.id
                ? "border-[#1E5BB3] font-medium text-[#1E5BB3] dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-gray-600 hover:text-[#1E5BB3] dark:text-gray-300 dark:hover:text-blue-400"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-4 divide-y divide-gray-200 dark:divide-gray-800 sm:mt-6">
        {activeTab === "overview" && (
          <>
            {application.status === "Interviewing" && (
              <section className="py-5 sm:p-6">
                <SectionHeading>Next interview</SectionHeading>
                <p className="mt-4 font-semibold">Interview stage in progress</p>
                <p className="mt-1 text-gray-700 dark:text-gray-300">
                  Add the date, time, meeting link, and interviewer so everything is
                  ready in one place.
                </p>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  Check your notes for prep work and questions you want to ask.
                </p>
                <Link
                  to={`/applications/${application.id}/edit`}
                  className="mt-3 inline-block text-[#1E5BB3] hover:underline dark:text-blue-400"
                >
                  Add interview details
                </Link>
              </section>
            )}

            <section className="py-5 sm:p-6">
              <SectionHeading>Notes</SectionHeading>
              {application.notes ? (
                <p className="mt-4 whitespace-pre-line text-gray-700 dark:text-gray-300">
                  {application.notes}
                </p>
              ) : (
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  No notes yet. Add what you want to remember about this role.
                </p>
              )}
              <Link
                to={`/applications/${application.id}/edit`}
                className="mt-3 inline-block text-[#1E5BB3] hover:underline dark:text-blue-400"
              >
                Edit notes
              </Link>
            </section>
          </>
        )}

        {activeTab === "activity" && (
          <section className="py-5 sm:p-6">
            <SectionHeading>Activity</SectionHeading>
            <ul className="mt-4 space-y-4">
              <li>
                <p className="text-xs text-gray-600 dark:text-gray-400">{activityDate}</p>
                <p className="font-semibold">
                  {activityTitles[application.status] ?? "Application updated"}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {activityDescriptions[application.status] ??
                    "This application was updated."}
                </p>
              </li>
              {application.notes && (
                <li>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{activityDate}</p>
                  <p className="font-semibold">Notes updated</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{application.notes}</p>
                </li>
              )}
            </ul>
          </section>
        )}

        {activeTab === "details" && (
          <>
            <section className="py-5 sm:p-6">
              <SectionHeading>Application details</SectionHeading>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-gray-600">Date applied</dt>
                  <dd>{appliedDate || "Not applied yet"}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Last updated</dt>
                  <dd>{appliedDate || "—"}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Salary range</dt>
                  <dd>{formatSalary(application.salary)}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Work type</dt>
                  <dd>{application.type}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Location</dt>
                  <dd>{application.location}</dd>
                </div>
              </dl>
              <a
                href="#"
                className="mt-4 inline-block text-sm text-[#1E5BB3] hover:underline"
              >
                View job posting
              </a>
            </section>

            <section className="py-5 sm:p-6">
              <SectionHeading>Contact</SectionHeading>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                No contact has been added for this application yet.
              </p>
              <Link
                to={`/applications/${application.id}/edit`}
                className="mt-2 inline-block text-sm text-[#1E5BB3] hover:underline"
              >
                Add a contact
              </Link>
            </section>

            <section className="py-5 sm:p-6">
              <SectionHeading>Documents</SectionHeading>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                No documents are attached to this application.
              </p>
              <Link
                to={`/applications/${application.id}/edit`}
                className="mt-2 inline-block text-sm text-[#1E5BB3] hover:underline"
              >
                Add documents
              </Link>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
