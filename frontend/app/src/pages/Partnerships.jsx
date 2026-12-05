import PublicPage from "../components/PublicPage";

const partners = [
  {
    name: "e&",
    text: "A global technology and telecommunications group.",
  },
  {
    name: "Google",
    text: "A global technology company known for its search engine and cloud services.",
  },
  {
    name: "Carrefour",
    text: "A multinational retail group operating supermarkets and convenience stores worldwide.",
  },
];

export default function Partnerships() {
  return (
    <PublicPage
      title="Our Partnerships"
      intro="We work with organizations that share our goal of helping people build better careers."
    >
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Who we work with
        </h2>
        <div className="mt-3 space-y-3">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
            >
              <h3 className="font-medium text-gray-900 dark:text-gray-100">
                {partner.name}
              </h3>
              <p className="mt-1">{partner.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Become a partner
        </h2>
        <p className="mt-2">
          We are always open to new collaborations, from career programs to
          community initiatives. If you would like to partner with JobOps, email
          us at{" "}
          <a
            href="mailto:partnerships@jobops.app"
            className="text-[#1E5BB3] hover:underline dark:text-blue-400"
          >
            partnerships@jobops.app
          </a>
          .
        </p>
      </section>
    </PublicPage>
  );
}
