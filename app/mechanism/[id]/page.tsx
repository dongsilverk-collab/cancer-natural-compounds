import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  getMechanismById,
  getCompoundsForMechanism,
  getCancerTypeById,
  mechanisms,
} from "@/lib/data";
import { MECHANISM_CATEGORY_LABELS } from "@/lib/constants";
import { EvidenceBadge } from "@/components/shared/evidence-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return mechanisms.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const mechanism = getMechanismById(id);
  if (!mechanism) return { title: "기전을 찾을 수 없습니다" };
  return {
    title: `${mechanism.name} (${mechanism.nameEn}) - NatureCure`,
    description: mechanism.description,
  };
}

export default async function MechanismDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mechanism = getMechanismById(id);
  if (!mechanism) notFound();

  const compoundRelations = getCompoundsForMechanism(id);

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
          <h1 className="text-3xl font-bold">{mechanism.name}</h1>
          <Badge variant="outline">
            {MECHANISM_CATEGORY_LABELS[mechanism.category]}
          </Badge>
        </div>
        <p className="text-lg text-muted-foreground mb-4">
          {mechanism.nameEn}
        </p>
        <p className="text-base mb-6">{mechanism.description}</p>

        {/* Pathways */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-2">
            관련 분자 경로
          </h2>
          <div className="flex flex-wrap gap-2">
            {mechanism.pathways.map((pathway) => (
              <Badge key={pathway} variant="secondary">
                {pathway}
              </Badge>
            ))}
          </div>
        </div>

        {/* Related Cancer Types */}
        {mechanism.cancerTypes.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">
              주요 관련 암종
            </h2>
            <div className="flex flex-wrap gap-2">
              {mechanism.cancerTypes.map((ctId) => {
                const ct = getCancerTypeById(ctId);
                return ct ? (
                  <Badge key={ctId} variant="outline">
                    {ct.name}
                  </Badge>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>

      <Separator className="mb-8" />

      {/* Related Compounds */}
      <div>
        <h2 className="text-2xl font-bold mb-2">관련 천연물</h2>
        <p className="text-muted-foreground mb-6">
          {mechanism.name} 기전에 작용하는 천연물 ({compoundRelations.length}개)
        </p>

        <div className="space-y-4">
          {compoundRelations.map(({ compound, relation }) => (
            <Link key={compound.id} href={`/compound/${compound.id}`}>
              <Card className="hover:bg-gray-50 transition-colors cursor-pointer mb-4">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg hover:text-emerald-600">
                        {compound.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {compound.nameEn} &mdash; {compound.source}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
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
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
