import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/lib/search";
import { EvidenceLevel } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");
  const type = searchParams.get("type") as
    | "compound"
    | "mechanism"
    | "cancer"
    | null;
  const evidence = searchParams.get("evidence") as EvidenceLevel | null;
  const limit = parseInt(searchParams.get("limit") || "20", 10);

  if (!query || query.trim().length === 0) {
    return NextResponse.json(
      { query: "", results: [], total: 0 },
      { status: 400 }
    );
  }

  const results = searchAll(query, {
    type: type || undefined,
    minEvidence: evidence || undefined,
    limit,
  });

  return NextResponse.json({
    query,
    results,
    total: results.length,
  });
}
