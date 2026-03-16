export default function Sidebar() {
  return (
    <div className="dashboard-sidebar">

      <h2 className="text-2xl font-bold mb-10">GuardLY</h2>

      <nav className="space-y-6 text-gray-400">

        <div className="hover:text-white cursor-pointer">Dashboard</div>
        <div className="hover:text-white cursor-pointer">Threat Analytics</div>
        <div className="hover:text-white cursor-pointer">Vulnerabilities</div>
        <div className="hover:text-white cursor-pointer">AI Insights</div>
        <div className="hover:text-white cursor-pointer">Reports</div>
        <div className="hover:text-white cursor-pointer">Settings</div>

      </nav>

    </div>
  );
}
