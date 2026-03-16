import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function TrendChart({ data }) {

  const formatted = (data || []).map((item) => {
    const label =
      item?.week ??
      (item?._id != null ? `Week ${item._id}` : "Week");

    const threats =
      item?.threats ??
      item?.count ??
      0;

    return { week: label, threats };
  });
  const hasData = formatted.some((d) => Number(d.threats) > 0);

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
        Weekly Threat Trend
      </h2>

      {!hasData ? (
        <div
          style={{
            height: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px dashed rgba(148, 163, 184, 0.25)",
            borderRadius: 14,
            color: "rgba(255,255,255,0.7)",
            textAlign: "center",
            padding: 16
          }}
        >
          No trend data yet. Once threats are logged, this chart will update.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis
            dataKey="week"
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />
          <YAxis stroke="#9ca3af" tick={{ fill: "#9ca3af", fontSize: 12 }} />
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
          <Line
            type="monotone"
            dataKey="threats"
            stroke="#ef4444"
            strokeWidth={3}
            dot={{ r: 6 }}
          />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
