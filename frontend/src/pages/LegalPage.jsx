import { Link } from "react-router-dom";
import { legalContent } from "../data/legalContent";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowLeftIcon } from "../components/icons";

export default function LegalPage({ type }) {
  const content = legalContent[type] ?? legalContent.privacy;
  usePageTitle(content.title);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <Link
        to="/register"
        className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-blue-300"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to sign up
      </Link>

      <h1 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
        {content.title}
      </h1>
      <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
        Last updated: {content.updated}
      </p>

      <p className="mt-6 leading-relaxed text-gray-700 dark:text-gray-300">
        {content.intro}
      </p>

      {content.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {section.heading}
          </h2>
          {section.body && (
            <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">
              {section.body}
            </p>
          )}
          {section.items && (
            <ul className="mt-2 list-disc space-y-1 pl-6 leading-relaxed text-gray-700 dark:text-gray-300">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <p className="mt-10 text-center text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        Questions? Contact us at{" "}
        <a
          href={`mailto:${content.contactEmail}`}
          className="font-medium text-brand underline hover:text-brand-dark dark:text-blue-300"
        >
          {content.contactEmail}
        </a>
        .
      </p>
    </main>
  );
}
