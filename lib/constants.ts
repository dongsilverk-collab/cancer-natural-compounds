import { EvidenceLevel } from "./types";

export const EVIDENCE_GRADES: Record<
  EvidenceLevel,
  { label: string; score: number; color: string; bgColor: string }
> = {
  meta_analysis: {
    label: "메타분석",
    score: 6,
    color: "text-emerald-800",
    bgColor: "bg-emerald-100",
  },
  rct: {
    label: "무작위대조시험",
    score: 5,
    color: "text-teal-800",
    bgColor: "bg-teal-100",
  },
  clinical_trial: {
    label: "임상시험",
    score: 4,
    color: "text-blue-800",
    bgColor: "bg-blue-100",
  },
  in_vivo: {
    label: "동물실험",
    score: 3,
    color: "text-yellow-800",
    bgColor: "bg-yellow-100",
  },
  in_vitro: {
    label: "세포실험",
    score: 2,
    color: "text-orange-800",
    bgColor: "bg-orange-100",
  },
  theoretical: {
    label: "이론적",
    score: 1,
    color: "text-gray-800",
    bgColor: "bg-gray-100",
  },
};

export const MECHANISM_CATEGORY_LABELS: Record<string, string> = {
  hallmark: "암의 특징",
  signaling: "신호전달",
  epigenetic: "후성유전",
  microenvironment: "종양미세환경",
  metabolism: "대사",
};

export const COMPOUND_CATEGORY_LABELS: Record<string, string> = {
  polyphenol: "폴리페놀",
  flavonoid: "플라보노이드",
  alkaloid: "알칼로이드",
  terpene: "테르펜",
  vitamin: "비타민",
  mineral: "미네랄",
  mushroom: "버섯 추출물",
  herb: "약초",
  fatty_acid: "지방산",
  other: "기타",
};

export const MEDICAL_DISCLAIMER =
  "본 플랫폼의 정보는 교육 및 연구 목적으로 제공되며, 의료 조언을 대체하지 않습니다. 천연물 보충제를 복용하기 전에 반드시 담당 의사와 상담하십시오. 암 치료는 반드시 전문 의료진의 지도하에 이루어져야 합니다.";
