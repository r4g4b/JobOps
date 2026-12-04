import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  homeFeatures,
  homePipeline,
  homeStats,
  partnerships,
} from "../data/siteData";
import {
  ArrowRightIcon,
  BellIcon,
  BriefcaseIcon,
  SparklesIcon,
  UserIcon,
} from "../components/icons";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const featureIcons = {
  briefcase: BriefcaseIcon,
  bell: BellIcon,
  user: UserIcon,
};

export default function HomePage() {
  usePageTitle("Track your job search");
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0];

  return (
    <main className="flex-1">
      <section id="about" className="scroll-mt-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-16 md:flex-row md:items-center">
          <div className="md:w-1/2">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200">
              <SparklesIcon className="h-3.5 w-3.5" />
              Your job search, organized
            </span>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
              {firstName ? `Welcome back, ${firstName}.` : "What is JobOps?"}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
              Job searching is a lot of information to keep track of: where you
              applied, who you talked to, and what comes next. JobOps brings it
              all together in one easy place, so you can save each job, see how
              it is going, and keep your notes and reminders right there with
              it.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button
                to={user ? "/profile" : "/register"}
                size="lg"
                className="w-full sm:w-auto"
              >
                {user ? "Go to your profile" : "Start tracking for free"}
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Link
                to={user ? "/settings" : "/login"}
                className="rounded-lg px-2 py-2 text-center text-sm font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-blue-300 sm:text-left"
              >
                {user ? "Review your settings" : "Log in"}
              </Link>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-gray-200 pt-6 dark:border-gray-800">
              {homeStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:w-1/2">
            <Card className="overflow-hidden p-0 shadow-lg">
              <div className="border-b border-gray-200 bg-gray-50 px-5 py-4 dark:border-gray-800 dark:bg-gray-950/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      Application pipeline
                    </p>
                    <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                      A clear view of your search
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    On track
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="space-y-4">
                  {homePipeline.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {item.label}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">
                          {item.count}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                        <div
                          className="h-full rounded-full bg-brand dark:bg-blue-500"
                          style={{ width: item.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-950/50">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Next follow-up
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    Check in with Paymob about the product designer role.
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand dark:text-blue-300">
                    <BellIcon className="h-3.5 w-3.5" />
                    Reminder saved
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
              Everything you need, in one calm place
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              A few simple tools that keep your search moving without the
              spreadsheet chaos.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeFeatures.map((feature) => {
              const Icon = featureIcons[feature.icon] ?? SparklesIcon;

              return (
                <Card key={feature.id} className="p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand dark:bg-blue-950/60 dark:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="partnerships" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
            Our partnerships
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Teams we learn from and build with.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnerships.map((partner) => (
              <Card key={partner.name} className="p-5">
                <div className="flex h-12 items-center">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="max-h-10 w-auto dark:rounded-md dark:bg-white dark:p-1"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {partner.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-col gap-4 rounded-2xl bg-brand p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">
              Take the first step to your career.
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              Start with one application. Build clarity from there.
            </p>
          </div>
          <Button
            to={user ? "/profile" : "/register"}
            variant="light"
            size="lg"
            className="w-full sm:w-auto"
          >
            {user ? "Open your profile" : "Create your free account"}
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </main>
  );
}
