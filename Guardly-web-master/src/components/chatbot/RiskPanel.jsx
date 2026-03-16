import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function RiskPanel({ session, refresh, live }) {
  const [stats, setStats] = useState({
    highRisk: 0,
    mediumRisk: 0,
    lowRisk: 0,
    riskScore: 0
  });

  const [risk, setRisk] = useState("");
  const [severity, setSeverity] = useState("");

  useEffect(() => {
    if (!session) {
      setStats({
        highRisk: 0,
        mediumRisk: 0,
        lowRisk: 0,
        riskScore: 0
      });
      setRisk("");
      setSeverity("");
      return;
    }

    let cancelled = false;

    const fetchRisk = async () => {
      try {
        const res = await axios.get(
          `/api/risk/session/${session}`
        );

        if (!cancelled && res.data && res.data.last) {
          // Only update from backend when it has a real last AI result
          setStats(res.data);
          setRisk(res.data.last?.risk || "");
          setSeverity(res.data.last?.severity || "");
        }
      } catch (err) {
        console.error("Risk fetch failed", err);
      }
    };

    // 🔥 First fetch (may return 0)
    fetchRisk();

    // 🔥 Second fetch after backend finishes updating
    const retry = setTimeout(fetchRisk, 500);

    return () => {
      cancelled = true;
      clearTimeout(retry);
    };
  }, [session, refresh]);

  // When we have a fresh AI result from the current chat, prefer that over DB
  useEffect(() => {
    if (!live) return;

    // Map severity into bucket counts for the bar chart
    let high = 0;
    let medium = 0;
    let low = 0;

    if (live.severity === "High") high = 1;
    if (live.severity === "Medium") medium = 1;
    if (live.severity === "Low") low = 1;

    setStats({
      highRisk: high,
      mediumRisk: medium,
      lowRisk: low,
      riskScore: live.riskLevel ?? 0
    });
    setRisk(live.risk || "");
    setSeverity(live.severity || "");
  }, [live]);

  const chartData = [
    { name: "High", value: stats.highRisk },
    { name: "Medium", value: stats.mediumRisk },
    { name: "Low", value: stats.lowRisk }
  ];

  return (
    <div
      style={{
        width: 300,
        background: "#020617",
        padding: 20,
        borderLeft: "1px solid #1e293b",
        color: "white"
      }}
    >
      {/* Risk Score */}
      <div style={{ fontSize: 18, marginBottom: 5 }}>🛡 Risk Score</div>
      <div style={{ fontSize: 48, fontWeight: "bold", marginBottom: 10 }}>
        {stats.riskScore}
      </div>

      {/* Risk title */}
      <div style={{ fontSize: 16, marginBottom: 6 }}>
        <b>Risk:</b> {risk || "-"}
      </div>

      {/* Severity */}
      <div
        style={{
          fontSize: 16,
          marginBottom: 20,
          color:
            severity === "High"
              ? "#ef4444"
              : severity === "Medium"
              ? "#f97316"
              : severity === "Low"
              ? "#22c55e"
              : "#94a3b8"
        }}
      >
        <b>Severity:</b> {severity || "-"}
      </div>

      {/* Threat Distribution Chart */}
      <div style={{ height: 200, marginTop: 20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
