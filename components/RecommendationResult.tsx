"use client";

import ExportButtons from "./ExportButtons";

interface AnalysisResult {
  requirement: string;
  recommendedSpec: {
    cpu: string;
    cpuReason: string;
    ram: string;
    ramReason: string;
    gpu: string;
    gpuReason: string;
    storage: string;
    storageReason: string;
  };
  topPicks: {
    rank: number;
    brand: string;
    model: string;
    price: number;
    highlights: string[];
    reason: string;
  }[];
  summary: string;
}

interface RecommendationResultProps {
  result: AnalysisResult;
  budget: number;
  usage: string;
}

const USAGE_LABELS: Record<string, string> = {
  gaming: "🎮 เล่นเกม",
  work: "💼 ทำงาน",
  study: "📚 เรียน",
  video_editing: "🎬 ตัดต่อ",
  general: "🌐 ทั่วไป",
};

export default function RecommendationResult({
  result,
  budget,
  usage,
}: RecommendationResultProps) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">ผลการวิเคราะห์</h2>
            <p className="text-blue-100 text-sm mt-1">
              งบ {budget.toLocaleString()} บาท | {USAGE_LABELS[usage] || usage}
            </p>
          </div>
          <ExportButtons
            targetId="recommendation-content"
            filename={`notebook-recommendation-${budget}`}
          />
        </div>
      </div>

      {/* Content */}
      <div
        id="recommendation-content"
        className="bg-white border border-gray-200 rounded-b-xl p-6 shadow-sm space-y-6"
      >
        {/* Requirement Summary */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-blue-800 font-medium">{result.requirement}</p>
        </div>

        {/* Recommended Spec */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">⚙️</span> สเปกที่แนะนำ
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpecCard
              label="CPU"
              value={result.recommendedSpec.cpu}
              reason={result.recommendedSpec.cpuReason}
              color="blue"
            />
            <SpecCard
              label="RAM"
              value={result.recommendedSpec.ram}
              reason={result.recommendedSpec.ramReason}
              color="green"
            />
            <SpecCard
              label="GPU"
              value={result.recommendedSpec.gpu}
              reason={result.recommendedSpec.gpuReason}
              color="purple"
            />
            <SpecCard
              label="Storage"
              value={result.recommendedSpec.storage}
              reason={result.recommendedSpec.storageReason}
              color="orange"
            />
          </div>
        </div>

        {/* Top Picks */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🏆</span> รุ่นที่แนะนำ ({result.topPicks.length} อันดับ)
          </h3>
          <div className="space-y-3">
            {result.topPicks.map((pick) => (
              <div
                key={pick.rank}
                className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-7 h-7 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {pick.rank}
                      </span>
                      <h4 className="font-bold text-gray-800">
                        {pick.brand} {pick.model}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {pick.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      <span className="font-medium text-green-600">
                        เหตุผล:
                      </span>{" "}
                      {pick.reason}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-blue-600">
                      ฿{pick.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-xl">📝</span> สรุป
          </h3>
          <p className="text-gray-600">{result.summary}</p>
        </div>
      </div>
    </div>
  );
}

function SpecCard({
  label,
  value,
  reason,
  color,
}: {
  label: string;
  value: string;
  reason: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "border-blue-200 bg-blue-50",
    green: "border-green-200 bg-green-50",
    purple: "border-purple-200 bg-purple-50",
    orange: "border-orange-200 bg-orange-50",
  };
  const textColor: Record<string, string> = {
    blue: "text-blue-700",
    green: "text-green-700",
    purple: "text-purple-700",
    orange: "text-orange-700",
  };

  return (
    <div className={`border rounded-xl p-3 ${colorMap[color] || "border-gray-200 bg-gray-50"}`}>
      <p className={`text-xs font-bold uppercase tracking-wide mb-1 ${textColor[color] || "text-gray-600"}`}>
        {label}
      </p>
      <p className="font-semibold text-gray-800 text-sm">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{reason}</p>
    </div>
  );
}
