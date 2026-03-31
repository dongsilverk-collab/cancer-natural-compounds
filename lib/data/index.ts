import { mechanisms } from "./mechanisms";
import { compounds } from "./compounds";
import { cancerTypes } from "./cancer-types";
import { relationships } from "./relationships";
import {
  CancerMechanism,
  NaturalCompound,
  CancerType,
  MechanismCompoundRelation,
  EvidenceLevel,
} from "../types";

export { mechanisms, compounds, cancerTypes, relationships };

// ===== 단일 조회 =====
export function getMechanismById(id: string): CancerMechanism | undefined {
  return mechanisms.find((m) => m.id === id);
}

export function getCompoundById(id: string): NaturalCompound | undefined {
  return compounds.find((c) => c.id === id);
}

export function getCancerTypeById(id: string): CancerType | undefined {
  return cancerTypes.find((ct) => ct.id === id);
}

// ===== 관계 조회 =====
export function getRelationshipsForMechanism(
  mechanismId: string
): MechanismCompoundRelation[] {
  return relationships
    .filter((r) => r.mechanismId === mechanismId)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);
}

export function getRelationshipsForCompound(
  compoundId: string
): MechanismCompoundRelation[] {
  return relationships
    .filter((r) => r.compoundId === compoundId)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);
}

export function getRelationship(
  mechanismId: string,
  compoundId: string
): MechanismCompoundRelation | undefined {
  return relationships.find(
    (r) => r.mechanismId === mechanismId && r.compoundId === compoundId
  );
}

// ===== 최고 근거 수준 =====
const EVIDENCE_SCORE: Record<EvidenceLevel, number> = {
  meta_analysis: 6,
  rct: 5,
  clinical_trial: 4,
  in_vivo: 3,
  in_vitro: 2,
  theoretical: 1,
};

export function getHighestEvidenceForCompound(
  compoundId: string
): EvidenceLevel | undefined {
  const rels = getRelationshipsForCompound(compoundId);
  if (rels.length === 0) return undefined;
  return rels.reduce((best, r) =>
    EVIDENCE_SCORE[r.evidenceLevel] > EVIDENCE_SCORE[best.evidenceLevel]
      ? r
      : best
  ).evidenceLevel;
}

// ===== 관련 천연물 (기전 기반) =====
export function getCompoundsForMechanism(mechanismId: string) {
  const rels = getRelationshipsForMechanism(mechanismId);
  return rels.map((r) => ({
    compound: getCompoundById(r.compoundId)!,
    relation: r,
  })).filter((item) => item.compound);
}

// ===== 관련 기전 (천연물 기반) =====
export function getMechanismsForCompound(compoundId: string) {
  const rels = getRelationshipsForCompound(compoundId);
  return rels.map((r) => ({
    mechanism: getMechanismById(r.mechanismId)!,
    relation: r,
  })).filter((item) => item.mechanism);
}

// ===== 인기 천연물 (관계 수 기준) =====
export function getPopularCompounds(limit: number = 6) {
  const countMap = new Map<string, number>();
  for (const r of relationships) {
    countMap.set(r.compoundId, (countMap.get(r.compoundId) || 0) + 1);
  }
  return compounds
    .map((c) => ({ compound: c, relationCount: countMap.get(c.id) || 0 }))
    .sort((a, b) => b.relationCount - a.relationCount)
    .slice(0, limit);
}
