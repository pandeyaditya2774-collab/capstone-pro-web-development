import { Link } from "react-router-dom";

function ComplaintCard({ complaint }) {
  const priorityColor =
    complaint.priority === "High"
      ? "bg-red-500"
      : complaint.priority === "Medium"
      ? "bg-yellow-500"
      : "bg-green-500";

  return (
    <div className="bg-[var(--card)] p-5 rounded-2xl shadow-md border border-slate-700">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold">{complaint.title}</h2>
        <span
          className={`text-white text-xs px-3 py-1 rounded-full ${priorityColor}`}
        >
          {complaint.priority}
        </span>
      </div>

      <p className="text-[var(--muted)] mt-2">{complaint.description}</p>

      <div className="mt-4 space-y-1 text-sm text-[var(--muted)]">
        <p>Category: {complaint.category}</p>
        <p>Area: {complaint.area}</p>
        <p>Status: {complaint.status}</p>
        <p>Date: {complaint.date}</p>
      </div>

      <Link
        to={`/complaints/${complaint.id}`}
        className="inline-block mt-4 px-4 py-2 rounded-lg bg-cyan-500 text-white"
      >
        View Details
      </Link>
    </div>
  );
}

export default ComplaintCard;