import React from "react";

function RecommendationHistory({ history = [], onSelectEntry, onNewAssessment, loading = false }) {
  // Helper to derive recommendation title from skills and interests using standard logic
  const deriveRole = (skills = "", interests = "") => {
    const s = (skills || "").toLowerCase();
    const i = (interests || "").toLowerCase();

    if (s.includes("java") && i.includes("backend")) return "Backend Developer";
    if (s.includes("python") && i.includes("ai")) return "AI Engineer";
    if (s.includes("aws") || i.includes("cloud")) return "Cloud Engineer";
    if (s.includes("sql")) return "Data Analyst";
    return "Software Engineer";
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs max-w-4xl mx-auto space-y-4 animate-pulse">
        <div className="h-6 bg-slate-200 rounded w-1/4"></div>
        <div className="h-4 bg-slate-100 rounded w-1/2"></div>
        <div className="space-y-3 pt-4">
          <div className="h-20 bg-slate-100 rounded-xl"></div>
          <div className="h-20 bg-slate-100 rounded-xl"></div>
          <div className="h-20 bg-slate-100 rounded-xl"></div>
        </div>
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs animate-fade-in">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 border border-blue-100">
          📜
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Assessment History Found</h3>
        <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
          You haven't submitted any skill assessments yet. Run your first assessment to unlock personalized career recommendations.
        </p>
        {onNewAssessment && (
          <button
            onClick={onNewAssessment}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition shadow-xs cursor-pointer"
          >
            <span>🎯 Start First Assessment</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
            <span>📜</span>
            <span>Assessment & Recommendation History</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review your previous skill submissions and corresponding career guidance insights.
          </p>
        </div>
        <div className="text-xs font-bold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg self-start sm:self-auto border border-slate-200">
          {history.length} Total {history.length === 1 ? "Record" : "Records"}
        </div>
      </div>

      <div className="space-y-4">
        {history.map((entry, idx) => {
          const role = deriveRole(entry.skills, entry.interests);
          const skillArray = entry.skills
            ? entry.skills.split(",").map((s) => s.trim()).filter(Boolean)
            : [];
          const interestArray = entry.interests
            ? entry.interests.split(",").map((i) => i.trim()).filter(Boolean)
            : [];

          return (
            <div
              key={entry.id || idx}
              className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:border-blue-300 transition hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 font-bold text-xs flex items-center justify-center border border-blue-100 font-mono">
                    #{history.length - idx}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                      <span>{role}</span>
                      {idx === 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Latest
                        </span>
                      )}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Record ID: {entry.id || "N/A"}
                    </p>
                  </div>
                </div>

                {onSelectEntry && (
                  <button
                    onClick={() => onSelectEntry(entry, role)}
                    className="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition cursor-pointer"
                  >
                    View in Dashboard ↗
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Submitted Skills ({skillArray.length})
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skillArray.length > 0 ? (
                      skillArray.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">None specified</span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Focus Interests ({interestArray.length})
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {interestArray.length > 0 ? (
                      interestArray.map((i, iIdx) => (
                        <span
                          key={iIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                        >
                          {i}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">None specified</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RecommendationHistory;
