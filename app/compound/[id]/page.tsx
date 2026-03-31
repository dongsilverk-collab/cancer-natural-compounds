import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  getCompoundById,
  getMechanismsForCompound,
  compounds,
} from "@/lib/data";
import { COMPOUND_CATEGORY_LABELS } from "@/lib/constants";
import { EvidenceBadge } from "@/components/shared/evidence-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  ArrowLeft,
  Brain,
  Pill,
  ShieldAlert,
  BookOpen,
  AlertTriangle,
  Ban,
  Clock,
  Baby,
} from "lucide-react";
import { PubMedPapers } from "@/components/compound/pubmed-papers";

export async function generateStaticParams() {
  return compounds.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const compound = getCompoundById(id);
  if (!compound) return { title: "천연물을 찾을 수 없습니다" };
  return {
    title: `${compound.name} (${compound.nameEn}) - NatureCure`,
    description: compound.description,
  };
}

const severityColors = {
  minor: "bg-yellow-100 text-yellow-800",
  moderate: "bg-orange-100 text-orange-800",
  major: "bg-red-100 text-red-800",
};

const severityLabels = {
  minor: "경미",
  moderate: "중등도",
  major: "심각",
};

const safetyColors = {
  safe: "text-emerald-600",
  caution: "text-amber-600",
  warning: "text-red-600",
};

const safetyLabels = {
  safe: "일반적으로 안전",
  caution: "주의 필요",
  warning: "경고",
};

export default async function CompoundDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const compound = getCompoundById(id);
  if (!compound) notFound();

  const mechanismRelations = getMechanismsForCompound(id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        돌아가기
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold">{compound.name}</h1>
          <Badge variant="outline">
            {COMPOUND_CATEGORY_LABELS[compound.category]}
          </Badge>
        </div>
        <p className="text-lg text-muted-foreground mb-1">
          {compound.nameEn}
          {compound.aliases.length > 0 && (
            <span className="text-sm ml-2">
              ({compound.aliases.join(", ")})
            </span>
          )}
        </p>
        <p className="text-sm text-muted-foreground mb-4">{compound.source}</p>
        <p className="text-base">{compound.description}</p>
      </div>

      <Tabs defaultValue="mechanisms" className="space-y-6">
        <TabsList>
          <TabsTrigger value="mechanisms" className="gap-1">
            <Brain className="h-4 w-4" />
            작용기전
          </TabsTrigger>
          <TabsTrigger value="dosage" className="gap-1">
            <Pill className="h-4 w-4" />
            용량정보
          </TabsTrigger>
          <TabsTrigger value="safety" className="gap-1">
            <ShieldAlert className="h-4 w-4" />
            안전성
          </TabsTrigger>
          <TabsTrigger value="papers" className="gap-1">
            <BookOpen className="h-4 w-4" />
            연구논문
          </TabsTrigger>
        </TabsList>

        {/* 작용기전 탭 */}
        <TabsContent value="mechanisms">
          <div className="space-y-4">
            {mechanismRelations.length === 0 && (
              <p className="text-muted-foreground py-8 text-center">
                등록된 기전 정보가 없습니다.
              </p>
            )}
            {mechanismRelations.map(({ mechanism, relation }) => (
              <Card key={mechanism.id}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Link
                        href={`/mechanism/${mechanism.id}`}
                        className="font-semibold text-lg hover:text-emerald-600 transition-colors"
                      >
                        {mechanism.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {mechanism.nameEn}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={
                          relation.action === "inhibit"
                            ? "border-red-300 text-red-700"
                            : relation.action === "promote"
                              ? "border-green-300 text-green-700"
                              : "border-blue-300 text-blue-700"
                        }
                      >
                        {relation.action === "inhibit"
                          ? "억제"
                          : relation.action === "promote"
                            ? "촉진"
                            : "조절"}
                      </Badge>
                      <EvidenceBadge level={relation.evidenceLevel} />
                    </div>
                  </div>
                  <p className="text-sm mb-3">{relation.actionDetail}</p>
                  <div className="flex flex-wrap gap-1">
                    {relation.molecularTargets.map((target) => (
                      <Badge
                        key={target}
                        variant="secondary"
                        className="text-xs"
                      >
                        {target}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 용량정보 탭 */}
        <TabsContent value="dosage">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">일반 용량</h3>
                  <p className="text-sm">{compound.dosage.standard}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">치료 용량</h3>
                  <p className="text-sm">{compound.dosage.therapeutic}</p>
                </div>
              </div>
              <Separator />
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">생체이용률</h3>
                  <p className="text-sm">{compound.dosage.bioavailability}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">권장 제형</h3>
                  <p className="text-sm">{compound.dosage.form}</p>
                </div>
              </div>
              {compound.dosage.notes && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-2">참고사항</h3>
                    <p className="text-sm">{compound.dosage.notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 안전성 탭 */}
        <TabsContent value="safety">
          <div className="space-y-4">
            {/* 일반 안전성 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5" />
                  일반 안전성
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p
                  className={`font-semibold ${safetyColors[compound.safety.generalSafety]}`}
                >
                  {safetyLabels[compound.safety.generalSafety]}
                </p>
              </CardContent>
            </Card>

            {/* 부작용 */}
            {compound.safety.sideEffects.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    부작용
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {compound.safety.sideEffects.map((effect, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="text-amber-500 mt-1.5">&#8226;</span>
                        {effect}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* 금기사항 */}
            {compound.safety.contraindications.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Ban className="h-5 w-5 text-red-500" />
                    금기사항
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {compound.safety.contraindications.map((ci, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="text-red-500 mt-1.5">&#8226;</span>
                        {ci}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* 약물 상호작용 */}
            {compound.safety.drugInteractions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">약물 상호작용</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {compound.safety.drugInteractions.map((di, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Badge
                          className={`text-xs flex-shrink-0 ${severityColors[di.severity]}`}
                        >
                          {severityLabels[di.severity]}
                        </Badge>
                        <div>
                          <p className="text-sm font-medium">{di.drug}</p>
                          <p className="text-sm text-muted-foreground">
                            {di.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* 기타 안전 정보 */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 flex items-start gap-3">
                  <Baby className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold">임신/수유 안전성</h4>
                    <p className="text-sm text-muted-foreground">
                      {compound.safety.pregnancySafety}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold">최대 복용 기간</h4>
                    <p className="text-sm text-muted-foreground">
                      {compound.safety.maxDuration}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 연구논문 탭 */}
        <TabsContent value="papers">
          <PubMedPapers compoundNameEn={compound.nameEn} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
