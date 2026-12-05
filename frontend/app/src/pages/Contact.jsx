import PublicPage from "../components/PublicPage";

export default function Contact() {
  return (
    <PublicPage
      title="Contact Us"
      intro="Have a question, found a bug, or want to share feedback? We would love to hear from you."
    >
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          General support
        </h2>
        <p className="mt-2">
          For help with your account or questions about JobOps, email us at{" "}
          <a
            href="mailto:support@jobops.app"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            support@jobops.app
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Partnerships
        </h2>
        <p className="mt-2">
          Interested in working with us? Reach out at{" "}
          <a
            href="mailto:partnerships@jobops.app"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            partnerships@jobops.app
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Response time
        </h2>
        <p className="mt-2">
          We usually reply within one to two business days. Thanks for your
          patience, and thanks for using JobOps.
        </p>
      </section>
    </PublicPage>
  );
}
