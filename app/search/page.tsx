import { SearchBar } from "@/components/shared/search-bar";
import { EvidenceBadge } from "@/components/shared/evidence-badge";
import { searchAll } from "@/lib/search";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { FlaskConical, Brain, Stethoscope } from "lucide-react";

const typeConfig = {
  compound: {
    label: "천연물",
    icon: FlaskConical,
    color: "bg-emerald-100 text-emerald-700",
    href: (id: string) => `/compound/${id}`,
  },
  mechanism: {
    label: "기전",
    icon: Brain,
    color: "bg-blue-100 text-blue-700",
    href: (id: string) => `/mechanism/${id}`,
  },
  cancer: {
    label: "암종",
    icon: Stethoscope,
    color: "bg-purple-100 text-purple-700",
    href: (id: string) => `/search?q=${id}`,
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const typeFilter = params.type as "compound" | "mechanism" | "cancer" | undefined;

  const results = query
    ? searchAll(query, { type: typeFilter, limit: 50 })
    : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto mb-8">
        <SearchBar defaultValue={query} />
      </div>

      {query && (
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-2">
            &ldquo;{query}&rdquo; 검색 결과
          </h1>
          <p className="text-sm text-muted-foreground">
            {results.length}개의 결과를 찾았습니다
          </p>

          {/* Type Filter Tabs */}
          <div className="flex gap-2 mt-4">
            <Link href={`/search?q=${encodeURIComponent(query)}`}>
              <Badge
                variant={!typeFilter ? "default" : "outline"}
                className="cursor-pointer"
              >
                전체
              </Badge>
            </Link>
            {(["compound", "mechanism", "cancer"] as const).map((t) => (
              <Link
                key={t}
                href={`/search?q=${encodeURIComponent(query)}&type=${t}`}
              >
                <Badge
                  variant={typeFilter === t ? "default" : "outline"}
                  className="cursor-pointer"
                >
                  {typeConfig[t].label}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}

      {!query && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">
            검색어를 입력하여 암 기전, 천연물, 암 종류를 검색하세요.
          </p>
        </div>
      )}

      {query && results.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">
            &ldquo;{query}&rdquo;에 대한 검색 결과가 없습니다.
          </p>
        </div>
      )}

      <div className="space-y-3 max-w-3xl">
        {results.map((result) => {
          const config = typeConfig[result.type];
          const Icon = config.icon;
          const href =
            result.type === "cancer"
              ? `/search?q=${encodeURIComponent(result.title)}`
              : config.href(result.id);

          return (
            <Link key={`${result.type}-${result.id}`} href={href}>
              <Card className="hover:bg-gray-50 transition-colors cursor-pointer mb-3">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-xs px-2 py-0.5 rounded font-medium ${config.color}`}
                        >
                          {config.label}
                        </span>
                        {result.evidenceLevel && (
                          <EvidenceBadge level={result.evidenceLevel} />
                        )}
                      </div>
                      <h3 className="font-semibold">{result.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {result.titleEn}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {result.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
