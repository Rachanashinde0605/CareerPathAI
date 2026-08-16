import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import UserProfileCard from "../components/UserProfileCard";
import SkillGapSection from "../components/SkillGapSection";
import RecommendationHistory from "../components/RecommendationHistory";
import SkillChart from "../components/SkillChart";
import jsPDF from "jspdf";
import {
  saveSkills,
  getRecommendation,
  getLatestUserSkill,
  getUserSkills,
} from "../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "assessment" | "history" | "profile"
  const [data, setData] = useState({
    skills: "",
    interests: "",
  });
  const [career, setCareer] = useState("");
  const [history, setHistory] = useState([]);
  const [latestSkill, setLatestSkill] = useState(null);

  // Status & Feedback States
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Helper to derive career if not explicitly set
  const deriveRole = (skills = "", interests = "") => {
    const s = (skills || "").toLowerCase();
    const i = (interests || "").toLowerCase();
    if (s.includes("java") && i.includes("backend")) return "Backend Developer";
    if (s.includes("python") && i.includes("ai")) return "AI Engineer";
    if (s.includes("aws") || i.includes("cloud")) return "Cloud Engineer";
    if (s.includes("sql")) return "Data Analyst";
    return "Software Engineer";
  };

  // Load user, latest assessment, and history
  const loadUserData = async () => {
    try {
      setInitialLoading(true);
      const stored = localStorage.getItem("careerpath_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);

        if (parsed.id) {
          // Fetch latest skill submission
          try {
            const skill = await getLatestUserSkill(parsed.id);
            if (skill && skill.skills) {
              setLatestSkill(skill);
              setData({
                skills: skill.skills || "",
                interests: skill.interests || "",
              });
              const matchedRole = deriveRole(skill.skills, skill.interests);
              setCareer(matchedRole);
            }
          } catch {
            // Non-critical fallback
          }

          // Fetch full history
          loadHistory(parsed.id);
        }
      }
    } catch {
      setErrorMessage("Unable to retrieve user session data.");
    } finally {
      setInitialLoading(false);
    }
  };

  const loadHistory = async (userId) => {
    if (!userId) return;
    try {
      setHistoryLoading(true);
      const historyData = await getUserSkills(userId);
      if (Array.isArray(historyData)) {
        setHistory(historyData);
      }
    } catch {
      // Non-blocking fallback
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const addSuggestion = (field, value) => {
    const current = data[field] ? data[field].split(",").map((s) => s.trim()).filter(Boolean) : [];
    if (!current.some((item) => item.toLowerCase() === value.toLowerCase())) {
      const updated = [...current, value].join(", ");
      setData({
        ...data,
        [field]: updated,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await saveSkills(data, user?.id || null);

      if (response.ok) {
        const recResponse = await getRecommendation(data.skills, data.interests);
        const result = await recResponse.text();

        setCareer(result);
        setSuccessMessage("Career assessment updated successfully!");
        
        // Refresh history and latest data
        if (user?.id) {
          loadHistory(user.id);
          setLatestSkill({
            skills: data.skills,
            interests: data.interests,
            userId: user.id,
            userName: user.name,
          });
        }

        // Switch to overview to show fresh results
        setTimeout(() => {
          setActiveTab("overview");
        }, 600);
      } else {
        setErrorMessage("Unable to save skills. Please check your inputs and try again.");
      }
    } catch {
      setErrorMessage("Error connecting to server. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("careerpath_user");
    window.location.href = "/";
  };

  const selectHistoryEntry = (entry, role) => {
    setData({
      skills: entry.skills || "",
      interests: entry.interests || "",
    });
    setCareer(role || deriveRole(entry.skills, entry.interests));
    setActiveTab("overview");
  };

  const getRoadmap = () => {
    switch (career) {
      case "Backend Developer":
        return [
          "Master Core Java & Object-Oriented Principles",
          "Build Enterprise APIs with Spring Boot",
          "Database Modeling & Performance Tuning with SQL",
          "Design Scalable RESTful Architectures",
          "Explore Microservices & Cloud-Native Deployment",
        ];

      case "AI Engineer":
        return [
          "Master Python & Algorithmic Foundations",
          "Data Analysis with NumPy, Pandas & Matplotlib",
          "Supervised & Unsupervised Machine Learning",
          "Deep Learning Models with TensorFlow & PyTorch",
          "Deploy End-to-End AI Applications to Production",
        ];

      case "Cloud Engineer":
        return [
          "Linux System Administration & Shell Scripting",
          "Cloud Infrastructure & Services on AWS / GCP",
          "Containerization with Docker & Multi-stage Builds",
          "Cluster Orchestration with Kubernetes",
          "Automated Infrastructure as Code & CI/CD Pipelines",
        ];

      case "Data Analyst":
        return [
          "Advanced SQL Queries, Window Functions & CTEs",
          "Python / R for Data Wrangling & EDA",
          "Business Intelligence & Dashboards with Power BI / Tableau",
          "Applied Statistical Methods & Hypothesis Testing",
          "Executive Reporting & Data-Driven Storytelling",
        ];

      default:
        return [
          "Data Structures & Algorithmic Problem Solving",
          "Full-Stack Web Architecture & Modular Code",
          "Version Control with Git & Team Collaboration",
          "End-to-End Project Development & Testing",
          "Technical System Design & Interview Preparation",
        ];
    }
  };

  const getCareerDetails = () => {
    switch (career) {
      case "Backend Developer":
        return {
          salary: "₹6 - 18 LPA",
          growth: "Junior Engineer → Senior Backend Dev → Solutions Architect",
          matchReason: "Strong affinity for core server-side languages, structured logic, and database systems.",
        };

      case "AI Engineer":
        return {
          salary: "₹10 - 28 LPA",
          growth: "ML Associate → AI Engineer → Principal Research Scientist",
          matchReason: "Demonstrated interest in intelligent algorithms, data modeling, and Python ecosystems.",
        };

      case "Cloud Engineer":
        return {
          salary: "₹8 - 22 LPA",
          growth: "Cloud Ops → DevOps Architect → VP of Infrastructure",
          matchReason: "Focus on cloud platforms, scalable deployment pipelines, and modern infrastructure.",
        };

      case "Data Analyst":
        return {
          salary: "₹5 - 14 LPA",
          growth: "Data Analyst → Analytics Consultant → Chief Data Officer",
          matchReason: "Analytical strengths in SQL, data visualization, and metric-driven business insights.",
        };

      default:
        return {
          salary: "₹5 - 12 LPA",
          growth: "Associate Engineer → Full-Stack Developer → Tech Lead",
          matchReason: "Versatile technical foundation with broad software engineering problem-solving capabilities.",
        };
    }
  };

  const getTechnologies = () => {
    switch (career) {
      case "Backend Developer":
        return ["Java", "Spring Boot", "SQL", "REST API", "Microservices"];

      case "Cloud Engineer":
        return ["AWS", "Docker", "Kubernetes", "Linux", "CI/CD"];

      case "AI Engineer":
        return ["Python", "TensorFlow", "Pandas", "Scikit-Learn", "Machine Learning"];

      case "Data Analyst":
        return ["SQL", "Power BI", "Excel", "Python", "Statistics"];

      default:
        return ["DSA", "Git", "JavaScript", "REST APIs", "Clean Architecture"];
    }
  };

  const downloadReport = () => {
    try {
      const doc = new jsPDF();
      const details = getCareerDetails();
      const roadmap = getRoadmap();
      const techs = getTechnologies();

      // Brand Header
      doc.setFillColor(37, 99, 235); // Royal Blue
      doc.rect(0, 0, 210, 24, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.text("CareerPath AI 2.0 - Career Guidance Report", 14, 16);

      // Candidate Info
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Candidate: ${user?.name || "CareerPath Candidate"}`, 14, 34);
      doc.text(`Email: ${user?.email || "N/A"}`, 14, 40);
      doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, 14, 46);

      // Divider
      doc.setDrawColor(226, 232, 240);
      doc.line(14, 50, 196, 50);

      // Recommendation Banner
      doc.setFillColor(240, 249, 255);
      doc.roundedRect(14, 54, 182, 24, 3, 3, "F");
      doc.setTextColor(30, 58, 138);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Recommended Career Path:", 20, 63);
      doc.setFontSize(15);
      doc.setTextColor(37, 99, 235);
      doc.text(career || "Software Engineer", 20, 72);

      // Inputs Summary
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Assessment Profile", 14, 90);

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.text(`• Current Skills: ${data.skills || "None specified"}`, 16, 98);
      doc.text(`• Focus Interests: ${data.interests || "None specified"}`, 16, 105);
      doc.text(`• Match Justification: ${details.matchReason}`, 16, 112);

      // Career Insights
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Career Insights", 14, 126);

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.text(`• Typical Industry Compensation: ${details.salary}`, 16, 134);
      doc.text(`• Career Progression: ${details.growth}`, 16, 141);
      doc.text(`• Key Target Technologies: ${techs.join(", ")}`, 16, 148);

      // Learning Roadmap
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Suggested Milestone Roadmap", 14, 162);

      let yPos = 170;
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      roadmap.forEach((step, idx) => {
        doc.text(`${idx + 1}. ${step}`, 16, yPos);
        yPos += 8;
      });

      // Footer
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(8);
      doc.text("CareerPath AI 2.0 — Confidential Career Guidance Report", 14, 285);

      doc.save(`${(user?.name || "CareerPath").replace(/\s+/g, "_")}_Career_Report.pdf`);
    } catch {
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const skillCount = data.skills
    ? data.skills.split(",").filter((s) => s.trim().length > 0).length
    : 0;

  const interestCount = data.interests
    ? data.interests.split(",").filter((s) => s.trim().length > 0).length
    : 0;

  const quickSkills = ["Java", "Spring Boot", "Python", "SQL", "AWS", "Docker", "React", "Machine Learning"];
  const quickInterests = ["Backend", "AI", "Cloud", "Data Science", "System Design", "DevOps"];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Top Navbar */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={logout}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Error State Banner */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between animate-fade-in shadow-xs">
            <div className="flex items-center space-x-2.5">
              <span className="text-lg">⚠️</span>
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage("")}
              className="text-rose-500 hover:text-rose-700 font-bold text-base cursor-pointer px-2"
            >
              ✕
            </button>
          </div>
        )}

        {/* Success State Banner */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between animate-fade-in shadow-xs">
            <div className="flex items-center space-x-2.5">
              <span className="text-lg">✅</span>
              <span>{successMessage}</span>
            </div>
            <button
              onClick={() => setSuccessMessage("")}
              className="text-emerald-500 hover:text-emerald-700 font-bold text-base cursor-pointer px-2"
            >
              ✕
            </button>
          </div>
        )}

        {/* Tab 1: OVERVIEW / DASHBOARD */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Banner */}
            <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-12 translate-x-12"></div>
              
              <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold mb-3 border border-white/20">
                    <span>✨</span>
                    <span>Career Guidance Intelligence</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                    Welcome back, {user?.name || "Candidate"}! 👋
                  </h1>
                  <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
                    Discover personalized career paths tailored to your verified skills, market demands, and learning objectives.
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
                  <button
                    onClick={() => setActiveTab("assessment")}
                    className="px-5 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-sm rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                  >
                    <span>🎯</span>
                    <span>New Assessment</span>
                  </button>
                  {career && (
                    <button
                      onClick={downloadReport}
                      className="px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white font-bold text-sm rounded-xl backdrop-blur-md border border-white/30 transition cursor-pointer flex items-center space-x-2"
                    >
                      <span>📥</span>
                      <span>Export PDF</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Identified Skills</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{skillCount}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
                  🛠️
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Focus Interests</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{interestCount}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl">
                  💡
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Matched Role</p>
                  <p className="text-lg sm:text-xl font-extrabold text-blue-600 mt-1 truncate max-w-[170px]" title={career}>
                    {career || "Assessment Pending"}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl">
                  🎯
                </div>
              </div>
            </div>

            {/* Main Career Recommendation & Insights */}
            {career ? (
              <div className="space-y-8">
                {/* Career Recommendation Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Recommended Career Path
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                        {career}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-2xl">
                        {getCareerDetails().matchReason}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Salary Range</p>
                        <p className="text-base font-extrabold text-emerald-700">{getCareerDetails().salary}</p>
                      </div>
                      <div className="border-l border-slate-200 pl-4">
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Growth Path</p>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">{getCareerDetails().growth}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recommended Target Technologies Chips */}
                  <div className="pt-6">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                      Target Technologies for this Role
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {getTechnologies().map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs"
                        >
                          ⚡ {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skill Gap Analysis Section */}
                <SkillGapSection
                  skills={data.skills}
                  career={career}
                  technologies={getTechnologies()}
                  roadmap={getRoadmap()}
                />

                {/* Analytics & Roadmap Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left: Learning Roadmap */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                          <span>🗺️</span>
                          <span>Personalized Learning Roadmap</span>
                        </h3>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                          {getRoadmap().length} Milestones
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-5">
                        Follow this sequential track to transition into the {career} domain.
                      </p>

                      <div className="space-y-3">
                        {getRoadmap().map((step, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition"
                          >
                            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              ✓
                            </span>
                            <div>
                              <p className="text-xs font-bold text-slate-800 leading-snug">{step}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100">
                      <button
                        onClick={downloadReport}
                        className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
                      >
                        <span>📥 Download PDF Career Blueprint</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Input Distribution Chart */}
                  <div>
                    <SkillChart skills={data.skills} interests={data.interests} />
                  </div>
                </div>
              </div>
            ) : (
              /* Empty state when no recommendation yet */
              <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 border border-blue-100">
                  🎯
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No Career Recommendation Generated Yet</h3>
                <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
                  Provide your technical skills and domain interests in the assessment tab to generate a tailored career blueprint.
                </p>
                <button
                  onClick={() => setActiveTab("assessment")}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md transition cursor-pointer"
                >
                  <span>Launch Assessment Form</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: NEW ASSESSMENT FORM */}
        {activeTab === "assessment" && (
          <div className="max-w-3xl mx-auto animate-fade-in">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
              <div className="text-center max-w-lg mx-auto mb-8">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-3 border border-blue-100">
                  🎯
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Career Path Assessment
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-2">
                  Enter your current technical skills and target interests to receive an algorithmic career recommendation.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Skills Input */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Technical Skills
                    </label>
                    <span className="text-[11px] text-slate-400">Comma separated</span>
                  </div>
                  <input
                    type="text"
                    name="skills"
                    placeholder="e.g. Java, Python, SQL, React, Docker"
                    value={data.skills}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50 transition"
                    required
                  />

                  {/* Quick Skill Tags */}
                  <div className="mt-2.5">
                    <p className="text-[11px] text-slate-400 mb-1.5">Quick Add Suggestions:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickSkills.map((s, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => addSuggestion("skills", s)}
                          className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border border-slate-200 transition cursor-pointer"
                        >
                          + {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interests Input */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Career / Domain Interests
                    </label>
                    <span className="text-[11px] text-slate-400">Comma separated</span>
                  </div>
                  <input
                    type="text"
                    name="interests"
                    placeholder="e.g. Backend, AI, Cloud, Data Science, DevOps"
                    value={data.interests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50 transition"
                    required
                  />

                  {/* Quick Interest Tags */}
                  <div className="mt-2.5">
                    <p className="text-[11px] text-slate-400 mb-1.5">Quick Add Suggestions:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickInterests.map((i, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => addSuggestion("interests", i)}
                          className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200 transition cursor-pointer"
                        >
                          + {i}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white transition flex items-center justify-center space-x-2 shadow-md cursor-pointer ${
                      loading
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Evaluating Career Profile...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate Career Blueprint</span>
                        <span>🚀</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Tab 3: RECOMMENDATION HISTORY */}
        {activeTab === "history" && (
          <RecommendationHistory
            history={history}
            loading={historyLoading}
            onSelectEntry={selectHistoryEntry}
            onNewAssessment={() => setActiveTab("assessment")}
          />
        )}

        {/* Tab 4: USER PROFILE */}
        {activeTab === "profile" && (
          <UserProfileCard
            user={user}
            latestSkill={latestSkill}
            career={career}
            assessmentCount={history.length}
            onStartAssessment={() => setActiveTab("assessment")}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>CareerPath AI 2.0 — Protected & Production-Ready Platform</p>
          <p className="text-[11px] text-slate-400">© 2026 All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;