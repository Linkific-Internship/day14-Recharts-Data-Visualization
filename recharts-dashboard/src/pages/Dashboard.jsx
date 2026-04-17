import SalesLineChart from "../components/charts/SalesLineChart";
import UserBarChart from "../components/charts/UserBarChart";
import RevenuePieChart from "../components/charts/RevenuePieChart";
import MonthlyAreaChart from "../components/charts/MonthlyAreaChart";
import ActivityRadarChart from "../components/charts/ActivityRadarChart";

export default function Dashboard() {
  return (
    <div className="dashboard" style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Sales & Analytics Dashboard</h1>

      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "1fr" }}>
        <SalesLineChart />
        <UserBarChart />
      </div>

      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
          <h3>Sales Over Time</h3>
          <SalesLineChart />
        </div>
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
          <h3>Revenue by Region</h3>
          <RevenuePieChart />
        </div>
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
          <h3>Monthly Trends</h3>
          <MonthlyAreaChart />
        </div>
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
          <h3>Activity Radar</h3>
          <ActivityRadarChart />
        </div>
      </div>

      <div style={{ marginTop: "20px", border: "1px solid #ddd", borderRadius: "8px", padding: "10px" }}>
        <h3>User Analytics</h3>
        <UserBarChart />
      </div>
    </div>
  );
}