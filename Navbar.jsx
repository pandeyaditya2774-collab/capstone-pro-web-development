import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg ${
      isActive ? "bg-cyan-500 text-white" : "text-slate-200"
    }`;

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <h1 className="text-2xl font-bold text-cyan-400">Urban Pulse</h1>
        <div className="flex flex-wrap gap-2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/complaints" className={linkClass}>
            Complaints
          </NavLink>
          <NavLink to="/complaints/new" className={linkClass}>
            Add Complaint
          </NavLink>
          <NavLink to="/analytics" className={linkClass}>
            Analytics
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;