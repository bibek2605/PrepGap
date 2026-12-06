const ReportContent = ({ report, activeTab }) => {
  if (!report) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white">
            No Report Selected
          </h2>
          <p className="text-gray-400 mt-2">
            Generate your first interview report to see your analysis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-8">

      {/* Technical Questions */}
      {activeTab === "technical" && (
        <>
          <h2 className="text-3xl font-bold mb-8">
            Technical Questions
          </h2>

          {report.technicalQuestions.length === 0 ? (
            <p className="text-gray-400">
              No technical questions.
            </p>
          ) : (
            <div className="space-y-6">
              {report.technicalQuestions.map((q, index) => (
                <div
                  key={index}
                  className="bg-gray-900 rounded-xl p-6 border border-gray-800"
                >
                  <h3 className="font-semibold text-lg">
                    Q{index + 1}. {q.question}
                  </h3>

                  <p className="mt-3 text-gray-300">
                    <span className="font-semibold text-white">
                      Intention:
                    </span>{" "}
                    {q.intention}
                  </p>

                  <p className="mt-3 text-gray-300">
                    <span className="font-semibold text-white">
                      Suggested Answer:
                    </span>{" "}
                    {q.answer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Behavioural Questions */}
      {activeTab === "behavioural" && (
        <>
          <h2 className="text-3xl font-bold mb-8">
            Behavioural Questions
          </h2>

          <div className="space-y-6">
            {report.behavioralQuestions.map((q, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl p-6 border border-gray-800"
              >
                <h3 className="font-semibold text-lg">
                  Q{index + 1}. {q.question}
                </h3>

                <p className="mt-3 text-gray-300">
                  <span className="font-semibold text-white">
                    Intention:
                  </span>{" "}
                  {q.intention}
                </p>

                <p className="mt-3 text-gray-300">
                  <span className="font-semibold text-white">
                    Suggested Answer:
                  </span>{" "}
                  {q.answer}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Roadmap */}
      {activeTab === "roadmap" && (
        <>
          <h2 className="text-3xl font-bold mb-8">
            Preparation Roadmap
          </h2>

          <div className="space-y-6">
            {report.preparationPlan.map((day) => (
              <div
                key={day._id}
                className="bg-gray-900 rounded-xl p-6 border border-gray-800"
              >
                <h3 className="text-xl font-semibold">
                  Day {day.day}: {day.focus}
                </h3>

                <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-300">
                  {day.tasks.map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Skill Gaps */}
      {activeTab === "skill" && (
        <>
          <h2 className="text-3xl font-bold mb-8">
            Skill Gaps
          </h2>

          <div className="space-y-4">
            {report.skillGaps.map((skill, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-gray-900 rounded-xl p-5 border border-gray-800"
              >
                <span className="font-medium">
                  {skill.skill}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    skill.severity === "high"
                      ? "bg-red-600"
                      : skill.severity === "medium"
                      ? "bg-yellow-500 text-black"
                      : "bg-green-600"
                  }`}
                >
                  {skill.severity}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ReportContent;