import { useState } from "react";
import API from "../../services/Axios";

const ReportSidebar = ({
  reports,
  setReports,
  selectedReport,
  setSelectedReport,
}) => {
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const updateReportName = async (reportId) => {
    if (saving) return;

    const trimmedName = name.trim();

    if (!trimmedName) {
      setEditingId(null);
      return;
    }

    try {
      setSaving(true);

      await API.patch(`/api/interview/${reportId}`, {
        reportName: trimmedName,
      });

      // Update reports list
      setReports((prev) =>
        prev.map((report) =>
          report._id === reportId
            ? { ...report, reportName: trimmedName }
            : report
        )
      );

      // Update selected report
      if (selectedReport?._id === reportId) {
        setSelectedReport((prev) => ({
          ...prev,
          reportName: trimmedName,
        }));
      }

      setEditingId(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-72 border-r border-gray-800 bg-black p-5 overflow-y-auto">

      <h1 className="text-xl font-bold mb-6">
        Reports
      </h1>

      <div className="space-y-3">

        {reports.length === 0 ? (
          <p className="text-center text-gray-500">
            No reports yet
          </p>
        ) : (
          reports.map((report) => (
            <button
              key={report._id}
              onClick={() => {
                if (editingId) return;
                setSelectedReport(report);
              }}
              className={`w-full text-left rounded-xl p-4 transition-all border ${
                selectedReport?._id === report._id
                  ? "bg-white text-black border-white"
                  : "bg-gray-900 border-gray-800 hover:bg-gray-800"
              }`}
            >
              {editingId === report._id ? (
                <input
                  autoFocus
                  value={name}
                  disabled={saving}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => updateReportName(report._id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.target.blur();
                    }

                    if (e.key === "Escape") {
                      setEditingId(null);
                      setName(report.reportName);
                    }
                  }}
                  className="w-full bg-transparent border-b border-blue-500 outline-none font-semibold"
                />
              ) : (
                <h2
                  className="font-semibold cursor-text"
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setEditingId(report._id);
                    setName(report.reportName);
                  }}
                >
                  {report.reportName}
                </h2>
              )}

              <p className="text-sm opacity-70 mt-2">
                Match Score: {report.matchScore}%
              </p>

              <p className="text-xs opacity-60 mt-1">
                {new Date(report.createdAt).toLocaleDateString()}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default ReportSidebar;