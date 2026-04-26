import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";

function Layout() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-end">
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
      <main className="max-w-7xl mx-auto px-4 pb-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;