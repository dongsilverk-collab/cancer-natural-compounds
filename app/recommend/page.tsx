"use client";

import { useState } from "react";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { cancerTypes, mechanisms } from "@/lib/data";
import { getCancerTypeById } from "@/lib/data";
import { RecommendationResponse } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["암 종류 선택", "기전 선택", "현재 치료", "추천 결과"];

const priorityConfig = {
  high: {
    label: "높음",
    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
  },
  medium: {
    label: "중간",
    color: "bg-blue-100 text-blue-800 border-blue-300",
  },
  low: { label: "낮음", color: "bg-gray-100 text-gray-800 border-gray-300" },
};

export default function RecommendPage() {
  const [step, setStep] = useState(0);
  const [cancerType, setCancerType] = useState("");
  const [selectedMechanisms, setSelectedMechanisms] = useState<string[]>([]);
  const [currentTreatments, setCurrentTreatments] = useState("");
  const [streamText, setStreamText] = useState("");
  const [recommendation, setRecommendation] =
    useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCancerTypeChange = (value: string) => {
    setCancerType(value);
    const ct = getCancerTypeById(value);
    if (ct) {
      setSelectedMechanisms(ct.prevalentMechanisms.slice(0, 4));
    }
  };

  const toggleMechanism = (id: string) => {
    setSelectedMechanisms((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    setStep(3);
    setLoading(true);
    setError(null);
    setStreamText("");
    setRecommendation(null);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cancerType,
          mechanisms: selectedMechanisms,
          currentTreatments: currentTreatments || undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "추천 생성에 실패했습니다.");
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("스트림을 읽을 수 없습니다.");

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setStreamText(fullText);
      }

      try {
        const jsonMatch = fullText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]) as RecommendationResponse;
          setRecommendation(parsed);
        }
      } catch {
        // show raw text
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-2">AI 맞춤 천연물 추천</h1>
      <p className="text-muted-foreground mb-6">
        암 종류와 관련 기전을 선택하면 AI가 맞춤형 천연물 보충제를 추천합니다.
      </p>

      <MedicalDisclaimer variant="prominent" />

      {/* Progress Steps */}
      <div className="flex items-center gap-2 my-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0",
                i <= step
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-200 text-gray-500"
              )}
            >
              {i + 1}
            </div>
            <span
              className={cn(
                "text-xs hidden md:block",
                i <= step ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "h-0.5 flex-1",
                  i < step ? "bg-emerald-600" : "bg-gray-200"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Cancer Type */}
      {step === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>1. 암 종류를 선택하세요</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              value={cancerType}
              onValueChange={(v: string | null) =>
                v && handleCancerTypeChange(v)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="암 종류 선택..." />
              </SelectTrigger>
              <SelectContent>
                {cancerTypes.map((ct) => (
                  <SelectItem key={ct.id} value={ct.id}>
                    {ct.name} ({ct.nameEn})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {cancerType && (
              <p className="text-sm text-muted-foreground">
                {getCancerTypeById(cancerType)?.description}
              </p>
            )}
            <div className="flex justify-end">
              <Button
                onClick={() => setStep(1)}
                disabled={!cancerType}
                className="gap-1"
              >
                다음
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Mechanisms */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>2. 관련 기전/변이를 선택하세요 (복수 선택)</CardTitle>
            <p className="text-sm text-muted-foreground">
              암은 보통 3~4개 이상의 기전이 복합적으로 작용합니다. 여러 기전을
              선택하면 복합 기전을 동시에 타겟하는 천연물이 우선 추천됩니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {mechanisms.map((m) => (
                <button
                  key={m.id}
                  onClick={() => toggleMechanism(m.id)}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all text-sm",
                    selectedMechanisms.includes(m.id)
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-4 h-4 rounded border flex items-center justify-center flex-shrink-0",
                        selectedMechanisms.includes(m.id)
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "border-gray-300"
                      )}
                    >
                      {selectedMechanisms.includes(m.id) && (
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{m.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {m.nameEn}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">
                <span className="font-semibold text-emerald-600">
                  {selectedMechanisms.length}개
                </span>{" "}
                기전 선택됨
                {selectedMechanisms.length >= 3 && (
                  <span className="text-xs text-emerald-600 ml-2">
                    — 복합 기전 분석이 가능합니다
                  </span>
                )}
              </p>
              <button
                onClick={() => setSelectedMechanisms([])}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                선택 초기화
              </button>
            </div>
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(0)}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                이전
              </Button>
              <Button
                onClick={() => setStep(2)}
                disabled={selectedMechanisms.length === 0}
                className="gap-1"
              >
                다음
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Current Treatments */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>3. 현재 치료제 (선택사항)</CardTitle>
            <p className="text-sm text-muted-foreground">
              현재 복용 중인 약물이 있으면 입력해주세요. 약물 상호작용을
              확인합니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              value={currentTreatments}
              onChange={(e) => setCurrentTreatments(e.target.value)}
              placeholder="예: 타목시펜, 도세탁셀, 메트포르민..."
            />
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                이전
              </Button>
              <Button onClick={handleSubmit} className="gap-1">
                <Sparkles className="h-4 w-4" />
                AI 추천 받기
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Results */}
      {step === 3 && (
        <div className="space-y-4">
          {loading && (
            <Card>
              <CardContent className="p-6 flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
                <span>AI가 맞춤 추천을 생성하고 있습니다...</span>
              </CardContent>
            </Card>
          )}

          {error && (
            <Card className="border-red-300">
              <CardContent className="p-6 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-700">오류 발생</p>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Structured Results */}
          {recommendation && (
            <>
              {recommendation.disclaimer && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
                  {recommendation.disclaimer}
                </div>
              )}

              {recommendation.summary && (
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-2">추천 요약</h3>
                    <p className="text-sm">{recommendation.summary}</p>
                  </CardContent>
                </Card>
              )}

              {recommendation.recommendations?.map((rec, i) => (
                <Card
                  key={i}
                  className={cn(
                    "border-l-4",
                    rec.priority === "high"
                      ? "border-l-emerald-500"
                      : rec.priority === "medium"
                        ? "border-l-blue-500"
                        : "border-l-gray-400"
                  )}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">
                        {rec.compoundName}
                      </h3>
                      <Badge
                        className={priorityConfig[rec.priority]?.color || ""}
                      >
                        우선순위: {priorityConfig[rec.priority]?.label}
                      </Badge>
                    </div>
                    <p className="text-sm mb-3">{rec.rationale}</p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="font-medium">권장 용량:</span>{" "}
                        {rec.suggestedDosage}
                      </div>
                      <div>
                        <span className="font-medium">근거 수준:</span>{" "}
                        {rec.evidenceSummary}
                      </div>
                    </div>
                    {rec.targetMechanisms &&
                      rec.targetMechanisms.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {rec.targetMechanisms.map((tm) => (
                            <Badge
                              key={tm}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tm}
                            </Badge>
                          ))}
                        </div>
                      )}
                    {rec.cautions && rec.cautions.length > 0 && (
                      <div className="mt-3 p-2 bg-amber-50 rounded text-xs text-amber-800">
                        <strong>주의:</strong> {rec.cautions.join("; ")}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

              {recommendation.synergies &&
                recommendation.synergies.length > 0 && (
                  <Card>
                    <CardContent className="p-5">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        시너지 조합
                      </h3>
                      <ul className="space-y-1 text-sm">
                        {recommendation.synergies.map((s, i) => (
                          <li key={i}>&#8226; {s}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

              {recommendation.warnings &&
                recommendation.warnings.length > 0 && (
                  <Card className="border-red-200">
                    <CardContent className="p-5">
                      <h3 className="font-semibold mb-2 flex items-center gap-2 text-red-700">
                        <AlertTriangle className="h-4 w-4" />
                        경고사항
                      </h3>
                      <ul className="space-y-1 text-sm text-red-700">
                        {recommendation.warnings.map((w, i) => (
                          <li key={i}>&#8226; {w}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
            </>
          )}

          {/* Raw streaming text fallback */}
          {!recommendation && streamText && !loading && (
            <Card>
              <CardContent className="p-5">
                <pre className="text-sm whitespace-pre-wrap">{streamText}</pre>
              </CardContent>
            </Card>
          )}

          {/* Streaming text while loading */}
          {loading && streamText && (
            <Card>
              <CardContent className="p-5">
                <pre className="text-sm whitespace-pre-wrap">{streamText}</pre>
              </CardContent>
            </Card>
          )}

          {!loading && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setStep(0);
                  setStreamText("");
                  setRecommendation(null);
                  setError(null);
                }}
              >
                새로운 추천 받기
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
