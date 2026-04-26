import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeatherData } from "../features/dashboard/dashboardSlice";
import Loader from "../components/Loader";

function Dashboard() {
  const dispatch = useDispatch();
  const { weather, loading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchWeatherData());
    const interval = setInterval(() => {
      dispatch(fetchWeatherData());
    }, 60000);

    return () => clearInterval(interval);
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <p className="text-red-400">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Live City Dashboard</h1>

      {weather && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[var(--card)] p-6 rounded-2xl border border-slate-700">
            <h2 className="text-lg font-semibold mb-2">Temperature</h2>
            <p className="text-3xl font-bold text-cyan-400">
              {weather.current.temperature_2m}°C
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-2xl border border-slate-700">
            <h2 className="text-lg font-semibold mb-2">Wind Speed</h2>
            <p className="text-3xl font-bold text-cyan-400">
              {weather.current.wind_speed_10m} km/h
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-2xl border border-slate-700">
            <h2 className="text-lg font-semibold mb-2">Refresh Mode</h2>
            <p className="text-3xl font-bold text-cyan-400">Every 60 sec</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;