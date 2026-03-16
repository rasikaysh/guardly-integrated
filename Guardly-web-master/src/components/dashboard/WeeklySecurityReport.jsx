export default function WeeklySecurityReport({ userId }) {

  const downloadPDF = () => {
    window.open(`http://localhost:3000/report/pdf/${userId}`);
  };

  const downloadDOC = () => {
    window.open(`http://localhost:3000/report/doc/${userId}`);
  };

  return (
    <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800 shadow-lg">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Weekly Security Reports</h2>

        <div className="space-x-4">
          <button
            onClick={downloadPDF}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Download PDF
          </button>

          <button
            onClick={downloadDOC}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Download DOC
          </button>
        </div>
      </div>

      <div className="text-gray-400">
        This report includes risk summary, threat logs,
        alerts, and AI recommendations for the past week.
      </div>

    </div>
  );
}
