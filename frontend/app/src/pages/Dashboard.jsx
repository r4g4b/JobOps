import { useEffect } from "react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Total applications", value: 24, note: "6 this week" },
  { label: "Interviewing", value: 5, note: "Moving forward" },
  { label: "Offers", value: 1, note: "Worth celebrating" },
  { label: "In progress", value: 20, note: "Active opportunities" },
];

const pipeline = [
  { stage: "Applied", count: 14 },
  { stage: "Interviewing", count: 5 },
  { stage: "Offer", count: 1 },
  { stage: "Closed", count: 4 },
];

const suggestedForms = [
  {
    title: "Add a new application",
    description: "Save the company, role, and date of a job you just applied to.",
  },
  {
    title: "Add interview details",
    description: "Write down the date, time, and people you will meet.",
  },
  {
    title: "Set a follow-up reminder",
    description: "Remind yourself to check in so nothing gets forgotten.",
  },
];

export default function Dashboard() {
  useEffect(() => {
    document.title = "Dashboard | JobOps";
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-medium sm:text-3xl">
            A clear view of your search
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Welcome back, Ahmed. Here&apos;s where things stand.
          </p>
        </div>
        <Link
          to="/applications"
          className="w-full rounded-md bg-[#1E5BB3] px-5 py-2 text-center text-sm text-white transition-colors duration-200 hover:bg-[#174a92] sm:w-auto"
        >
          + View application
        </Link>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900 sm:p-4"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="mt-2 text-2xl font-medium sm:text-3xl">{stat.value}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{stat.note}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
        <h2 className="text-lg font-medium text-black dark:text-gray-100">Application pipeline</h2>
        <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          24 applications · All time · As of Oct 23, 2026
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="bg-black text-white dark:bg-gray-800">
                <th className="px-4 py-2 font-medium">Stage</th>
                <th className="px-4 py-2 text-right font-medium">Applications</th>
              </tr>
            </thead>

            <tbody className="text-black dark:text-gray-200">
              {pipeline.map((row) => (
                <tr key={row.stage} className="border-b border-gray-200 dark:border-gray-800">
                  <td className="px-4 py-2">{row.stage}</td>
                  <td className="px-4 py-2 text-right">{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-lg font-medium">Suggested forms for you</h3>

        <div className="mt-4 flex flex-col gap-3">
          {suggestedForms.map((form, index) => (
            <div
              key={form.title}
              className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:items-center sm:gap-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gray-100 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-medium">{form.title}</h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{form.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
