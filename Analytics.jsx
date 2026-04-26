import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchComplaints } from "../features/complaints/complaintsSlice";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import Loader from "../components/Loader";

function Analytics() {
  const dispatch = useDispatch();
  const { complaints, loading, error } = useSelector((state) => state.complaints);

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <p className="text-red-400">Error: {error}</p>;

  const categoryMap = {};
  const statusMap = {};

  complaints.forEach((item) => {
    categoryMap[item.category] = (categoryMap[item.category] || 0) + 1;
    statusMap[item.status] = (statusMap[item.status] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const statusData = Object.keys(statusMap).map((key) => ({
    name: key,
    value: statusMap[key],
  }));

  const COLORS = ["#06b6d4", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-[var(--card)] p-6 rounded-2xl border border-slate-700 h-[400px]">
          <h2 className="text-xl font-semibold mb-4">Complaints by Category</h2>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={categoryData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#06b6d4" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--card)] p-6 rounded-2xl border border-slate-700 h-[400px]">
          <h2 className="text-xl font-semibold mb-4">Complaint Status Share</h2>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;