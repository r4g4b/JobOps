import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

const partners = [
  {
    name: "e&",
    logo: "/assets/Etisalat_eand_Logo_EN.svg",
    text: "e& is a global technology and telecommunications group.",
  },
  {
    name: "Google",
    logo: "/assets/google.svg",
    text: "A global technology company known for its search engine, along with products like Android, YouTube, Gmail, and cloud services.",
  },
  {
    name: "Carrefour",
    logo: "/assets/Carrefour_Groupe.svg",
    text: "Carrefour is a multinational retail group, headquartered in France, that operates supermarkets, hypermarkets, and convenience stores around the world.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="flex items-center justify-between gap-3 border-b-2 border-gray-300 px-4 py-2 dark:border-gray-800 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src="/assets/jobops-logo.svg"
            alt="JobOps Logo"
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          <ThemeToggle />
          <Link
            to="/login"
            className="rounded-md px-2 py-2 text-sm text-[#1E5BB3] transition-colors duration-200 hover:bg-gray-100 dark:text-blue-400 dark:hover:bg-gray-800"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-[#1E5BB3] px-3 py-2 text-xs text-white transition-colors duration-200 hover:bg-[#174a92] sm:px-4 sm:text-sm"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-16 md:flex-row md:items-center">
          <div className="md:w-1/2">
            <h1 className="text-3xl font-medium sm:text-4xl">
              What Is JobOps?!
            </h1>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Job searching is a lot of information to keep track of where you
              applied, who you talked to, what’s next. JobOps brings it all
              together in one easy place, so you can save each job, see how it’s
              going and keep your notes and reminders right there with it.
              Whether you are applying for a few jobs or a few dozen, you will
              feel calm and prepared and you will not forget anything important.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/register"
                className="rounded-md bg-[#1E5BB3] px-4 py-2 text-center text-sm text-white transition-colors duration-200 hover:bg-[#174a92]"
              >
                Start tracking for free
              </Link>
              <Link
                to="/login"
                className="text-center text-sm text-[#1E5BB3] dark:text-blue-400 sm:text-left"
              >
                Log in
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <h2 className="text-xl font-medium sm:text-2xl">Our Partnerships</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((p) => (
              <div
                key={p.name}
                className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-5"
              >
                <img
                  src={p.logo}
                  alt={`${p.name} logo`}
                  className="h-10 w-auto"
                />
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col gap-4 rounded-lg bg-gray-50 p-6 dark:bg-gray-900 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-medium">
                Take the first step to your career.
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Start with one application. Build clarity from there.
              </p>
            </div>
            <Link
              to="/register"
              className="rounded-md bg-[#1E5BB3] px-4 py-2 text-center text-sm text-white transition-colors duration-200 hover:bg-[#174a92]"
            >
              Create your free account
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
