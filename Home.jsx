import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center py-10">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Urban Pulse Smart City Dashboard
        </h1>
        <p className="text-lg text-[var(--muted)] mb-6">
          Monitor city indicators, manage civic complaints, and visualize urban
          service performance in one place.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/dashboard"
            className="px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold"
          >
            Explore Dashboard
          </Link>
          <Link
            to="/complaints"
            className="px-5 py-3 rounded-xl bg-slate-700 text-white font-semibold"
          >
            View Complaints
          </Link>
        </div>
      </div>

      <div className="bg-[var(--card)] rounded-3xl p-8 shadow-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-4">Core Features</h2>
        <ul className="space-y-3 text-[var(--muted)]">
          <li>Live weather-based city monitoring</li>
          <li>Complaint CRUD operations</li>
          <li>Search, filter and sort</li>
          <li>Debounced search for better performance</li>
          <li>Pagination and analytics charts</li>
          <li>Dark mode and error boundary</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;