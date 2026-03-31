import { SearchResult, EvidenceLevel } from "./types";
import {
  mechanisms,
  compounds,
  cancerTypes,
  getHighestEvidenceForCompound,
} from "./data";

function normalizeQuery(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

function matchScore(keywords: string[], queryTokens: string[]): { score: number; matched: string[] } {
  const lowerKeywords = keywords.map((k) => k.toLowerCase());
  let score = 0;
  const matched: string[] = [];

  for (const token of queryTokens) {
    for (const keyword of lowerKeywords) {
      if (keyword === token) {
        score += 100;
        matched.push(keyword);
      } else if (keyword.includes(token) || token.includes(keyword)) {
        score += 50;
        matched.push(keyword);
      }
    }
  }

  return { score, matched: Array.from(new Set(matched)) };
}

export function searchAll(
  query: string,
  options?: {
    type?: "compound" | "mechanism" | "cancer";
    minEvidence?: EvidenceLevel;
    limit?: number;
  }
): SearchResult[] {
  const queryTokens = normalizeQuery(query);
  if (queryTokens.length === 0) return [];

  const results: SearchResult[] = [];
  const limit = options?.limit ?? 20;

  const EVIDENCE_ORDER: Record<EvidenceLevel, number> = {
    meta_analysis: 6,
    rct: 5,
    clinical_trial: 4,
    in_vivo: 3,
    in_vitro: 2,
    theoretical: 1,
  };
  const minEvidenceScore = options?.minEvidence
    ? EVIDENCE_ORDER[options.minEvidence]
    : 0;

  // 기전 검색
  if (!options?.type || options.type === "mechanism") {
    for (const m of mechanisms) {
      const allKeywords = [m.name, m.nameEn, ...m.keywords, ...m.pathways];
      const { score, matched } = matchScore(allKeywords, queryTokens);
      if (score > 0) {
        results.push({
          type: "mechanism",
          id: m.id,
          title: m.name,
          titleEn: m.nameEn,
          description: m.description.slice(0, 100) + "...",
          relevanceScore: score,
          matchedKeywords: matched,
        });
      }
    }
  }

  // 천연물 검색
  if (!options?.type || options.type === "compound") {
    for (const c of compounds) {
      const allKeywords = [c.name, c.nameEn, ...c.aliases, ...c.keywords, c.source];
      const { score, matched } = matchScore(allKeywords, queryTokens);
      if (score > 0) {
        const evidence = getHighestEvidenceForCompound(c.id);
        if (evidence && EVIDENCE_ORDER[evidence] < minEvidenceScore) continue;
        results.push({
          type: "compound",
          id: c.id,
          title: c.name,
          titleEn: c.nameEn,
          description: c.description.slice(0, 100) + "...",
          relevanceScore: score,
          evidenceLevel: evidence,
          matchedKeywords: matched,
        });
      }
    }
  }

  // 암 종류 검색
  if (!options?.type || options.type === "cancer") {
    for (const ct of cancerTypes) {
      const allKeywords = [ct.name, ct.nameEn, ...ct.keywords];
      const { score, matched } = matchScore(allKeywords, queryTokens);
      if (score > 0) {
        results.push({
          type: "cancer",
          id: ct.id,
          title: ct.name,
          titleEn: ct.nameEn,
          description: ct.description.slice(0, 100) + "...",
          relevanceScore: score,
          matchedKeywords: matched,
        });
      }
    }
  }

  results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return results.slice(0, limit);
}
