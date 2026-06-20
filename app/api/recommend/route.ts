import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/analyze";

export async function POST(request: NextRequest) {
  try {
    const { budget, usage } = await request.json();

    if (!budget || !usage) {
      return NextResponse.json(
        { error: "กรุณากรอกงบประมาณและเลือกประเภทการใช้งาน" },
        { status: 400 }
      );
    }

    const result = analyze(budget, usage);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในการวิเคราะห์ กรุณาลองใหม่อีกครั้ง" },
      { status: 500 }
    );
  }
}
