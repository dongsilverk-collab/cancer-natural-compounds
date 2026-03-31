import { CancerType } from "../types";

export const cancerTypes: CancerType[] = [
  {
    id: "breast-cancer",
    name: "유방암",
    nameEn: "Breast Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "apoptosis-evasion",
      "angiogenesis",
      "metastasis-invasion",
      "epigenetic-alteration",
      "dna-repair-deficiency",
    ],
    description:
      "유방 조직에서 발생하는 암으로, HER2 과발현, 호르몬 수용체 양성, 삼중음성 등 아형에 따라 관련 기전이 다릅니다.",
    keywords: ["유방암", "breast cancer", "유방", "HER2", "삼중음성", "호르몬수용체"],
  },
  {
    id: "lung-cancer",
    name: "폐암",
    nameEn: "Lung Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "immune-evasion",
      "angiogenesis",
      "p53-mutation",
      "apoptosis-evasion",
      "metastasis-invasion",
    ],
    description:
      "폐 조직에서 발생하는 암으로, 비소세포폐암(NSCLC)이 약 85%를 차지합니다. EGFR 변이, ALK 전좌, KRAS 변이가 주요 드라이버입니다.",
    keywords: ["폐암", "lung cancer", "폐", "NSCLC", "소세포폐암", "비소세포폐암", "EGFR"],
  },
  {
    id: "colorectal-cancer",
    name: "대장암",
    nameEn: "Colorectal Cancer",
    category: "solid",
    prevalentMechanisms: [
      "chronic-inflammation",
      "sustained-proliferation",
      "apoptosis-evasion",
      "dna-repair-deficiency",
      "angiogenesis",
      "epigenetic-alteration",
    ],
    description:
      "대장 또는 직장에서 발생하는 암으로, APC/Wnt 경로 이상, MSI(미세부수체 불안정성), CIN(염색체 불안정성) 경로가 주요 발생기전입니다.",
    keywords: ["대장암", "직장암", "colorectal cancer", "결장암", "APC", "MSI", "대장"],
  },
  {
    id: "gastric-cancer",
    name: "위암",
    nameEn: "Gastric Cancer",
    category: "solid",
    prevalentMechanisms: [
      "chronic-inflammation",
      "immune-evasion",
      "metastasis-invasion",
      "angiogenesis",
      "epigenetic-alteration",
    ],
    description:
      "위 점막에서 발생하는 암으로, 헬리코박터 파일로리 감염에 의한 만성 염증이 주요 원인입니다. 한국에서 발생률이 높습니다.",
    keywords: ["위암", "gastric cancer", "위", "헬리코박터", "H.pylori", "위장암"],
  },
  {
    id: "liver-cancer",
    name: "간암",
    nameEn: "Liver Cancer",
    category: "solid",
    prevalentMechanisms: [
      "chronic-inflammation",
      "oxidative-stress",
      "angiogenesis",
      "nf-kb-activation",
      "metabolism-reprogramming",
      "immune-evasion",
    ],
    description:
      "간세포에서 발생하는 암으로, B형/C형 간염 바이러스, 알코올성 간질환, 비알코올성 지방간이 주요 위험인자입니다.",
    keywords: ["간암", "liver cancer", "간세포암", "HCC", "간", "간염", "간경변"],
  },
  {
    id: "prostate-cancer",
    name: "전립선암",
    nameEn: "Prostate Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "apoptosis-evasion",
      "dna-repair-deficiency",
      "oxidative-stress",
      "chronic-inflammation",
    ],
    description:
      "전립선에서 발생하는 암으로, 안드로겐 수용체(AR) 신호전달이 핵심입니다. 호르몬 의존성에서 거세저항성으로 진행됩니다.",
    keywords: ["전립선암", "prostate cancer", "전립선", "PSA", "안드로겐", "호르몬"],
  },
  {
    id: "pancreatic-cancer",
    name: "췌장암",
    nameEn: "Pancreatic Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "metabolism-reprogramming",
      "immune-evasion",
      "p53-mutation",
      "metastasis-invasion",
      "chronic-inflammation",
    ],
    description:
      "췌장에서 발생하는 암으로, KRAS 변이가 약 90%에서 발견됩니다. 조기 발견이 어렵고 예후가 불량합니다.",
    keywords: ["췌장암", "pancreatic cancer", "췌장", "KRAS", "췌관선암"],
  },
  {
    id: "ovarian-cancer",
    name: "난소암",
    nameEn: "Ovarian Cancer",
    category: "solid",
    prevalentMechanisms: [
      "dna-repair-deficiency",
      "apoptosis-evasion",
      "p53-mutation",
      "angiogenesis",
      "immune-evasion",
    ],
    description:
      "난소에서 발생하는 암으로, BRCA1/2 변이와의 연관성이 높습니다. 장액성 난소암이 가장 흔하며 p53 변이가 거의 모든 경우에서 발견됩니다.",
    keywords: ["난소암", "ovarian cancer", "난소", "BRCA", "장액성"],
  },
  {
    id: "leukemia",
    name: "백혈병",
    nameEn: "Leukemia",
    category: "hematologic",
    prevalentMechanisms: [
      "apoptosis-evasion",
      "sustained-proliferation",
      "epigenetic-alteration",
      "nf-kb-activation",
      "immune-evasion",
    ],
    description:
      "조혈 세포에서 발생하는 혈액암으로, 급성/만성, 골수성/림프성으로 분류됩니다. 유전자 전좌, 후성유전 이상이 주요 기전입니다.",
    keywords: ["백혈병", "leukemia", "혈액암", "AML", "ALL", "CML", "CLL", "조혈"],
  },
  {
    id: "brain-cancer",
    name: "뇌암",
    nameEn: "Brain Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "angiogenesis",
      "metabolism-reprogramming",
      "immune-evasion",
      "epigenetic-alteration",
    ],
    description:
      "뇌에서 발생하는 종양으로, 교모세포종(GBM)이 가장 악성도가 높습니다. IDH 변이, MGMT 메틸화 상태가 예후에 중요합니다.",
    keywords: ["뇌암", "뇌종양", "brain cancer", "교모세포종", "GBM", "IDH", "뇌"],
  },
  {
    id: "thyroid-cancer",
    name: "갑상선암",
    nameEn: "Thyroid Cancer",
    category: "solid",
    prevalentMechanisms: [
      "sustained-proliferation",
      "angiogenesis",
      "oxidative-stress",
      "epigenetic-alteration",
    ],
    description:
      "갑상선에서 발생하는 암으로, 한국에서 발생률이 매우 높습니다. BRAF V600E 변이, RET/PTC 전좌가 주요 드라이버입니다.",
    keywords: ["갑상선암", "thyroid cancer", "갑상선", "BRAF", "유두암", "여포암"],
  },
  {
    id: "cervical-cancer",
    name: "자궁경부암",
    nameEn: "Cervical Cancer",
    category: "solid",
    prevalentMechanisms: [
      "immune-evasion",
      "apoptosis-evasion",
      "p53-mutation",
      "sustained-proliferation",
      "chronic-inflammation",
    ],
    description:
      "자궁경부에서 발생하는 암으로, HPV(인유두종바이러스) 감염이 주요 원인입니다. E6/E7 단백질이 p53과 Rb를 불활성화합니다.",
    keywords: ["자궁경부암", "cervical cancer", "자궁경부", "HPV", "인유두종바이러스"],
  },
];
