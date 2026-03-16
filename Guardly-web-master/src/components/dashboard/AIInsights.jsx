export default function AIInsights({ data }) {

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-800">
      
      <h2 className="text-xl font-semibold mb-6">
        AI Insights
      </h2>

      <p className="text-gray-300 leading-relaxed">
        Most detected threats this week are related to phishing attempts.
        We recommend enabling two-factor authentication and reviewing suspicious links.
      </p>

      <div className="mt-6 space-y-2">
        <div className="text-sm text-yellow-400">
          • Enable 2FA for banking apps
        </div>
        <div className="text-sm text-yellow-400">
          • Review suspicious messages
        </div>
        <div className="text-sm text-yellow-400">
          • Update device security patches
        </div>
      </div>

    </div>
  );
}
