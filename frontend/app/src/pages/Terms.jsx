import PublicPage from "../components/PublicPage";

export default function Terms() {
  return (
    <PublicPage
      title="Terms of Service"
      intro="These terms explain the rules for using JobOps. By using the service, you agree to them. Last updated: December 5, 2026."
    >
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Using JobOps
        </h2>
        <p className="mt-2">
          JobOps is a personal job application tracker. You agree to use it only
          for lawful purposes and not to interfere with the service or other
          users.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Your account
        </h2>
        <p className="mt-2">
          You are responsible for keeping your account details secure and for
          all activity that happens under your account. Please let us know if
          you notice any unauthorized use.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Your content
        </h2>
        <p className="mt-2">
          You keep ownership of the information you add to JobOps, including
          your applications and notes. You give us permission to store and
          display it so we can provide the service to you.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Availability and changes
        </h2>
        <p className="mt-2">
          We may update, pause, or improve JobOps over time, and we may update
          these terms as the service changes. Continued use of JobOps means you
          accept the latest version of these terms.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Contact
        </h2>
        <p className="mt-2">
          Questions about these terms? Email us at{" "}
          <a
            href="mailto:support@jobops.app"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            support@jobops.app
          </a>
          .
        </p>
      </section>
    </PublicPage>
  );
}
