import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "파일이 필요합니다" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "PDF 파일만 지원합니다" },
        { status: 400 }
      );
    }

    // 20MB limit
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { error: "파일 크기는 20MB 이하여야 합니다" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PDFParse } = require("pdf-parse");
    const parser = new PDFParse({ data: buffer });
    await parser.load();

    let fullText = "";
    const pageCount = parser.doc.numPages || 0;

    for (let i = 1; i <= pageCount; i++) {
      try {
        const pageText = await parser.getText(i);
        fullText += pageText + "\n\n";
      } catch {
        // skip pages that fail
      }
    }

    // Truncate to ~30000 chars to fit in Claude context
    const text = fullText.slice(0, 30000);

    return NextResponse.json({
      filename: file.name,
      pages: pageCount,
      textLength: fullText.length,
      text,
    });
  } catch (error) {
    console.error("PDF parse error:", error);
    return NextResponse.json(
      { error: "PDF 파일을 읽는 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
