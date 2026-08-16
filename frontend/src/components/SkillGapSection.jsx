import React from "react";

function SkillGapSection({ skills = "", career = "", technologies = [], roadmap = [] }) {
  // Parse user entered skills
  const userSkillList = skills
    ? skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const normalizedUserSkills = userSkillList.map((s) => s.toLowerCase());

  // Derive target role technologies from standard blueprint
  const targetTechs = technologies.length > 0 ? technologies : [];

  // Determine acquired skills from target blueprint
  const acquiredFromTarget = targetTechs.filter((tech) =>
    normalizedUserSkills.some((userSkill) =>
      userSkill.includes(tech.toLowerCase()) || tech.toLowerCase().includes(userSkill)
    )
  );

  // Suggested skills to explore (target technologies not explicitly listed in user skills)
  const suggestedToExplore = targetTechs.filter(
    (tech) => !acquiredFromTarget.includes(tech)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>🔍</span>
            <span>Skill Alignment & Suggested Areas to Explore</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent comparison between your current skillset and standard industry technologies for <span className="font-semibold text-blue-600">{career || "your role"}</span>.
          </p>
        </div>
        <div className="self-start sm:self-auto px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
          💡 Curated Suggestions
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Current Skills */}
        <div className="bg-slate-50/70 rounded-xl p-5 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Current Acquired Skills</span>
            </h4>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
              {userSkillList.length} Entered
            </span>
          </div>

          {userSkillList.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {userSkillList.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs"
                >
                  <span className="mr-1.5 text-emerald-600">✓</span>
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic py-2">No skills registered yet.</p>
          )}

          <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
            These represent the verified skills you've entered for your career path assessment.
          </p>
        </div>

        {/* Right: Suggested Skills to Explore */}
        <div className="bg-slate-50/70 rounded-xl p-5 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span>Suggested Skills to Explore (Suggestions)</span>
            </h4>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
              {suggestedToExplore.length} Recommended
            </span>
          </div>

          {suggestedToExplore.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestedToExplore.map((tech, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs"
                >
                  <span className="mr-1.5 text-indigo-500">✦</span>
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-800 font-medium">
              🎉 Excellent coverage! You've listed all core industry technologies for this role blueprint.
            </div>
          )}

          <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
            *Note: These are optional learning suggestions based on industry role profiles, not strict prerequisites.
          </p>
        </div>
      </div>

      {/* Suggested Learning Milestones */}
      {roadmap.length > 0 && (
        <div className="pt-2">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Suggested Milestone Path
          </h4>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {roadmap.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-mono">
                    STEP {idx + 1}
                  </span>
                  <span className="text-xs">📌</span>
                </div>
                <p className="text-xs font-bold text-slate-800 leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillGapSection;
