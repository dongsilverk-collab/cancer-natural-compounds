import { NextRequest, NextResponse } from "next/server";
import { searchPubMed } from "@/lib/pubmed";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");
  const maxResults = parseInt(searchParams.get("maxResults") || "10", 10);

  if (!query) {
    return NextResponse.json(
      { error: "query parameter is required" },
      { status: 400 }
    );
  }

  const result = await searchPubMed(query, maxResults);
  return NextResponse.json(result);
}
