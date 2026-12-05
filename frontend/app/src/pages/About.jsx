import { Link } from "react-router-dom";
import PublicPage from "../components/PublicPage";

export default function About() {
  return (
    <PublicPage
      title="About JobOps"
      intro="JobOps is a simple job application tracker built to make the job search feel less overwhelming."
    >
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Why we built JobOps
        </h2>
        <p className="mt-2">
          Applying for jobs means keeping track of a lot: where you applied,
          who you spoke to, and what comes next. JobOps brings all of that into
          one place so nothing falls through the cracks.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          What you can do
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Save every job application in one place.</li>
          <li>Track each application from applied to offer.</li>
          <li>Keep notes and reminders next to each opportunity.</li>
          <li>See your progress at a glance on your dashboard.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Our goal
        </h2>
        <p className="mt-2">
          We want every job seeker to feel organized, prepared, and in control
          of their search. Start with one application and build from there.
        </p>
        <p className="mt-3">
          <Link
            to="/register"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            Create your free account
          </Link>{" "}
          or{" "}
          <Link
            to="/contact"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            get in touch
          </Link>
          .
        </p>
      </section>
    </PublicPage>
  );
}
