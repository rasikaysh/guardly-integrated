export default function AlertsPanel({ alerts }) {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-800">

      <h2 className="text-xl font-semibold mb-6">
        Security Alerts
      </h2>

      {alerts.length === 0 ? (
        <p className="text-gray-400">
          No alerts detected.
        </p>
      ) : (
        alerts.map((alert, index) => (
          <div
            key={index}
            className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
          >
            {alert.message}
          </div>
        ))
      )}
    </div>
  );
}
