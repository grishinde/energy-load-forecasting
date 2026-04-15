import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  communityPerformance,
  consumptionBreakdown,
  forecastData,
  topConsumers,
} from "@/lib/dummyData";
import {
  AlertTriangle,
  Battery,
  Download,
  Sun,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PIE_COLORS = ["#22D3EE", "#3B82F6", "#22C55E", "#F59E0B"];

interface KpiCardProps {
  title: string;
  value: string;
  unit: string;
  trend?: number;
  accentColor?: string;
}

function KpiCard({
  title,
  value,
  unit,
  trend,
  accentColor = "#22D3EE",
}: KpiCardProps) {
  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-2"
      style={{
        background: "#151C26",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <p className="text-xs font-medium" style={{ color: "#9AA7B6" }}>
        {title}
      </p>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold" style={{ color: accentColor }}>
          {value}
        </span>
        <span className="text-sm mb-0.5" style={{ color: "#9AA7B6" }}>
          {unit}
        </span>
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          {trend >= 0 ? (
            <TrendingUp className="w-3 h-3" style={{ color: "#22C55E" }} />
          ) : (
            <TrendingDown className="w-3 h-3" style={{ color: "#EF4444" }} />
          )}
          <span style={{ color: trend >= 0 ? "#22C55E" : "#EF4444" }}>
            {trend >= 0 ? "+" : ""}
            {trend}%
          </span>
          <span style={{ color: "#9AA7B6" }}>vs yesterday</span>
        </div>
      )}
    </div>
  );
}

const peakAlerts = [
  { time: "18:00", load: 621, severity: "high" },
  { time: "19:00", load: 608, severity: "high" },
  { time: "17:30", load: 587, severity: "medium" },
  { time: "20:00", load: 575, severity: "medium" },
];

const resourceItems = [
  {
    label: "Solar Output",
    value: "142 MW",
    pct: 71,
    color: "#F59E0B",
    icon: <Sun className="w-4 h-4" />,
  },
  {
    label: "BESS Storage",
    value: "85 MWh",
    pct: 57,
    color: "#22D3EE",
    icon: <Battery className="w-4 h-4" />,
  },
  {
    label: "Grid Draw",
    value: "255 MW",
    pct: 43,
    color: "#3B82F6",
    icon: <Zap className="w-4 h-4" />,
  },
];

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState("48h");
  const [community, setCommunity] = useState("all");

  const exportCSV = () => {
    const header = "timestamp,actual,predicted\n";
    const rows = forecastData
      .map((d) => `${d.time},${d.actual},${d.predicted}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "forecast_data.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const chartData =
    dateRange === "24h" ? forecastData.slice(0, 24) : forecastData;

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold" style={{ color: "#E9EEF6" }}>
            Welcome back, Alex Thompson!
          </h2>
          <p className="text-sm" style={{ color: "#9AA7B6" }}>
            {new Date().toLocaleString("en-US", {
              weekday: "long",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger
              data-ocid="dashboard.daterange.select"
              className="w-28 h-8 text-xs"
              style={{
                background: "#151C26",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#E9EEF6",
              }}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="48h">Last 48h</SelectItem>
            </SelectContent>
          </Select>
          <Select value={community} onValueChange={setCommunity}>
            <SelectTrigger
              data-ocid="dashboard.community.select"
              className="w-36 h-8 text-xs"
              style={{
                background: "#151C26",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#E9EEF6",
              }}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Communities</SelectItem>
              <SelectItem value="northside">Northside</SelectItem>
              <SelectItem value="westgate">Westgate</SelectItem>
              <SelectItem value="central">Central</SelectItem>
            </SelectContent>
          </Select>
          <Button
            data-ocid="dashboard.export.button"
            onClick={exportCSV}
            size="sm"
            className="h-8 text-xs gap-1.5"
            style={{
              background: "rgba(34,211,238,0.15)",
              color: "#22D3EE",
              border: "1px solid rgba(34,211,238,0.3)",
            }}
          >
            <Download className="w-3 h-3" /> Export CSV
          </Button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div data-ocid="dashboard.kpi.1">
          <KpiCard title="Current Load" value="482.3" unit="MW" trend={2.1} />
        </div>
        <div data-ocid="dashboard.kpi.2">
          <KpiCard
            title="Today's Forecast"
            value="498.1"
            unit="MW"
            trend={3.4}
            accentColor="#3B82F6"
          />
        </div>
        <div data-ocid="dashboard.kpi.3">
          <KpiCard title="MAE" value="12.4" unit="MW" accentColor="#F59E0B" />
        </div>
        <div data-ocid="dashboard.kpi.4">
          <KpiCard title="RMSE" value="18.7" unit="MW" accentColor="#F59E0B" />
        </div>
        <div data-ocid="dashboard.kpi.5">
          <KpiCard
            title="Accuracy"
            value="94.2"
            unit="%"
            trend={0.8}
            accentColor="#22C55E"
          />
        </div>
      </div>

      {/* Main chart + right panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div
          className="xl:col-span-2 rounded-xl p-5"
          style={{
            background: "#151C26",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
          data-ocid="dashboard.chart.panel"
        >
          <h3
            className="text-sm font-semibold mb-4"
            style={{ color: "#E9EEF6" }}
          >
            Actual vs. Predicted Load — Next 48 Hours
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="predictedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />
              <XAxis
                dataKey="time"
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval={5}
              />
              <YAxis
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                domain={[200, 700]}
              />
              <Tooltip
                contentStyle={{
                  background: "#1A2230",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#E9EEF6",
                }}
                labelStyle={{ color: "#9AA7B6" }}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: "#9AA7B6" }} />
              <Area
                type="monotone"
                dataKey="actual"
                name="Actual (MW)"
                stroke="#3B82F6"
                strokeWidth={2}
                fill="url(#actualGrad)"
              />
              <Area
                type="monotone"
                dataKey="predicted"
                name="Predicted (MW)"
                stroke="#22D3EE"
                strokeWidth={2}
                strokeDasharray="5 3"
                fill="url(#predictedGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-4">
          {/* Peak alerts */}
          <div
            className="rounded-xl p-4"
            style={{
              background: "#151C26",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            data-ocid="dashboard.alerts.panel"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4" style={{ color: "#EF4444" }} />
              <h3
                className="text-sm font-semibold"
                style={{ color: "#E9EEF6" }}
              >
                Peak Load Alerts
              </h3>
            </div>
            <div className="space-y-2">
              {peakAlerts.map((alert) => (
                <div
                  key={alert.time}
                  className="flex items-center justify-between p-2.5 rounded-lg"
                  style={{
                    background:
                      alert.severity === "high"
                        ? "rgba(239,68,68,0.08)"
                        : "rgba(245,158,11,0.08)",
                    border: `1px solid ${alert.severity === "high" ? "rgba(239,68,68,0.2)" : "rgba(245,158,11,0.2)"}`,
                  }}
                >
                  <div>
                    <p
                      className="text-xs font-medium"
                      style={{ color: "#E9EEF6" }}
                    >
                      {alert.time}
                    </p>
                    <p className="text-xs" style={{ color: "#9AA7B6" }}>
                      Predicted peak
                    </p>
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: alert.severity === "high" ? "#EF4444" : "#F59E0B",
                    }}
                  >
                    {alert.load} MW
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Resource optimization */}
          <div
            className="rounded-xl p-4"
            style={{
              background: "#151C26",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <h3
              className="text-sm font-semibold mb-3"
              style={{ color: "#E9EEF6" }}
            >
              Resource Optimization
            </h3>
            <div className="space-y-2">
              {resourceItems.map((res) => (
                <div
                  key={res.label}
                  className="p-2.5 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div
                      className="flex items-center gap-1.5"
                      style={{ color: res.color }}
                    >
                      {res.icon}
                      <span
                        className="text-xs font-medium"
                        style={{ color: "#E9EEF6" }}
                      >
                        {res.label}
                      </span>
                    </div>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: res.color }}
                    >
                      {res.value}
                    </span>
                  </div>
                  <div
                    className="h-1 rounded-full"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${res.pct}%`, background: res.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <div
          className="rounded-xl p-5"
          style={{
            background: "#151C26",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: "#E9EEF6" }}
          >
            Energy Consumption Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={consumptionBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {consumptionBreakdown.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      PIE_COLORS[
                        consumptionBreakdown.indexOf(entry) % PIE_COLORS.length
                      ]
                    }
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#1A2230",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#E9EEF6",
                }}
                formatter={(value: number) => [`${value}%`, ""]}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: "#9AA7B6" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-xl p-5"
          style={{
            background: "#151C26",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: "#E9EEF6" }}
          >
            Top 5 High Load Consumers
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={topConsumers}
              layout="vertical"
              margin={{ left: 0, right: 20, top: 0, bottom: 0 }}
            >
              <XAxis
                type="number"
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={90}
              />
              <Tooltip
                contentStyle={{
                  background: "#1A2230",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#E9EEF6",
                }}
                formatter={(v: number) => [`${v} MW`, "Load"]}
              />
              <Bar dataKey="load" fill="#3B82F6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-xl p-5"
          style={{
            background: "#151C26",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: "#E9EEF6" }}
          >
            Community Performance
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={communityPerformance}
              layout="vertical"
              margin={{ left: 0, right: 20, top: 0, bottom: 0 }}
            >
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#9AA7B6", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  background: "#1A2230",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#E9EEF6",
                }}
                formatter={(v: number) => [`${v}%`, "Efficiency"]}
              />
              <Bar dataKey="efficiency" fill="#22D3EE" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
