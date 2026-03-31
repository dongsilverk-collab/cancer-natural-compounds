import { NextRequest } from "next/server";
import { getRecommendationStream, getAIProvider } from "@/lib/ai";
import { RecommendationRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: RecommendationRequest = await request.json();

    if (!body.cancerType || !body.mechanisms || body.mechanisms.length === 0) {
      return new Response(
        JSON.stringify({ error: "cancerType and mechanisms are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const provider = getAIProvider();
    if (!provider) {
      return new Response(
        JSON.stringify({
          error:
            "AI API 키가 설정되지 않았습니다. .env.local에 OPENAI_API_KEY 또는 ANTHROPIC_API_KEY를 설정하세요.",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const stream = await getRecommendationStream(body);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("Recommendation error:", error);
    return new Response(
      JSON.stringify({ error: "추천 생성에 실패했습니다" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
