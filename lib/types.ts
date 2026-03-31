// ===== 근거 등급 =====
export type EvidenceLevel =
  | "meta_analysis"
  | "rct"
  | "clinical_trial"
  | "in_vivo"
  | "in_vitro"
  | "theoretical";

export type MechanismCategory =
  | "hallmark"
  | "signaling"
  | "epigenetic"
  | "microenvironment"
  | "metabolism";

export type CompoundCategory =
  | "polyphenol"
  | "flavonoid"
  | "alkaloid"
  | "terpene"
  | "vitamin"
  | "mineral"
  | "mushroom"
  | "herb"
  | "fatty_acid"
  | "other";

export type ActionType = "inhibit" | "promote" | "modulate";

// ===== 핵심 엔티티 =====
export interface CancerMechanism {
  id: string;
  name: string;
  nameEn: string;
  category: MechanismCategory;
  description: string;
  pathways: string[];
  relatedMechanisms: string[];
  cancerTypes: string[];
  keywords: string[];
}

export interface DosageInfo {
  standard: string;
  therapeutic: string;
  bioavailability: string;
  form: string;
  notes: string;
}

export interface DrugInteraction {
  drug: string;
  severity: "minor" | "moderate" | "major";
  description: string;
}

export interface SafetyInfo {
  generalSafety: "safe" | "caution" | "warning";
  sideEffects: string[];
  contraindications: string[];
  drugInteractions: DrugInteraction[];
  pregnancySafety: string;
  maxDuration: string;
}

export interface NaturalCompound {
  id: string;
  name: string;
  nameEn: string;
  aliases: string[];
  source: string;
  category: CompoundCategory;
  description: string;
  dosage: DosageInfo;
  safety: SafetyInfo;
  keywords: string[];
}

export interface MechanismCompoundRelation {
  mechanismId: string;
  compoundId: string;
  action: ActionType;
  actionDetail: string;
  evidenceLevel: EvidenceLevel;
  molecularTargets: string[];
  keyPaperPMIDs: string[];
  relevanceScore: number;
}

export interface CancerType {
  id: string;
  name: string;
  nameEn: string;
  category: "solid" | "hematologic";
  prevalentMechanisms: string[];
  description: string;
  keywords: string[];
}

// ===== API 응답 =====
export interface SearchResult {
  type: "compound" | "mechanism" | "cancer";
  id: string;
  title: string;
  titleEn: string;
  description: string;
  relevanceScore: number;
  evidenceLevel?: EvidenceLevel;
  matchedKeywords: string[];
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  total: number;
}

export interface PubMedArticle {
  pmid: string;
  title: string;
  authors: string[];
  journal: string;
  year: string;
  abstract: string;
  doi: string;
  url: string;
}

export interface PubMedSearchResult {
  query: string;
  articles: PubMedArticle[];
  total: number;
}

export interface UploadedPaper {
  filename: string;
  text: string;
  pages: number;
}

export interface RecommendationRequest {
  cancerType: string;
  mechanisms: string[];
  currentTreatments?: string;
  additionalNotes?: string;
  papers?: UploadedPaper[];
}

export interface CompoundRecommendation {
  compoundId: string;
  compoundName: string;
  priority: "high" | "medium" | "low";
  rationale: string;
  targetMechanisms: string[];
  suggestedDosage: string;
  evidenceSummary: string;
  cautions: string[];
}

export interface RecommendationResponse {
  disclaimer: string;
  summary: string;
  recommendations: CompoundRecommendation[];
  synergies: string[];
  warnings: string[];
  references: string[];
}
