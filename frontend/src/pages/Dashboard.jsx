import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import API from "../api.js";

const COLORS = { New: "#3b82f6", Contacted: "#f59e0b", Converted: "#10b981", Lost: "#ef4444" };

function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/leads/analytics")
      .then((res) => setAnalytics(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!analytics) return <div className="loading">Could not load data.</div>;

  const converted = analytics.byStatus.find((s) => s.status === "Converted")?.count || 0;
  const conversionRate = analytics.total > 0 ? ((converted / analytics.total) * 100).toFixed(1) : 0;

  const pieData = analytics.byStatus.map((s) => ({ name: s.status, value: s.count }));

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p className="subtitle">Overview of all your leads</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Leads</span>
          <span className="stat-value">{analytics.total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Converted</span>
          <span className="stat-value" style={{ color: "#10b981" }}>{converted}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Conversion Rate</span>
          <span className="stat-value">{conversionRate}%</span>
        </div>
        <div className="stat-card highlight">
          <span className="stat-label">Follow-ups Due</span>
          <span className="stat-value">{analytics.pendingFollowUps}</span>
        </div>
      </div>

      <div className="chart-section">
        <h3>Leads by Status</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[entry.name] || "#8884d8"} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="empty-text">No leads yet. Add your first lead to see analytics.</p>
        )}
      </div>

      <div className="chart-section">
        <h3>Leads by Source</h3>
        <div className="source-list">
          {analytics.bySource.length > 0 ? (
            analytics.bySource.map((s, i) => (
              <div key={i} className="source-row">
                <span>{s.source}</span>
                <span className="source-count">{s.count}</span>
              </div>
            ))
          ) : (
            <p className="empty-text">No source data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
