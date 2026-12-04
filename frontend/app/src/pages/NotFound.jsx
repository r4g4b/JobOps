import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Page not found.</p>
      <Link
        to="/"
        className="mt-4 inline-block text-[#1E5BB3] hover:underline dark:text-blue-400"
      >
        Back to home
      </Link>
    </div>
  );
}
