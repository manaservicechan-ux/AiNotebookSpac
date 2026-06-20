"use client";

import { useState } from "react";

const USAGE_OPTIONS = [
  { value: "gaming", label: "เล่นเกม", icon: "🎮" },
  { value: "work", label: "ทำงาน Office / Business", icon: "💼" },
  { value: "study", label: "เรียนหนังสือ", icon: "📚" },
  { value: "video_editing", label: "ตัดต่อวิดีโอ / ตัดต่อภาพ", icon: "🎬" },
  { value: "general", label: "ใช้งานทั่วไป / เล่นเน็ต", icon: "🌐" },
];

interface NotebookFormProps {
  onSubmit: (budget: number, usage: string) => void;
  isLoading: boolean;
}

export default function NotebookForm({ onSubmit, isLoading }: NotebookFormProps) {
  const [budget, setBudget] = useState<string>("");
  const [usage, setUsage] = useState<string>("");
  const [budgetError, setBudgetError] = useState<string>("");
  const [usageError, setUsageError] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;

    if (!budget || Number(budget) < 10000) {
      setBudgetError("งบประมาณขั้นต่ำ 10,000 บาท");
      hasError = true;
    } else {
      setBudgetError("");
    }

    if (!usage) {
      setUsageError("กรุณาเลือกประเภทการใช้งาน");
      hasError = true;
    } else {
      setUsageError("");
    }

    if (!hasError) {
      onSubmit(Number(budget), usage);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Budget Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          งบประมาณ (บาท)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
            ฿
          </span>
          <input
            type="number"
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
              setBudgetError("");
            }}
            placeholder="例: 25,000"
            min={10000}
            step={1000}
            className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl text-lg font-medium
                       focus:border-blue-500 focus:ring-0 focus:outline-none transition-colors
                       placeholder:text-gray-400"
          />
        </div>
        {budgetError && (
          <p className="mt-1 text-sm text-red-500">{budgetError}</p>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          {[15000, 20000, 25000, 30000, 40000, 50000].map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => setBudget(String(amount))}
              className={`px-3 py-1 text-sm rounded-lg border transition-colors ${
                Number(budget) === amount
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {amount.toLocaleString()} ฿
            </button>
          ))}
        </div>
      </div>

      {/* Usage Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          ใช้งานอะไร
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {USAGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setUsage(option.value);
                setUsageError("");
              }}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                usage === option.value
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
              }`}
            >
              <span className="text-2xl">{option.icon}</span>
              <span
                className={`font-medium ${
                  usage === option.value ? "text-blue-700" : "text-gray-700"
                }`}
              >
                {option.label}
              </span>
            </button>
          ))}
        </div>
        {usageError && (
          <p className="mt-1 text-sm text-red-500">{usageError}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold
                   rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all
                   disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl
                   active:scale-[0.98]"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            กำลังวิเคราะห์...
          </span>
        ) : (
          "🔍 ให้ AI แนะนำโน้ตบุ๊ก"
        )}
      </button>
    </form>
  );
}
