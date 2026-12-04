import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { applications } from "../data/applications";

export default function ApplicationForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const existing = id ? applications.find((a) => a.id === Number(id)) : null;

  const [company, setCompany] = useState(existing ? existing.company : "");
  const [role, setRole] = useState(existing ? existing.role : "");
  const [url, setUrl] = useState("");
  const [location, setLocation] = useState(existing ? existing.location : "");
  const [arrangement, setArrangement] = useState("On site");
  const [status, setStatus] = useState(existing ? existing.status : "Saved");
  const [date, setDate] = useState(existing ? existing.dateApplied : "");
  const [salary, setSalary] = useState(existing ? existing.salary : "");
  const [source, setSource] = useState("Company careers site");
  const [notes, setNotes] = useState(existing ? existing.notes : "");

  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (company.trim() === "") newErrors.company = "Company is required";
    if (role.trim() === "") newErrors.role = "Role is required";
    if (url !== "" && !url.startsWith("http"))
      newErrors.url = "URL must start with http";
    if (date === "") newErrors.date = "Date applied is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      navigate("/applications");
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">
        {id ? "Edit application" : "Add application"}
      </h1>
      <p className="mt-1 text-gray-600 dark:text-gray-400">
        Keep the details up to date as your application moves forward.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 lg:col-span-2"
        >
          <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-5">
            <h2 className="text-lg font-semibold">Role and company</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="block text-sm font-medium">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
                {errors.company && (
                  <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.company}</p>
                )}
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium">
                  Role
                </label>
                <input
                  id="role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
                {errors.role && (
                  <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.role}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="url" className="block text-sm font-medium">
                  Job posting URL
                </label>
                <input
                  id="url"
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
                {errors.url && (
                  <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.url}</p>
                )}
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium">
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="arrangement"
                  className="block text-sm font-medium"
                >
                  Work arrangement
                </label>
                <select
                  id="arrangement"
                  value={arrangement}
                  onChange={(e) => setArrangement(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                >
                  <option>On site</option>
                  <option>Hybrid</option>
                  <option>Remote</option>
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-5">
            <h2 className="text-lg font-semibold">Application progress</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="status" className="block text-sm font-medium">
                  Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                >
                  <option>Saved</option>
                  <option>Applied</option>
                  <option>Interviewing</option>
                  <option>Offered</option>
                  <option>Closed</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className="block text-sm font-medium">
                  Date applied
                </label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.date}</p>
                )}
              </div>
              <div>
                <label htmlFor="salary" className="block text-sm font-medium">
                  Salary range (USD / year)
                </label>
                <input
                  id="salary"
                  type="text"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="source" className="block text-sm font-medium">
                  Source
                </label>
                <select
                  id="source"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
                >
                  <option>Company careers site</option>
                  <option>LinkedIn</option>
                  <option>Referral</option>
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-5">
            <h2 className="text-lg font-semibold">Notes and documents</h2>
            <label htmlFor="notes" className="mt-4 block text-sm font-medium">
              Notes
            </label>
            <textarea
              id="notes"
              rows="4"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
              placeholder="Prepare onboarding redesign and component library case studies for the portfolio review."
            ></textarea>
            <label
              htmlFor="documents"
              className="mt-4 block text-sm font-medium"
            >
              Documents
            </label>
            <input
              id="documents"
              name="documents"
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              aria-describedby="documents-hint"
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-[#1E5BB3] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-[#174a92] focus:border-[#1E5BB3] focus:outline-none focus:ring-2 focus:ring-[#1E5BB3]/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
            />
            <p id="documents-hint" className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Attach your resume, cover letter, or job description (PDF or
              Word).
            </p>
          </section>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="rounded-lg bg-[#1E5BB3] px-6 py-3 text-white hover:bg-[#174a92]"
            >
              Save changes
            </button>
            <Link
              to={id ? `/applications/${id}` : "/applications"}
              className="rounded-lg border border-gray-300 px-6 py-3 text-center text-[#1E5BB3] hover:bg-gray-100 dark:border-gray-700 dark:text-blue-400 dark:hover:bg-gray-800"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
