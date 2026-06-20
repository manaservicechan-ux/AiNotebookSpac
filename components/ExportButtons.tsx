"use client";

import { useState } from "react";
import { toPng, toJpeg } from "html-to-image";
import jsPDF from "jspdf";

interface ExportButtonsProps {
  targetId: string;
  filename: string;
}

export default function ExportButtons({ targetId, filename }: ExportButtonsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const getTarget = () => document.getElementById(targetId);

  const download = (dataUrl: string, ext: string) => {
    const link = document.createElement("a");
    link.download = `${filename}.${ext}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportPNG = async () => {
    const el = getTarget();
    if (!el) return;
    setLoading("png");
    try {
      const dataUrl = await toPng(el, { cacheBust: true, pixelRatio: 2 });
      download(dataUrl, "png");
    } catch (e) {
      console.error("Export PNG error:", e);
      alert("ไม่สามารถ export PNG ได้");
    } finally {
      setLoading(null);
    }
  };

  const exportJPG = async () => {
    const el = getTarget();
    if (!el) return;
    setLoading("jpg");
    try {
      const dataUrl = await toJpeg(el, { cacheBust: true, pixelRatio: 2, quality: 0.95 });
      download(dataUrl, "jpg");
    } catch (e) {
      console.error("Export JPG error:", e);
      alert("ไม่สามารถ export JPG ได้");
    } finally {
      setLoading(null);
    }
  };

  const exportPDF = async () => {
    const el = getTarget();
    if (!el) return;
    setLoading("pdf");
    try {
      const dataUrl = await toPng(el, { cacheBust: true, pixelRatio: 2 });
      const img = new Image();
      img.src = dataUrl;
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
      });
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (img.height * pdfWidth) / img.width;
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${filename}.pdf`);
    } catch (e) {
      console.error("Export PDF error:", e);
      alert("ไม่สามารถ export PDF ได้");
    } finally {
      setLoading(null);
    }
  };

  const Spinner = () => (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );

  const DownloadIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={exportPNG}
        disabled={loading !== null}
        className="flex items-center gap-1.5 px-4 py-2 bg-green-500 text-white text-sm font-medium
                   rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
      >
        {loading === "png" ? <Spinner /> : <DownloadIcon />}
        PNG
      </button>
      <button
        onClick={exportJPG}
        disabled={loading !== null}
        className="flex items-center gap-1.5 px-4 py-2 bg-blue-500 text-white text-sm font-medium
                   rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
      >
        {loading === "jpg" ? <Spinner /> : <DownloadIcon />}
        JPG
      </button>
      <button
        onClick={exportPDF}
        disabled={loading !== null}
        className="flex items-center gap-1.5 px-4 py-2 bg-red-500 text-white text-sm font-medium
                   rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
      >
        {loading === "pdf" ? <Spinner /> : <DownloadIcon />}
        PDF
      </button>
    </div>
  );
}
