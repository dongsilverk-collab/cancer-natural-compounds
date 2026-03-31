"use client";

import { useState, useEffect } from "react";
import { PubMedArticle } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, BookOpen } from "lucide-react";

interface PubMedPapersProps {
  compoundNameEn: string;
}

export function PubMedPapers({ compoundNameEn }: PubMedPapersProps) {
  const [articles, setArticles] = useState<PubMedArticle[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const query = `"${compoundNameEn}"[Title] AND cancer[Title/Abstract]`;
    fetch(`/api/pubmed?query=${encodeURIComponent(query)}&maxResults=10`)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
        setTotal(data.total || 0);
      })
      .catch(() => setError("PubMed 논문을 불러오는 중 오류가 발생했습니다."))
      .finally(() => setLoading(false));
  }, [compoundNameEn]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>{error}</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p>관련 PubMed 논문을 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">
        PubMed에서 {total.toLocaleString()}개의 관련 논문 중 최근{" "}
        {articles.length}개를 표시합니다.
      </p>
      <div className="space-y-3">
        {articles.map((article) => (
          <Card key={article.pmid}>
            <CardContent className="p-4">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sm hover:text-emerald-600 transition-colors inline-flex items-start gap-1"
              >
                {article.title}
                <ExternalLink className="h-3 w-3 flex-shrink-0 mt-1" />
              </a>
              <p className="text-xs text-muted-foreground mt-1">
                {article.authors.join(", ")}
              </p>
              <p className="text-xs text-muted-foreground">
                {article.journal} ({article.year})
              </p>
              {article.abstract && (
                <p className="text-xs text-muted-foreground mt-2 line-clamp-3">
                  {article.abstract}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
