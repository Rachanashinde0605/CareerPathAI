import React from "react";

function UserProfileCard({ user, latestSkill, career, assessmentCount = 0, onStartAssessment }) {
  if (!user) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-2xl mb-3">
          👤
        </div>
        <h3 className="text-lg font-bold text-slate-800">No Profile Data Available</h3>
        <p className="text-sm text-slate-500 mt-1">Please log in to view your career profile.</p>
      </div>
    );
  }

  const currentSkillsList = latestSkill?.skills
    ? latestSkill.skills.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const currentInterestsList = latestSkill?.interests
    ? latestSkill.interests.split(",").map((i) => i.trim()).filter(Boolean)
    : [];

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header Profile Banner */}
      <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="relative flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white text-blue-700 font-extrabold text-3xl sm:text-4xl flex items-center justify-center shadow-md shrink-0 border-2 border-white/40">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate">
                {user.name || "CareerPath User"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30 backdrop-blur-xs">
                Verified Candidate
              </span>
            </div>
            
            <p className="text-blue-100 text-sm flex items-center justify-center sm:justify-start gap-1.5">
              <span>✉️</span>
              <span>{user.email || "No email on file"}</span>
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              {career ? (
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-lg border border-white/25 text-xs font-medium">
                  <span>🎯 Target Role:</span>
                  <span className="font-bold text-yellow-300">{career}</span>
                </div>
              ) : (
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-lg border border-white/25 text-xs font-medium">
                  <span>🎯 Career Track:</span>
                  <span className="text-blue-200">Assessment Pending</span>
                </div>
              )}

              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-lg border border-white/25 text-xs font-medium">
                <span>🆔 User ID:</span>
                <span className="font-mono">{user.id || "N/A"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details & Overview Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column: Metrics & Quick Facts */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              Career Activity Summary
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <span className="text-lg">📊</span>
                  <span className="text-xs font-medium text-slate-600">Total Assessments</span>
                </div>
                <span className="text-sm font-bold text-slate-800">{assessmentCount}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <span className="text-lg">⚡</span>
                  <span className="text-xs font-medium text-slate-600">Identified Skills</span>
                </div>
                <span className="text-sm font-bold text-slate-800">{currentSkillsList.length}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <span className="text-lg">💡</span>
                  <span className="text-xs font-medium text-slate-600">Focus Interests</span>
                </div>
                <span className="text-sm font-bold text-slate-800">{currentInterestsList.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50/80 rounded-xl border border-blue-100 p-5 text-center">
            <h4 className="text-sm font-bold text-blue-900 mb-1">Looking for a fresh path?</h4>
            <p className="text-xs text-blue-700 mb-3">
              Update your skillset or explore new domain interests anytime.
            </p>
            {onStartAssessment && (
              <button
                onClick={onStartAssessment}
                className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-xs cursor-pointer"
              >
                Launch Assessment 🎯
              </button>
            )}
          </div>
        </div>

        {/* Right 2 Columns: Skills & Interests Snapshot */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                <span>🛠️</span>
                <span>Active Skills Snapshot</span>
              </h3>
              <span className="text-xs text-slate-500">
                {currentSkillsList.length > 0 ? `${currentSkillsList.length} recorded` : "None"}
              </span>
            </div>

            {currentSkillsList.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentSkillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-center">
                <p className="text-xs text-slate-500">No skills registered on your profile yet.</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                <span>🌟</span>
                <span>Career Interests Snapshot</span>
              </h3>
              <span className="text-xs text-slate-500">
                {currentInterestsList.length > 0 ? `${currentInterestsList.length} recorded` : "None"}
              </span>
            </div>

            {currentInterestsList.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentInterestsList.map((interest, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"
                  >
                    ✦ {interest}
                  </span>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-center">
                <p className="text-xs text-slate-500">No interests registered on your profile yet.</p>
              </div>
            )}
          </div>

          {/* Data Privacy & System Notice */}
          <div className="bg-slate-50 rounded-xl border border-slate-200/80 p-4 text-xs text-slate-500 flex items-start space-x-2.5">
            <span className="text-base shrink-0">🔒</span>
            <div>
              <p className="font-medium text-slate-700">Protected Account Security</p>
              <p className="mt-0.5">
                Passwords and sensitive credentials are never stored in client state or transmitted unsafely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfileCard;
