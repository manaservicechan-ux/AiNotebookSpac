import laptops from "@/data/laptops.json";

type Laptop = (typeof laptops)[number];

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

const USAGE_LABELS: Record<string, string> = {
  gaming: "เล่นเกม",
  work: "ทำงาน Office / Business",
  study: "เรียนหนังสือ",
  video_editing: "ตัดต่อวิดีโอ / ตัดต่อภาพ",
  general: "ใช้งานทั่วไป / เล่นเน็ต",
};

const USAGE_PATTERNS: Record<string, string[]> = {
  gaming: ["gaming"],
  work: ["work"],
  study: ["study"],
  video_editing: ["video_editing"],
  general: ["general", "study", "work"],
};

function matchUsage(laptop: Laptop, usage: string): number {
  const patterns = USAGE_PATTERNS[usage] || [usage];
  if (laptop.usage.includes(usage)) return 2;
  if (patterns.some((p) => laptop.usage.includes(p))) return 1;
  return 0;
}

function scoreLaptop(l: Laptop, budget: number, usage: string): number {
  let score = 0;

  // Usage match (0-6)
  score += matchUsage(l, usage) * 3;

  // Budget efficiency — spend closer to budget = better value
  const budgetRatio = l.price / budget;
  if (budgetRatio > 0.7 && budgetRatio <= 1.0) score += 4;
  else if (budgetRatio > 0.5 && budgetRatio <= 0.7) score += 2;
  else if (budgetRatio <= 0.5) score += 1;

  // Rating (0-5)
  score += l.rating;

  // RAM bonus
  if (usage === "gaming" || usage === "video_editing") {
    if (l.ram >= 16) score += 3;
    else if (l.ram >= 8) score += 1;
  } else {
    if (l.ram >= 16) score += 2;
    else if (l.ram >= 8) score += 1;
  }

  // GPU bonus for heavy tasks
  if (usage === "gaming" || usage === "video_editing") {
    if (l.gpu.includes("RTX 40")) score += 4;
    else if (l.gpu.includes("RTX 30")) score += 2;
    else if (l.gpu.includes("RTX")) score += 1;
  }

  // CPU bonus for heavy tasks
  if (usage === "gaming" || usage === "video_editing") {
    if (l.cpu.includes("i7") || l.cpu.includes("i9") || l.cpu.includes("Ryzen 7") || l.cpu.includes("Ryzen 9") || l.cpu.includes("M3")) score += 3;
    else if (l.cpu.includes("i5") || l.cpu.includes("Ryzen 5")) score += 1;
  }

  return score;
}

function getCPURecommendation(usage: string): { cpu: string; reason: string } {
  switch (usage) {
    case "gaming":
      return {
        cpu: "Intel Core i5-12500H ขึ้นไป หรือ AMD Ryzen 5 7535HS ขึ้นไป",
        reason:
          "CPU ตระกูล H-series มี Performance Core มากพอสำหรับเกมสมัยใหม่ ไม่จำเป็นต้องถึง i7 ถ้าbudget จำกัด",
      };
    case "video_editing":
      return {
        cpu: "Intel Core i7-12700H ขึ้นไป หรือ AMD Ryzen 7 7840HS ขึ้นไป",
        reason:
          "งานตัดต่อต้องการหลาย cores สำหรับ render และ export แนะนำ i7/Ryzen 7 ขึ้นไป",
      };
    case "work":
      return {
        cpu: "Intel Core i5 รุ่น U/P-series หรือ Apple M3",
        reason:
          "งาน Office ไม่ต้องการ CPU แรงมาก เน้นประสิทธิภาพต่อวัตต์และอายุแบต",
      };
    case "study":
      return {
        cpu: "Intel Core i5 รุ่นใดก็ได้ หรือ AMD Ryzen 5",
        reason:
          "เรียนหนังสือ i5 ก็เพียงพอแล้ว เน้นความคุ้มค่า",
      };
    default:
      return {
        cpu: "Intel Core i5 รุ่นใดก็ได้",
        reason: "ใช้งานทั่วไป i5 ก็เหลือเฟือ",
      };
  }
}

function getRAMRecommendation(usage: string): { ram: string; reason: string } {
  switch (usage) {
    case "gaming":
      return {
        ram: "16 GB",
        reason: "เกมสมัยใหม่กิน RAM 8-12 GB ควรมี 16 GB เผื่อเหลือ",
      };
    case "video_editing":
      return {
        ram: "16-32 GB",
        reason: "ตัดต่อวิดีโอต้องการ RAM เยอะ 尤其是 ตัดต่อ 4K หรือใช้หลาย timeline",
      };
    case "work":
      return {
        ram: "8-16 GB",
        reason: "Office / Browser หลาย tabs 8GB ก็พอ แต่ 16GB จะลื่นกว่า",
      };
    case "study":
      return {
        ram: "8 GB",
        reason: "เรียนหนังสือเปิด Word / PDF / Browser 8GB เพียงพอ",
      };
    default:
      return {
        ram: "8 GB",
        reason: "ใช้งานทั่วไป 8GB กำลังดี",
      };
  }
}

function getGPURecommendation(usage: string): { gpu: string; reason: string } {
  switch (usage) {
    case "gaming":
      return {
        gpu: "NVIDIA RTX 3050 ขึ้นไป (แนะนำ RTX 4050)",
        reason:
          "GPU แยกจำเป็นสำหรับเล่นเกม _RTX 4050 คุ้มค่าที่สุดในขณะนี้ รองรับ DLSS 3",
      };
    case "video_editing":
      return {
        gpu: "NVIDIA RTX 3050 ขึ้นไป หรือ Apple M3 GPU",
        reason:
          "GPU ช่วยเร่ง render ใน Premiere / DaVinci ถ้าใช้ Mac ชิป M3 ก็เพียงพอ",
      };
    case "work":
      return {
        gpu: "Intel Iris Xe / AMD Radeon iGPU",
        reason: "งาน Office ไม่ต้องการ GPU แยก iGPU ก็เพียงพอ ช่วยประหยัดไฟ",
      };
    case "study":
      return {
        gpu: "Intel Iris Xe / AMD Radeon iGPU",
        reason: "เรียนหนังสือไม่ต้องการ GPU แรง",
      };
    default:
      return {
        gpu: "Intel Iris Xe / AMD Radeon iGPU",
        reason: "ใช้งานทั่วไป iGPU ก็เพียงพอ",
      };
  }
}

function getStorageRecommendation(usage: string): { storage: string; reason: string } {
  switch (usage) {
    case "gaming":
      return {
        storage: "512 GB SSD ขึ้นไป",
        reason: "เกมเดี๋ยวนี้ 50-100 GB ต่อเกม 512GB เป็นขั้นต่ำ ถ้ามีงบเพิ่ม 1TB ยิ่งดี",
      };
    case "video_editing":
      return {
        storage: "512 GB SSD ขึ้นไป (แนะนำ 1TB)",
        reason: "ไฟล์วิดีโอกินพื้นที่มาก 512GB เป็นขั้นต่ำ ควรเพิ่ม external SSD ด้วย",
      };
    default:
      return {
        storage: "512 GB SSD",
        reason: "512GB กำลังดีสำหรับทุกการใช้งาน",
      };
  }
}

export function analyze(
  budget: number,
  usage: string
): AnalysisResult {
  const filtered = laptops
    .filter((l) => l.price <= budget)
    .sort((a, b) => scoreLaptop(b, budget, usage) - scoreLaptop(a, budget, usage));

  const topPicks = filtered.slice(0, 3).map((l, i) => {
    const highlights: string[] = [];
    if (l.ram >= 16) highlights.push(`${l.ram}GB RAM`);
    else highlights.push(`${l.ram}GB RAM`);
    highlights.push(l.cpu);
    highlights.push(l.gpu);
    highlights.push(l.storage);
    highlights.push(`${l.display}`);

    const reasons: string[] = [];
    if (matchUsage(l, usage) >= 2) reasons.push("ตรงกับการใช้งานมากที่สุด");
    if (l.rating >= 4.5) reasons.push("คะแนนรีวิวสูง");
    if (l.price / budget > 0.7) reasons.push("ใช้งบประมาณได้คุ้มค่า");
    if (l.ram >= 16) reasons.push("RAM 16GB+");
    if (l.gpu.includes("RTX 40")) reasons.push("GPU รุ่นใหม่ล่าสุด");
    if (l.weight <= 1.5) highlights.push("น้ำหนักเบา");
    if (reasons.length === 0) reasons.push("สเปคสมดุลดี");

    return {
      rank: i + 1,
      brand: l.brand,
      model: l.model,
      price: l.price,
      highlights,
      reason: reasons.join(", "),
    };
  });

  const cpu = getCPURecommendation(usage);
  const ram = getRAMRecommendation(usage);
  const gpu = getGPURecommendation(usage);
  const storage = getStorageRecommendation(usage);

  const usageLabel = USAGE_LABELS[usage] || usage;

  const requirement = `ผู้ใช้ต้องการโน้ตบุ๊กสำหรับ${usageLabel} งบประมาณ ${budget.toLocaleString()} บาท (พบ ${filtered.length} รุ่นที่ตรงงบ)`;

  const summary =
    filtered.length === 0
      ? `ไม่พบโน้ตบุ๊กสำหรับ${usageLabel}ในงบ ${budget.toLocaleString()} บาท กรุณาเพิ่มงบประมาณ`
      : `ในงบ ${budget.toLocaleString()} บาท มีโน้ตบุ๊ก${filtered.length} รุ่นที่เหมาะสม แนะนำให้เลือกรุ่นที่มีสเปคตรงตามที่แนะนำด้านบน โดยเน้น CPU ตระกูล H สำหรับงานหนัก หรือ U/P สำหรับงานเบา เพื่อความคุ้มค่าสูงสุด`;

  return {
    requirement,
    recommendedSpec: {
      cpu: cpu.cpu,
      cpuReason: cpu.reason,
      ram: ram.ram,
      ramReason: ram.reason,
      gpu: gpu.gpu,
      gpuReason: gpu.reason,
      storage: storage.storage,
      storageReason: storage.reason,
    },
    topPicks,
    summary,
  };
}
