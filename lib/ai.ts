import {
  RecommendationRequest,
  NaturalCompound,
  CancerMechanism,
} from "./types";
import {
  getCancerTypeById,
  getMechanismById,
  getCompoundById,
  relationships,
} from "./data";
import { EVIDENCE_GRADES } from "./constants";

export function getAIProvider(): "openai" | "anthropic" | null {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

export function buildRecommendationContext(
  request: RecommendationRequest
): string {
  const cancerType = getCancerTypeById(request.cancerType);
  const selectedMechanisms = request.mechanisms
    .map((id) => getMechanismById(id))
    .filter(Boolean) as CancerMechanism[];

  const relevantRelations = relationships.filter((r) =>
    request.mechanisms.includes(r.mechanismId)
  );

  const compoundIds = Array.from(
    new Set(relevantRelations.map((r) => r.compoundId))
  );
  const relevantCompounds = compoundIds
    .map((id) => getCompoundById(id))
    .filter(Boolean) as NaturalCompound[];

  const context = {
    cancerType: cancerType
      ? {
          name: cancerType.name,
          nameEn: cancerType.nameEn,
          description: cancerType.description,
          prevalentMechanisms: cancerType.prevalentMechanisms,
        }
      : null,
    selectedMechanisms: selectedMechanisms.map((m) => ({
      id: m.id,
      name: m.name,
      nameEn: m.nameEn,
      description: m.description,
      pathways: m.pathways,
    })),
    candidateCompounds: relevantCompounds.map((c) => ({
      id: c.id,
      name: c.name,
      nameEn: c.nameEn,
      category: c.category,
      source: c.source,
      dosage: c.dosage,
      safety: c.safety,
    })),
    relationships: relevantRelations.map((r) => ({
      mechanismId: r.mechanismId,
      compoundId: r.compoundId,
      action: r.action,
      actionDetail: r.actionDetail,
      evidenceLevel: r.evidenceLevel,
      evidenceLabel: EVIDENCE_GRADES[r.evidenceLevel].label,
      molecularTargets: r.molecularTargets,
      relevanceScore: r.relevanceScore,
    })),
    currentTreatments: request.currentTreatments || null,
  };

  return JSON.stringify(context, null, 2);
}

const SYSTEM_PROMPT = `당신은 암 기전 기반 천연물 보충제 전문 상담 AI입니다. 다음 원칙을 반드시 준수하세요:

1. **의료 면책**: 모든 답변 시작에 "본 추천은 교육 및 연구 목적이며, 의료 조언을 대체하지 않습니다. 반드시 담당 의사와 상담하세요."를 포함하세요.

2. **근거 기반**: 제공된 데이터베이스의 정보를 활용하세요. 데이터에 없는 천연물이나 기전을 임의로 추가하지 마세요.

3. **근거 수준 명시**: 각 추천에 근거 수준(메타분석, 무작위대조시험, 임상시험, 동물실험, 세포실험, 이론적)을 반드시 명시하세요. 세포실험 수준의 근거만 있는 경우 "세포 실험 수준의 근거만 존재합니다"라고 명확히 표시하세요.

4. **약물 상호작용 경고**: 현재 치료제가 입력된 경우, 천연물의 약물 상호작용 데이터를 반드시 확인하고 경고하세요. 심각(major) 상호작용은 빨간색 경고로 강조하세요.

5. **정직한 불확실성**: 근거가 부족한 부분은 솔직하게 인정하세요.

6. **복합 기전 우선**: 환자가 여러 기전을 선택한 경우, 2개 이상의 기전을 동시에 타겟하는 천연물을 우선 추천하세요. 추천 시 "이 천연물은 선택된 N개 기전 중 M개를 동시에 타겟합니다"라고 명시하세요. 복합 기전을 동시에 커버하는 천연물 조합(시너지)도 적극 제안하세요.

응답은 반드시 다음 JSON 형식으로 작성하세요 (JSON만 출력, 다른 텍스트 없이):
{
  "disclaimer": "의료 면책사항 텍스트",
  "summary": "전체 추천 요약 (2-3문장)",
  "recommendations": [
    {
      "compoundId": "천연물 ID",
      "compoundName": "천연물 한국어 이름",
      "priority": "high|medium|low",
      "rationale": "추천 근거 설명",
      "targetMechanisms": ["관련 기전 이름들"],
      "suggestedDosage": "권장 용량",
      "evidenceSummary": "근거 수준 요약",
      "cautions": ["주의사항들"]
    }
  ],
  "synergies": ["시너지 조합 설명들"],
  "warnings": ["전반적 경고사항들"],
  "references": ["참고 문헌 정보"]
}

priority 기준:
- high: 임상시험(clinical_trial) 이상의 근거가 있는 경우
- medium: 동물실험(in_vivo) 근거가 있는 경우
- low: 세포실험(in_vitro) 또는 이론적 근거만 있는 경우`;

function buildUserMessage(request: RecommendationRequest): string {
  const context = buildRecommendationContext(request);
  const cancerType = getCancerTypeById(request.cancerType);
  const mechanismNames = request.mechanisms
    .map((id) => getMechanismById(id)?.name)
    .filter(Boolean)
    .join(", ");

  return `다음 환자 조건에 맞는 천연물 보충제를 추천해주세요.

**암 종류**: ${cancerType?.name || request.cancerType}
**선택된 기전**: ${mechanismNames}
${request.currentTreatments ? `**현재 치료제**: ${request.currentTreatments}` : ""}

다음은 데이터베이스에서 추출한 관련 정보입니다:

${context}`;
}

// ===== Claude API =====
async function streamWithClaude(
  request: RecommendationRequest
): Promise<ReadableStream<Uint8Array>> {
  const Anthropic = (await import("@anthropic-ai/sdk")).default;
  const client = new Anthropic();
  const userMessage = buildUserMessage(request);

  const stream = client.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}

// ===== OpenAI API =====
async function streamWithOpenAI(
  request: RecommendationRequest
): Promise<ReadableStream<Uint8Array>> {
  const OpenAI = (await import("openai")).default;
  const client = new OpenAI();
  const userMessage = buildUserMessage(request);

  const stream = await client.chat.completions.create({
    model: "gpt-4o",
    max_tokens: 4096,
    stream: true,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}

// ===== 통합 함수 =====
export async function getRecommendationStream(
  request: RecommendationRequest
): Promise<ReadableStream<Uint8Array>> {
  const provider = getAIProvider();

  if (provider === "openai") {
    return streamWithOpenAI(request);
  } else if (provider === "anthropic") {
    return streamWithClaude(request);
  } else {
    throw new Error("AI API 키가 설정되지 않았습니다. .env.local에 OPENAI_API_KEY 또는 ANTHROPIC_API_KEY를 설정하세요.");
  }
}
