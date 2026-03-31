import { SearchBar } from "@/components/shared/search-bar";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { EvidenceBadge } from "@/components/shared/evidence-badge";
import {
  mechanisms,
  getPopularCompounds,
  getHighestEvidenceForCompound,
} from "@/lib/data";
import { MECHANISM_CATEGORY_LABELS } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  Shield,
  Droplets,
  ShieldOff,
  TrendingUp,
  ArrowRightLeft,
  Flame,
  Wrench,
  Dna,
  Zap,
  AlertCircle,
  Activity,
  Sun,
} from "lucide-react";
import { ReactNode } from "react";

const mechanismIcons: Record<string, ReactNode> = {
  "apoptosis-evasion": <Shield className="h-6 w-6" />,
  angiogenesis: <Droplets className="h-6 w-6" />,
  "immune-evasion": <ShieldOff className="h-6 w-6" />,
  "sustained-proliferation": <TrendingUp className="h-6 w-6" />,
  "metastasis-invasion": <ArrowRightLeft className="h-6 w-6" />,
  "chronic-inflammation": <Flame className="h-6 w-6" />,
  "dna-repair-deficiency": <Wrench className="h-6 w-6" />,
  "epigenetic-alteration": <Dna className="h-6 w-6" />,
  "metabolism-reprogramming": <Zap className="h-6 w-6" />,
  "p53-mutation": <AlertCircle className="h-6 w-6" />,
  "nf-kb-activation": <Activity className="h-6 w-6" />,
  "oxidative-stress": <Sun className="h-6 w-6" />,
};

const mechanismColors: Record<string, string> = {
  hallmark: "border-blue-200 hover:border-blue-400 hover:bg-blue-50",
  signaling: "border-purple-200 hover:border-purple-400 hover:bg-purple-50",
  epigenetic: "border-pink-200 hover:border-pink-400 hover:bg-pink-50",
  microenvironment:
    "border-amber-200 hover:border-amber-400 hover:bg-amber-50",
  metabolism: "border-green-200 hover:border-green-400 hover:bg-green-50",
};

export default function HomePage() {
  const popularCompounds = getPopularCompounds(6);

  return (
    <>
      <MedicalDisclaimer variant="banner" />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            암 기전 기반
            <br />
            <span className="text-emerald-600">천연물 추천 플랫폼</span>
          </h1>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            암 기전을 검색하여 관련 천연물의 과학적 근거를 확인하고, AI 기반 맞춤
            보충제 추천을 받아보세요.
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar size="large" autoFocus />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
            <span>예:</span>
            {["세포사멸", "커큐민", "혈관신생", "NF-κB", "폐암"].map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="px-2 py-0.5 bg-white border rounded-full hover:bg-gray-50 transition-colors"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mechanisms Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2">암 기전 탐색</h2>
          <p className="text-muted-foreground mb-6">
            12가지 주요 암 기전별로 관련 천연물을 찾아보세요
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mechanisms.map((m) => (
              <Link key={m.id} href={`/mechanism/${m.id}`}>
                <Card
                  className={`h-full transition-all cursor-pointer ${mechanismColors[m.category] || "hover:border-gray-400"}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-muted-foreground">
                        {mechanismIcons[m.id]}
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm">{m.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {m.nameEn}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {MECHANISM_CATEGORY_LABELS[m.category]}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Compounds */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2">인기 천연물</h2>
          <p className="text-muted-foreground mb-6">
            가장 많은 연구 근거를 가진 천연물
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {popularCompounds.map(({ compound, relationCount }) => {
              const evidence = getHighestEvidenceForCompound(compound.id);
              return (
                <Link key={compound.id} href={`/compound/${compound.id}`}>
                  <Card className="h-full hover:border-emerald-400 hover:bg-emerald-50/50 transition-all cursor-pointer">
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{compound.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {compound.nameEn}
                      </p>
                      <p className="text-xs text-muted-foreground mb-2">
                        {compound.source}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {relationCount}개 기전 연관
                        </span>
                        {evidence && <EvidenceBadge level={evidence} />}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
