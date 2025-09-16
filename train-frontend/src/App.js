// App.js
import React, { Suspense, useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import SplashScreen from "./components/SplashScreen";
import TrainLoader from "./components/TrainLoader";

// Pages
import DashboardPage from "./pages/DashboardPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import TrainsPage from "./pages/TrainsPage";
import InsightsPage from "./pages/InsightsPage";
import SettingsPage from "./pages/SettingsPage";

export default function App({ themeMode, toggleTheme }) {
  const [splashLoading, setSplashLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const location = useLocation();

  // Initial splash (2.5s)
  useEffect(() => {
    const timer = setTimeout(() => setSplashLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Show loader for 1.5s on route change
  useEffect(() => {
    if (!splashLoading) {
      setPageLoading(true);
      const timer = setTimeout(() => setPageLoading(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [location, splashLoading]);

  if (splashLoading) {
    return <SplashScreen />;
  }

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />
      <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <TopBar mode={themeMode} onToggleTheme={toggleTheme} />
        <Box
          component="main"
          sx={{
            p: 2,
            height: "calc(100vh - 72px)",
            overflow: "auto",
            bgcolor: "background.default",
          }}
        >
          {pageLoading ? (
            <TrainLoader /> // ✅ shows while switching pages
          ) : (
            <Suspense fallback={<TrainLoader />}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/trains" element={<TrainsPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<DashboardPage />} />
              </Routes>
            </Suspense>
          )}
        </Box>
      </Box>
    </Box>
  );
}
