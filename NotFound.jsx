import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-lg text-[var(--muted)] mb-6">Page not found.</p>
      <Link
        to="/"
        className="px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;