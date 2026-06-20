"use client";

import { useState } from "react";
import NotebookForm from "@/components/NotebookForm";
import RecommendationResult from "@/components/RecommendationResult";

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

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [meta, setMeta] = useState<{
    budget: number;
    usage: string;
  } | null>(null);

  const handleSubmit = async (budget: number, usage: string) => {
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ budget, usage }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "เกิดข้อผิดพลาด");
        return;
      }

      setResult(data);
      setMeta({ budget, usage });
    } catch {
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white text-xl">
              💻
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AI Notebook Finder</h1>
              <p className="text-sm text-gray-500">ผู้ช่วยเลือกโน้ตบุ๊กด้วย AI</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 mb-1">บอกความต้องการ</h2>
              <p className="text-sm text-gray-500 mb-6">
                กรอกงบประมาณและเลือกประเภทการใช้งาน
              </p>
              <NotebookForm onSubmit={handleSubmit} isLoading={isLoading} />
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-3">
            {isLoading && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="animate-pulse flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-800">กำลังวิเคราะห์...</p>
                    <p className="text-sm text-gray-500 mt-1">กำลังค้นหาโน้ตบุ๊กที่เหมาะสมกับคุณ</p>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                <div className="text-red-500 text-4xl mb-2">⚠️</div>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {result && meta && (
              <RecommendationResult
                result={result}
                budget={meta.budget}
                usage={meta.usage}
              />
            )}

            {!result && !isLoading && !error && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-6xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  พร้อมช่วยเลือกโน้ตบุ๊กให้คุณ
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  กรอกงบประมาณและเลือกประเภทการใช้งานทางซ้าย
                  แล้วกดวิเคราะห์เพื่อค้นหาโน้ตบุ๊กที่เหมาะสมที่สุดสำหรับคุณ
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-gray-400">
                  <span className="px-3 py-1 bg-gray-100 rounded-full">20+ รุ่น</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">6 แบรนด์</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">ทุกงบ</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          AI Notebook Finder — ข้อมูลราคาอาจมีการเปลี่ยนแปลง กรุณาตรวจสอบราคาล่าสุดกับร้านค้าอีกครั้ง
        </div>
      </footer>
    </div>
  );
}
