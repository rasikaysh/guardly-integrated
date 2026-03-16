import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

export default function ThreatDistribution({ data }) {

  const formatted = (data || []).map((item) => ({
    name: item?.name ?? item?._id ?? "Unknown",
    value: item?.value ?? item?.count ?? 0
  }));

  const total = formatted.reduce((sum, item) => sum + item.value, 0);
  const hasData = total > 0;

  return (
    <div
      className="dashboard-card"
      style={{
        padding: 22,
        borderRadius: 18,
        background: "rgba(17, 24, 39, 0.92)"
      }}
    >

      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>
        Threat Distribution
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={hasData ? formatted : [{ name: "No data", value: 1 }]}
            dataKey="value"
            innerRadius={70}
            outerRadius={110}
            stroke="#111827"
            strokeWidth={2}
          >
            {(hasData ? formatted : [{ name: "No data", value: 1 }]).map((entry, index) => (
              <Cell
                key={index}
                fill={hasData ? COLORS[index % COLORS.length] : "rgba(148, 163, 184, 0.25)"}
              />
            ))}
          </Pie>
          {hasData && (
            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid #1e293b",
                borderRadius: 10,
                color: "#fff"
              }}
              labelStyle={{ color: "#e5e7eb" }}
              itemStyle={{ color: "#fff" }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>

      <div style={{ textAlign: "center", marginTop: 12 }}>
        <p style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>{total}</p>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 6 }}>
          {hasData ? "Total Threats" : "No threat data yet (waiting for events)"}
        </p>
      </div>

    </div>
  );
}
