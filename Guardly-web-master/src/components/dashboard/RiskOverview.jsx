export default function RiskOverview({ data }) {

  return (
    <div className="dashboard-grid-4" style={{ marginTop: 10 }}>

      <div className="dashboard-card">
        <p className="dashboard-muted" style={{ fontSize: 13 }}>Risk Score</p>
        <h2 style={{ fontSize: 44, marginTop: 10, color: "#F97316" }}>
          {data?.riskScore ?? 0}
        </h2>
      </div>

      <div className="dashboard-card">
        <p className="dashboard-muted" style={{ fontSize: 13 }}>Security Health</p>
        <h2 style={{ fontSize: 44, marginTop: 10, color: "#4ade80" }}>
          {data?.securityHealth ?? 0}%
        </h2>
      </div>

      <div className="dashboard-card">
        <p className="dashboard-muted" style={{ fontSize: 13 }}>Active Threats</p>
        <h2 style={{ fontSize: 44, marginTop: 10, color: "#f87171" }}>
          {data?.recentEvents?.length || 0}
        </h2>
      </div>

      <div className="dashboard-card">
        <p className="dashboard-muted" style={{ fontSize: 13 }}>Alerts</p>
        <h2 style={{ fontSize: 44, marginTop: 10, color: "#facc15" }}>
          {data?.alerts?.length || 0}
        </h2>
      </div>

    </div>
  );
}
