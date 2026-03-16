import { useEffect, useState } from "react";

import RiskOverview from "../components/dashboard/RiskOverview";
import AlertsPanel from "../components/dashboard/AlertsPanel";
import Sidebar from "../components/dashboard/Sidebar";
import AIInsights from "../components/dashboard/AIInsights";
import ThreatDistribution from "../components/dashboard/ThreatDistribution";
import TrendChart from "../components/dashboard/TrendChart";
import VulnerabilityPanel from "../components/dashboard/VulnerabilityPanel";
import WeeklySecurityReport from "../components/dashboard/WeeklySecurityReport";

import {
  getOverview,
  getCategory,
  getTrend,
  getAlerts
} from "../utils/dashboardApi";

import "./Dashboard.css";

// Background image
//import dashboardBg from "../assets/images/bg.png";

export default function Dashboard() {

  const userId = "vivek123";

  const [overview, setOverview] = useState(null);
  const [category, setCategory] = useState([]);
  const [trend, setTrend] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {

    async function loadDashboard() {
      try {

        const o = await getOverview(userId);
        const c = await getCategory(userId);
        const t = await getTrend(userId);
        const a = await getAlerts(userId);

        setOverview(o.data);
        setCategory(c.data);
        setTrend(t.data);
        setAlerts(a.data);

      } catch (err) {

        console.error("Dashboard API failed, using demo data", err);

        // fallback demo data so dashboard always loads
        setOverview({
          riskScore: 42,
          securityHealth: 78,
          recentEvents: [{ id: 1 }, { id: 2 }, { id: 3 }],
          alerts: [{ id: 1 }, { id: 2 }]
        });

        setCategory([
          { name: "Phishing", value: 4 },
          { name: "Malware", value: 3 },
          { name: "Spam", value: 2 }
        ]);

        setTrend([
          { week: "Mon", threats: 2 },
          { week: "Tue", threats: 3 },
          { week: "Wed", threats: 1 },
          { week: "Thu", threats: 4 },
          { week: "Fri", threats: 2 }
        ]);

        setAlerts([
          { id: 1, message: "Suspicious login attempt detected" },
          { id: 2, message: "Malicious attachment blocked" }
        ]);

      }
    }

    loadDashboard();

  }, []);

  if (!overview) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 bg-[#0F1419]">
        Loading GuardLY Dashboard...
      </div>
    );
  }

  return (

    <div className="dashboard-root">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Dashboard */}
      <div className="dashboard-main">

        {/* Header */}
        <div className="dashboard-header" style={{ marginBottom: 28 }}>
          <h1>Security Dashboard</h1>
          <p>
            AI-powered personal cybersecurity insights
          </p>
        </div>

        {/* Top Risk Stats */}
        <RiskOverview data={overview} />

        {/* Analytics Section */}
        <div className="dashboard-grid-12" style={{ marginTop: 28 }}>

          <div className="dashboard-col-8">
            <TrendChart data={trend} />
          </div>

          <div className="dashboard-col-4">
            <ThreatDistribution data={category} />
          </div>

        </div>

        {/* Intelligence Section */}
        <div className="dashboard-grid-12" style={{ marginTop: 28 }}>

          <div className="dashboard-col-6">
            <VulnerabilityPanel />
          </div>

          <div className="dashboard-col-6">
            <AIInsights />
          </div>

        </div>

        {/* Alerts */}
        <div style={{ marginTop: 28 }}>
          <AlertsPanel alerts={alerts} />
        </div>

        {/* Weekly Report */}
        <div style={{ marginTop: 28 }}>
          <WeeklySecurityReport userId={userId} />
        </div>

      </div>

    </div>
  );
}