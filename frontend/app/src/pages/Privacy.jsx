import PublicPage from "../components/PublicPage";

export default function Privacy() {
  return (
    <PublicPage
      title="Privacy Policy"
      intro="This policy explains what information JobOps collects and how we use it. Last updated: December 5, 2026."
    >
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Information we collect
        </h2>
        <p className="mt-2">
          We collect the information you provide when you create an account,
          such as your name, email address, and the job applications you choose
          to track.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          How we use your information
        </h2>
        <p className="mt-2">
          Your information is used to run JobOps and provide its features, such
          as saving applications and keeping your data available when you log
          in. We do not sell your personal information.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Data security
        </h2>
        <p className="mt-2">
          We take reasonable steps to protect your data. No online service can
          guarantee perfect security, so please use a strong password and keep
          your login details private.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Your choices
        </h2>
        <p className="mt-2">
          You can update or delete your account information at any time. If you
          have questions about your data, contact us at{" "}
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
