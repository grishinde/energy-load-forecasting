import Layout from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { SimulationProvider } from "@/context/SimulationContext";
import { ThemeProvider } from "@/context/ThemeContext";
import AlertsPage from "@/pages/AlertsPage";
import ArchitecturePage from "@/pages/ArchitecturePage";
import DashboardPage from "@/pages/DashboardPage";
import DataManagementPage from "@/pages/DataManagementPage";
import LoginPage from "@/pages/LoginPage";
import ModelInsightsPage from "@/pages/ModelInsightsPage";
import MonitoringPage from "@/pages/MonitoringPage";
import SettingsPage from "@/pages/SettingsPage";
import { useState } from "react";

export type PageId =
  | "dashboard"
  | "monitoring"
  | "model-insights"
  | "data-management"
  | "alerts"
  | "architecture"
  | "settings";

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>("dashboard");

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "monitoring":
        return <MonitoringPage />;
      case "model-insights":
        return <ModelInsightsPage />;
      case "data-management":
        return <DataManagementPage />;
      case "alerts":
        return <AlertsPage />;
      case "architecture":
        return <ArchitecturePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      onLogout={() => setIsLoggedIn(false)}
    >
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SimulationProvider>
        <AppContent />
        <Toaster />
      </SimulationProvider>
    </ThemeProvider>
  );
}
