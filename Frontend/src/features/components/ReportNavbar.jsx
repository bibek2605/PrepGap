const tabs = [
  {
    id: "technical",
    label: "Technical Questions",
  },
  {
    id: "behavioural",
    label: "Behavioural Questions",
  },
  {
    id: "roadmap",
    label: "Roadmap",
  },
  {
    id: "skill",
    label: "Skill Gaps",
  },
];

const ReportNavbar = ({ activeTab, setActiveTab, report }) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-black">

      <div className="flex gap-3 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap px-5 py-2 rounded-lg transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {report && (
        <div className="hidden md:flex items-center gap-3">
          <span className="text-gray-400">Match Score</span>

          <div className="px-4 py-2 rounded-lg bg-green-600 font-semibold">
            {report.matchScore}%
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportNavbar;