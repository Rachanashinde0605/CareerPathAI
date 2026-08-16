import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function SkillChart({ skills, interests }) {
  const skillCount = skills
    ? skills.split(",").filter((s) => s.trim().length > 0).length
    : 0;

  const interestCount = interests
    ? interests.split(",").filter((s) => s.trim().length > 0).length
    : 0;

  const totalInputs = skillCount + interestCount;

  const data = {
    labels: ["Skills Logged", "Focus Interests"],
    datasets: [
      {
        data: [skillCount, interestCount],
        backgroundColor: [
          "#3B82F6", // Blue
          "#10B981"  // Emerald
        ],
        borderColor: [
          "#2563EB",
          "#059669"
        ],
        borderWidth: 2,
        hoverOffset: 6
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 16,
          usePointStyle: true,
          font: {
            size: 12,
            weight: "600"
          },
          color: "#475569"
        }
      },
      tooltip: {
        backgroundColor: "#1e293b",
        padding: 10,
        cornerRadius: 8,
        titleFont: { size: 12, weight: "bold" },
        bodyFont: { size: 12 }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <span>📊</span>
            <span>Profile Input Distribution</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Ratio of identified skills to career interests</p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
          {totalInputs} Total Items
        </span>
      </div>

      <div className="h-64 w-full relative flex items-center justify-center">
        {totalInputs > 0 ? (
          <Pie data={data} options={options} />
        ) : (
          <div className="text-center p-6 text-slate-400 text-xs">
            Enter your skills and interests to render analytics chart.
          </div>
        )}
      </div>
    </div>
  );
}

export default SkillChart;