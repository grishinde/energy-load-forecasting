import type { PageId } from "@/App";
import { useSimulation } from "@/context/SimulationContext";
import { useTheme } from "@/context/ThemeContext";
import {
  Activity,
  Bell,
  Brain,
  ChevronRight,
  Database,
  FlaskConical,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Network,
  Settings,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const navItems: {
  id: PageId;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    id: "monitoring",
    label: "Real-Time Monitor",
    icon: <Activity className="w-4 h-4" />,
  },
  {
    id: "model-insights",
    label: "Model Insights",
    icon: <Brain className="w-4 h-4" />,
  },
  {
    id: "data-management",
    label: "Data Management",
    icon: <Database className="w-4 h-4" />,
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: <Bell className="w-4 h-4" />,
    badge: 3,
  },
  {
    id: "architecture",
    label: "Architecture",
    icon: <Network className="w-4 h-4" />,
  },
  { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
];

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onLogout: () => void;
}

export default function Layout({
  children,
  currentPage,
  onNavigate,
  onLogout,
}: LayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { simulationMode, setSimulationMode } = useSimulation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pageTitles: Record<PageId, string> = {
    dashboard: "Dashboard",
    monitoring: "Real-Time Monitor",
    "model-insights": "Model Insights",
    "data-management": "Data Management",
    alerts: "Alerts",
    architecture: "Architecture",
    settings: "Settings",
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div
        className="flex items-center gap-3 p-5 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #22D3EE, #3B82F6)" }}
        >
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-base" style={{ color: "#E9EEF6" }}>
            EnergyAI
          </span>
          <p className="text-xs" style={{ color: "#9AA7B6" }}>
            v2.4.1
          </p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-ocid={`nav.${item.id}.link`}
              onClick={() => {
                onNavigate(item.id);
                setSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{
                background: active ? "rgba(34,211,238,0.12)" : "transparent",
                color: active ? "#22D3EE" : "#9AA7B6",
                border: active
                  ? "1px solid rgba(34,211,238,0.2)"
                  : "1px solid transparent",
              }}
            >
              <span style={{ color: active ? "#22D3EE" : "#9AA7B6" }}>
                {item.icon}
              </span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: "#EF4444", color: "white" }}
                >
                  {item.badge}
                </span>
              )}
              {active && <ChevronRight className="w-3 h-3" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom controls */}
      <div
        className="p-3 space-y-1 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <button
          type="button"
          data-ocid="sidebar.theme.toggle"
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
          style={{ color: "#9AA7B6" }}
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>
        <button
          type="button"
          data-ocid="sidebar.simulation.toggle"
          onClick={() => setSimulationMode(!simulationMode)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
          style={{ color: simulationMode ? "#22D3EE" : "#9AA7B6" }}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Simulation {simulationMode ? "ON" : "OFF"}</span>
          <span
            className="ml-auto w-2 h-2 rounded-full"
            style={{ background: simulationMode ? "#22C55E" : "#9AA7B6" }}
          />
        </button>
        <button
          type="button"
          data-ocid="sidebar.logout.button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all hover:text-red-400"
          style={{ color: "#9AA7B6" }}
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#0B0F14" }}
    >
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-64 flex-shrink-0 h-full"
        style={{
          background: "#121822",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close sidebar"
            className="absolute inset-0 w-full h-full"
            style={{
              background: "rgba(0,0,0,0.7)",
              border: "none",
              cursor: "default",
            }}
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className="relative flex flex-col w-64 h-full z-10"
            style={{ background: "#121822" }}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute top-4 right-4"
              onClick={() => setSidebarOpen(false)}
              style={{ color: "#9AA7B6" }}
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header
          className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{
            background: "rgba(18,24,34,0.8)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open sidebar"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
              style={{ color: "#9AA7B6" }}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1
                className="text-base font-semibold"
                style={{ color: "#E9EEF6" }}
              >
                {pageTitles[currentPage]}
              </h1>
              <p className="text-xs" style={{ color: "#9AA7B6" }}>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs"
              style={{
                background: simulationMode
                  ? "rgba(34,211,238,0.1)"
                  : "rgba(255,255,255,0.05)",
                color: simulationMode ? "#22D3EE" : "#9AA7B6",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: simulationMode ? "#22D3EE" : "#9AA7B6" }}
              />
              {simulationMode ? "Simulation" : "Live"}
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, #22D3EE, #3B82F6)",
                  color: "#0B0F14",
                }}
              >
                AT
              </div>
              <span
                className="text-sm hidden sm:block"
                style={{ color: "#E9EEF6" }}
              >
                Alex Thompson
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto p-6"
          style={{ background: "#0B0F14" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
