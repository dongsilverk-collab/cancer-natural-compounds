import { NaturalCompound } from "../types";

export const compounds: NaturalCompound[] = [
  // 1. Curcumin (커큐민)
  {
    id: "curcumin",
    name: "커큐민",
    nameEn: "Curcumin",
    aliases: ["쿠르쿠민", "디페룰로일메탄", "Diferuloylmethane", "Turmeric extract"],
    source: "강황 (Curcuma longa) 뿌리줄기",
    category: "polyphenol",
    description:
      "강황의 주요 활성 성분으로, 강력한 항염증 및 항산화 작용을 가진 폴리페놀입니다. NF-kB, STAT3, COX-2 등 다수의 신호전달 경로를 조절하여 암세포의 증식 억제, 세포자멸사 유도, 혈관신생 억제 및 전이 억제 효과가 보고되었습니다. 대장암, 유방암, 췌장암 등 다양한 암종에서 전임상 및 임상 연구가 진행 중입니다.",
    dosage: {
      standard: "500~2,000mg/일 (커큐미노이드 기준)",
      therapeutic: "2,000~8,000mg/일 (임상시험 용량)",
      bioavailability:
        "단독 경구 투여 시 생체이용률이 매우 낮음 (~1%). 피페린(후추 추출물) 병용 시 2,000% 향상. 리포솜, 나노입자 제형으로 개선 가능",
      form: "캡슐, 정제, 리포솜 제형, 피토솜(Meriva), 나노커큐민",
      notes:
        "공복보다 지방이 포함된 식사와 함께 복용 시 흡수율 증가. 피페린 5~20mg 병용 권장",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "소화불량",
        "복부팽만",
        "설사 (고용량 시)",
        "메스꺼움",
        "피부 발진 (드물게)",
      ],
      contraindications: [
        "담도 폐쇄 환자",
        "담석 환자",
        "수술 2주 전 (출혈 위험)",
        "철분 결핍성 빈혈 (철분 흡수 방해 가능)",
      ],
      drugInteractions: [
        {
          drug: "와파린 및 항응고제",
          severity: "major",
          description:
            "커큐민의 항혈소판 작용으로 출혈 위험 증가. 병용 시 INR 모니터링 필수",
        },
        {
          drug: "항혈소판제 (아스피린, 클로피도그렐)",
          severity: "moderate",
          description: "출혈 위험 상승. 수술 전 최소 2주간 중단 권장",
        },
        {
          drug: "당뇨병 치료제",
          severity: "moderate",
          description:
            "혈당 강하 효과 증강으로 저혈당 위험. 혈당 모니터링 필요",
        },
        {
          drug: "타목시펜",
          severity: "moderate",
          description:
            "커큐민이 타목시펜의 유방암 세포 증식 억제 효과를 증강시킬 수 있음",
        },
      ],
      pregnancySafety:
        "식품 수준은 안전하나, 보충제 용량은 임신 및 수유 중 권장하지 않음. 자궁 수축 유발 가능성",
      maxDuration: "장기 복용 가능 (8,000mg/일까지 3개월간 안전성 확인)",
    },
    keywords: [
      "강황",
      "항염증",
      "NF-kB",
      "항산화",
      "세포자멸사",
      "대장암",
      "유방암",
      "췌장암",
    ],
  },

  // 2. EGCG
  {
    id: "egcg",
    name: "EGCG",
    nameEn: "Epigallocatechin Gallate",
    aliases: [
      "에피갈로카테킨 갈레이트",
      "녹차 카테킨",
      "Green tea catechin",
      "EGCg",
    ],
    source: "녹차 (Camellia sinensis) 잎",
    category: "polyphenol",
    description:
      "녹차의 주요 카테킨 성분으로, 전체 카테킨의 약 50~80%를 차지합니다. EGFR, VEGF, MMP 등을 억제하여 암세포 증식 억제, 혈관신생 차단 및 세포자멸사를 유도합니다. 프로테아좀 억제 작용도 보고되었으며, 유방암, 전립선암, 폐암, 대장암 등에서 화학예방 효과가 연구되고 있습니다.",
    dosage: {
      standard: "300~400mg/일 (EGCG 기준)",
      therapeutic: "400~800mg/일 (임상시험 용량)",
      bioavailability:
        "경구 생체이용률 약 2~5%. 공복 복용 시 흡수율 증가. 비타민 C 병용 시 안정성 향상",
      form: "캡슐, 정제, 녹차 추출물 표준화 제품",
      notes:
        "공복 복용 권장이나 위장 장애 시 식후 복용. 카페인 민감자는 디카페인 추출물 선택",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "간독성 (고용량 시, 드물게)",
        "불면 (카페인 함유 제품)",
        "위장 장애",
        "두통",
        "빈혈 악화 가능 (철분 흡수 방해)",
      ],
      contraindications: [
        "간 질환 환자",
        "카페인 민감 환자",
        "철분 결핍성 빈혈 환자",
        "공복 시 고용량 복용 금지",
      ],
      drugInteractions: [
        {
          drug: "보르테조밉 (벨케이드)",
          severity: "major",
          description:
            "EGCG가 보르테조밉의 프로테아좀 억제 효과를 직접 차단하여 항암 효과 감소. 절대 병용 금지",
        },
        {
          drug: "나돌올 등 베타차단제",
          severity: "moderate",
          description:
            "녹차가 나돌올의 혈장 농도를 약 85% 감소시킬 수 있음",
        },
        {
          drug: "철분 보충제",
          severity: "moderate",
          description:
            "EGCG가 비헴철 흡수를 최대 25% 억제. 2시간 간격 복용 권장",
        },
        {
          drug: "와파린",
          severity: "moderate",
          description:
            "비타민 K 함량으로 와파린 효과 감소 가능. INR 모니터링 필요",
        },
      ],
      pregnancySafety:
        "녹차 1~2잔/일은 안전하나, 고용량 EGCG 보충제는 임신 중 엽산 대사 방해 가능. 권장하지 않음",
      maxDuration:
        "800mg/일 이하 3개월 이내 권장. 장기 고용량 복용 시 간 기능 검사 필요",
    },
    keywords: [
      "녹차",
      "카테킨",
      "EGFR",
      "프로테아좀",
      "항산화",
      "전립선암",
      "유방암",
    ],
  },

  // 3. Resveratrol (레스베라트롤)
  {
    id: "resveratrol",
    name: "레스베라트롤",
    nameEn: "Resveratrol",
    aliases: [
      "트랜스-레스베라트롤",
      "trans-Resveratrol",
      "3,5,4'-Trihydroxystilbene",
    ],
    source: "포도 껍질, 적포도주, 땅콩, 호장근 (Polygonum cuspidatum)",
    category: "polyphenol",
    description:
      "포도 껍질 등에 함유된 스틸벤 계열 폴리페놀로, Sirtuin(SIRT1) 활성화, AMPK 경로 조절, NF-kB 억제 등을 통해 항암, 항염증, 항노화 효과를 나타냅니다. 세포주기 정지, 세포자멸사 유도, 혈관신생 억제 효과가 보고되었으며, 유방암, 대장암, 간암 등에서 연구가 진행 중입니다.",
    dosage: {
      standard: "150~500mg/일",
      therapeutic: "500~2,000mg/일 (임상시험 용량)",
      bioavailability:
        "경구 흡수율은 약 70%이나, 간에서 빠른 대사(글루쿠론산화, 황산화)로 생체이용률 1% 미만. 트랜스 형태가 시스 형태보다 활성이 높음",
      form: "캡슐, 정제, 리포솜 제형, 마이크로캡슐화 제품",
      notes:
        "빛과 열에 민감하므로 서늘하고 어두운 곳에 보관. 식사와 함께 복용 권장",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "소화 장애 (고용량 시)",
        "두통",
        "설사",
        "관절통 (2.5g/일 이상)",
      ],
      contraindications: [
        "에스트로겐 수용체 양성 암 환자 (에스트로겐 유사 작용 주의)",
        "수술 2주 전 (항혈소판 작용)",
        "출혈 장애 환자",
      ],
      drugInteractions: [
        {
          drug: "항응고제 (와파린, 헤파린)",
          severity: "major",
          description:
            "항혈소판 작용으로 출혈 위험 증가. 병용 시 응고 수치 모니터링 필수",
        },
        {
          drug: "CYP3A4 기질 약물 (시클로스포린, 스타틴 등)",
          severity: "moderate",
          description:
            "레스베라트롤이 CYP3A4를 억제하여 해당 약물의 혈중 농도를 높일 수 있음",
        },
        {
          drug: "타목시펜 / 에스트로겐 치료",
          severity: "moderate",
          description:
            "약한 에스트로겐 활성으로 호르몬 치료 효과에 영향을 줄 수 있음",
        },
      ],
      pregnancySafety: "임신 및 수유 중 보충제 복용 권장하지 않음. 안전성 데이터 불충분",
      maxDuration: "5g/일까지 단기간(29일) 안전성 확인. 장기 복용 시 500mg/일 이하 권장",
    },
    keywords: [
      "포도",
      "SIRT1",
      "항노화",
      "폴리페놀",
      "항염증",
      "대장암",
      "유방암",
    ],
  },

  // 4. Quercetin (퀘르세틴)
  {
    id: "quercetin",
    name: "퀘르세틴",
    nameEn: "Quercetin",
    aliases: ["케르세틴", "Quercetin dihydrate", "3,3',4',5,7-Pentahydroxyflavone"],
    source: "양파, 사과, 베리류, 케이퍼, 브로콜리, 감귤류",
    category: "flavonoid",
    description:
      "가장 풍부하게 섭취되는 식이 플라보노이드 중 하나로, 강력한 항산화 및 항염증 작용을 나타냅니다. PI3K/Akt, MAPK, Wnt/β-catenin 경로를 조절하여 세포자멸사 유도, 세포주기 정지, 혈관신생 억제 효과가 있습니다. 또한 열충격단백질(HSP) 억제를 통한 암세포 감작 효과도 보고되었습니다.",
    dosage: {
      standard: "500~1,000mg/일",
      therapeutic: "1,000~2,000mg/일 (분할 복용)",
      bioavailability:
        "경구 생체이용률 약 2~17%. 지방과 함께 복용 시 흡수 증가. 브로멜라인 또는 비타민 C 병용으로 안정성 향상",
      form: "캡슐, 정제, 피토솜(Quercetin Phytosome), 디하이드로퀘르세틴",
      notes:
        "2~3회 분할 복용 권장. 비타민 C 500mg 병용 시 재활용 촉진",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "두통",
        "위장 불편",
        "사지 저림 (고용량, 정맥 투여 시)",
        "신독성 (매우 고용량 시, 드물게)",
      ],
      contraindications: [
        "신장 질환 환자 (고용량 시 신독성 우려)",
        "수술 전 (혈소판 기능 억제)",
        "퀴놀론계 항생제 복용자",
      ],
      drugInteractions: [
        {
          drug: "시클로스포린",
          severity: "major",
          description:
            "퀘르세틴이 P-당단백(P-gp)을 억제하여 시클로스포린 혈중 농도 상승. 독성 위험 증가",
        },
        {
          drug: "퀴놀론계 항생제 (시프로플록사신 등)",
          severity: "moderate",
          description:
            "퀘르세틴이 DNA 자이레이스에 경쟁적으로 결합하여 항생제 효과 감소 가능",
        },
        {
          drug: "항고혈압제",
          severity: "minor",
          description:
            "혈압 강하 효과 증강 가능. 혈압 모니터링 권장",
        },
      ],
      pregnancySafety: "식품을 통한 섭취는 안전하나, 보충제 용량의 안전성 데이터 불충분. 권장하지 않음",
      maxDuration: "1,000mg/일까지 12주간 안전성 확인",
    },
    keywords: [
      "플라보노이드",
      "양파",
      "항산화",
      "PI3K",
      "HSP",
      "항염증",
      "면역조절",
    ],
  },

  // 5. Berberine (베르베린)
  {
    id: "berberine",
    name: "베르베린",
    nameEn: "Berberine",
    aliases: ["베르베린 염산염", "Berberine HCl", "Berberine sulfate"],
    source: "황련 (Coptis chinensis), 골든씰 (Hydrastis canadensis), 매자나무 (Berberis vulgaris)",
    category: "alkaloid",
    description:
      "이소퀴놀린 알칼로이드로, AMPK 활성화를 통해 암세포 대사를 억제합니다. p53 활성화, 세포주기 G1/S 정지, 미토콘드리아 경로를 통한 세포자멸사 유도 효과가 보고되었습니다. 또한 장내 미생물 조절, 항당뇨, 항고지혈 효과가 있어 암 환자의 대사 증후군 관리에도 주목받고 있습니다.",
    dosage: {
      standard: "500~1,500mg/일 (2~3회 분할 복용)",
      therapeutic: "900~2,000mg/일",
      bioavailability:
        "경구 생체이용률 약 5% 미만. 장내 세균에 의한 대사가 활성에 중요. 실리마린 병용 시 흡수 향상 보고",
      form: "캡슐, 정제, 베르베린 HCl, 디하이드로베르베린",
      notes:
        "식사와 함께 3회 분할 복용이 단회 복용보다 효과적. 위장 부작용 최소화를 위해 저용량부터 시작",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "설사",
        "변비",
        "복부팽만",
        "복통",
        "저혈압 (드물게)",
        "빌리루빈 수치 상승 (신생아 주의)",
      ],
      contraindications: [
        "임산부 (자궁 수축 유도 가능, 태반 통과)",
        "수유부",
        "신생아 및 영아 (핵황달 위험)",
        "저혈압 환자",
        "간 기능 저하 환자 (고용량 시)",
      ],
      drugInteractions: [
        {
          drug: "메트포르민 및 당뇨병 치료제",
          severity: "major",
          description:
            "혈당 강하 효과 중복으로 심각한 저혈당 위험. 병용 시 혈당 밀착 모니터링 필수",
        },
        {
          drug: "CYP3A4/CYP2D6 기질 약물",
          severity: "major",
          description:
            "베르베린이 CYP 효소를 억제하여 시클로스포린, 독소루비신 등의 혈중 농도 상승",
        },
        {
          drug: "항고혈압제",
          severity: "moderate",
          description:
            "혈압 강하 효과 증강으로 저혈압 위험. 혈압 모니터링 필요",
        },
        {
          drug: "항생제 (마크로라이드, 테트라사이클린)",
          severity: "minor",
          description:
            "베르베린의 항균 효과와 상승 작용 가능. 일반적으로 유익할 수 있으나 모니터링 권장",
        },
      ],
      pregnancySafety: "임신 중 절대 금기. 자궁 수축 유발 및 태반을 통과하여 신생아 핵황달 위험",
      maxDuration: "1,500mg/일 이하로 6개월까지 안전성 데이터 있음. 장기 복용 시 간 기능 검사 권장",
    },
    keywords: [
      "알칼로이드",
      "AMPK",
      "황련",
      "항당뇨",
      "대사조절",
      "장내미생물",
      "대장암",
    ],
  },

  // 6. Sulforaphane (설포라판)
  {
    id: "sulforaphane",
    name: "설포라판",
    nameEn: "Sulforaphane",
    aliases: ["SFN", "설포라페인", "Broccoli extract"],
    source: "브로콜리 새싹, 브로콜리, 콜리플라워, 양배추 등 십자화과 채소 (Brassicaceae)",
    category: "other",
    description:
      "이소티오시아네이트 계열 화합물로, Nrf2 경로 활성화를 통해 해독 효소(Phase II enzyme)를 유도하는 가장 강력한 천연 유도체입니다. 히스톤 탈아세틸화효소(HDAC) 억제를 통한 후성유전학적 조절, 암줄기세포 표적, NF-kB 억제 등 다중 항암 기전이 보고되었습니다.",
    dosage: {
      standard: "30~60mg/일 (설포라판 기준) 또는 브로콜리 새싹 추출물 100~200mg",
      therapeutic: "60~120mg/일",
      bioavailability:
        "글루코라파닌(전구체)에서 미로시나아제 효소에 의해 변환. 생 브로콜리 새싹이 가장 높은 함량. 익힌 채소는 효소 파괴로 전환율 감소",
      form: "브로콜리 새싹 추출물 캡슐, 글루코라파닌 + 미로시나아제 복합 제품, 안정화 설포라판",
      notes:
        "글루코라파닌 단독 제품보다 미로시나아제 포함 제품이 효과적. 생 브로콜리 새싹 직접 섭취도 좋은 방법",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "복부팽만",
        "가스",
        "위장 불편",
        "갑상선 기능 영향 (대량 섭취 시, 요오드 결핍 시)",
      ],
      contraindications: [
        "갑상선 기능 저하증 환자 (요오드 결핍 동반 시 고이트로겐 작용)",
        "십자화과 채소 알레르기",
      ],
      drugInteractions: [
        {
          drug: "CYP1A2 기질 약물 (카페인, 테오필린 등)",
          severity: "moderate",
          description:
            "설포라판이 CYP1A2를 유도하여 해당 약물의 대사 촉진 및 효과 감소 가능",
        },
        {
          drug: "갑상선 호르몬제 (레보티록신)",
          severity: "minor",
          description:
            "고용량 섭취 시 요오드 흡수 방해 가능. 갑상선 기능 모니터링 권장",
        },
      ],
      pregnancySafety: "식품 수준은 안전. 보충제 용량의 안전성 데이터 불충분하여 권장하지 않음",
      maxDuration: "장기 복용 안전성 데이터 제한적. 6개월 이내 권장",
    },
    keywords: [
      "브로콜리",
      "Nrf2",
      "HDAC",
      "해독효소",
      "십자화과",
      "이소티오시아네이트",
      "후성유전학",
    ],
  },

  // 7. Ginsenoside Rg3 (진세노사이드 Rg3)
  {
    id: "ginsenoside-rg3",
    name: "진세노사이드 Rg3",
    nameEn: "Ginsenoside Rg3",
    aliases: ["인삼사포닌 Rg3", "홍삼 Rg3", "20(S)-Ginsenoside Rg3"],
    source: "고려홍삼 (Panax ginseng) - 증숙 과정에서 생성",
    category: "terpene",
    description:
      "홍삼 가공 과정에서 생성되는 프로토파낙사디올 계열 사포닌으로, 항암 활성이 가장 주목받는 진세노사이드입니다. VEGF 억제를 통한 혈관신생 차단, MMP 억제를 통한 전이 억제, PI3K/Akt 경로 조절, 항암제 감작 효과가 보고되었습니다. 중국에서 참일(Shenyi) 캡슐로 항암 보조제로 승인되었습니다.",
    dosage: {
      standard: "10~30mg/일 (Rg3 단일 성분 기준)",
      therapeutic: "20~60mg/일",
      bioavailability:
        "경구 생체이용률 약 2.6%. 장내 세균에 의한 대사 후 활성 대사체 생성. 20(S) 이성질체가 20(R)보다 항암 활성이 높음",
      form: "캡슐, 홍삼 추출물 표준화 제품, 참일(Shenyi) 캡슐(중국)",
      notes:
        "홍삼 제품의 Rg3 함량은 가공 방법에 따라 크게 다름. 6년근 홍삼에서 가장 높은 함량",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "불면",
        "두통",
        "위장 장애",
        "혈압 변동",
        "유방 압통 (에스트로겐 유사 작용)",
      ],
      contraindications: [
        "호르몬 민감성 암 환자 (에스트로겐 유사 작용 주의)",
        "자가면역 질환 환자",
        "수술 1주 전 (혈소판 기능 영향)",
      ],
      drugInteractions: [
        {
          drug: "와파린",
          severity: "major",
          description:
            "인삼이 와파린 대사에 영향을 주어 INR 감소 보고. 병용 시 INR 모니터링 필수",
        },
        {
          drug: "면역억제제",
          severity: "moderate",
          description:
            "인삼의 면역 자극 효과가 면역억제제 효과를 감소시킬 수 있음",
        },
        {
          drug: "항당뇨제 (인슐린 포함)",
          severity: "moderate",
          description:
            "혈당 강하 효과 증강 가능. 혈당 모니터링 권장",
        },
        {
          drug: "MAO 억제제",
          severity: "moderate",
          description:
            "인삼과 MAO 억제제 병용 시 두통, 불면, 과도한 흥분 보고",
        },
      ],
      pregnancySafety: "임신 중 안전성 데이터 불충분. 에스트로겐 유사 작용으로 권장하지 않음",
      maxDuration: "3개월 복용 후 1~2주 휴식기 권장 (전통적 용법)",
    },
    keywords: [
      "홍삼",
      "인삼",
      "사포닌",
      "VEGF",
      "혈관신생",
      "전이억제",
      "면역조절",
    ],
  },

  // 8. Lycopene (리코펜)
  {
    id: "lycopene",
    name: "리코펜",
    nameEn: "Lycopene",
    aliases: ["라이코펜", "ψ,ψ-카로틴", "Psi-carotene"],
    source: "토마토, 수박, 자몽, 구아바, 파파야",
    category: "terpene",
    description:
      "카로티노이드 중 가장 강력한 활성산소 소거 능력을 가진 색소 성분입니다. IGF-1 신호전달 억제, Nrf2 활성화, 세포간극결합(gap junction) 통신 촉진, 세포주기 정지 등의 기전으로 항암 효과를 나타냅니다. 특히 전립선암 예방 및 진행 억제에 대한 역학적, 임상적 근거가 가장 풍부합니다.",
    dosage: {
      standard: "6~15mg/일",
      therapeutic: "15~30mg/일 (전립선암 연구 용량)",
      bioavailability:
        "지용성으로 지방과 함께 섭취 시 흡수율 2~3배 증가. 가열 조리한 토마토(토마토 소스, 페이스트)에서 생토마토보다 2.5배 높은 생체이용률",
      form: "소프트젤, 캡슐, 토마토 올레오레진 추출물",
      notes:
        "올리브오일 등 지방과 함께 복용 필수. 토마토 페이스트 2큰술 = 약 10mg 리코펜",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "리코펜혈증 (피부 오렌지색 변색, 고용량 장기 복용 시, 무해)",
        "위장 불편 (드물게)",
      ],
      contraindications: [
        "토마토 알레르기",
        "담석 환자 (리코펜 축적 보고)",
      ],
      drugInteractions: [
        {
          drug: "항응고제",
          severity: "minor",
          description:
            "고용량에서 약한 항혈소판 작용 보고. 임상적 유의성은 낮음",
        },
        {
          drug: "스타틴 계열",
          severity: "minor",
          description:
            "리코펜이 HMG-CoA 환원효소를 약하게 억제할 수 있어 상가 효과 가능",
        },
      ],
      pregnancySafety: "식품 수준은 안전. 보충제의 임신 중 안전성 데이터 충분하며 일반적으로 안전",
      maxDuration: "장기 복용 안전 (30mg/일까지 장기간 안전성 확인)",
    },
    keywords: [
      "토마토",
      "카로티노이드",
      "항산화",
      "전립선암",
      "IGF-1",
      "리코펜혈증",
    ],
  },

  // 9. Beta-Carotene (베타카로틴)
  {
    id: "beta-carotene",
    name: "베타카로틴",
    nameEn: "Beta-Carotene",
    aliases: ["β-카로틴", "프로비타민 A", "Provitamin A"],
    source: "당근, 고구마, 호박, 시금치, 케일 등 녹황색 채소",
    category: "vitamin",
    description:
      "프로비타민 A로 체내에서 비타민 A(레티놀)로 전환되는 카로티노이드입니다. 세포 분화 유도, 면역 기능 강화, 항산화 작용을 통해 암 예방 효과가 연구되었습니다. 단, ATBC 및 CARET 연구에서 흡연자에게 고용량 보충 시 폐암 위험 증가가 확인되어, 흡연자의 고용량 보충은 금기입니다.",
    dosage: {
      standard: "3~6mg/일 (식이 권장량)",
      therapeutic: "15~25mg/일 (비흡연자, 연구 용량)",
      bioavailability:
        "지용성으로 지방 함유 식사와 함께 섭취 시 흡수율 증가. 식품에서의 전환 효율은 12:1 (베타카로틴 12μg = 레티놀 1μg)",
      form: "소프트젤, 캡슐, 혼합 카로티노이드 제품",
      notes:
        "단독 고용량보다 혼합 카로티노이드(알파카로틴, 루테인 등) 복합 제품 권장. 천연 식품 섭취가 보충제보다 안전",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "카로틴혈증 (피부 황변, 무해하며 중단 시 회복)",
        "위장 불편",
        "관절통 (드물게)",
      ],
      contraindications: [
        "현재 흡연자 (폐암 위험 증가 - ATBC, CARET 연구 결과)",
        "과거 흡연자 (최근 금연, 폐암 위험 잔존 가능)",
        "석면 노출자",
        "과도한 알코올 섭취자",
      ],
      drugInteractions: [
        {
          drug: "오를리스탯 (지방흡수억제제)",
          severity: "moderate",
          description:
            "지용성 베타카로틴의 흡수를 30% 이상 감소시킴. 시간 간격을 두고 복용 권장",
        },
        {
          drug: "콜레스티라민, 콜레스티폴",
          severity: "moderate",
          description:
            "담즙산 결합으로 베타카로틴 흡수 저하. 4시간 이상 간격 복용",
        },
        {
          drug: "레티노이드 (이소트레티노인 등)",
          severity: "moderate",
          description:
            "비타민 A 과잉 독성 위험 증가. 병용 시 비타민 A 수치 모니터링 필요",
        },
      ],
      pregnancySafety: "식품 수준은 안전하고 필수적. 고용량 보충제(25mg/일 이상)는 기형 유발 우려로 금기",
      maxDuration: "비흡연자의 경우 15mg/일 이하 장기 복용 가능. 흡연자는 보충제 금기",
    },
    keywords: [
      "당근",
      "비타민A",
      "카로티노이드",
      "항산화",
      "면역",
      "폐암",
      "흡연자금기",
    ],
  },

  // 10. Vitamin D (비타민 D)
  {
    id: "vitamin-d",
    name: "비타민 D",
    nameEn: "Vitamin D",
    aliases: [
      "비타민 D3",
      "콜레칼시페롤",
      "Cholecalciferol",
      "Calcitriol",
      "25-Hydroxyvitamin D",
    ],
    source: "햇빛(자외선 B), 연어, 고등어, 달걀노른자, 표고버섯",
    category: "vitamin",
    description:
      "지용성 비타민이자 스테로이드 호르몬 전구체로, 비타민 D 수용체(VDR)를 통해 세포 증식 억제, 분화 유도, 세포자멸사 촉진, 혈관신생 억제 효과를 나타냅니다. 역학 연구에서 혈중 25(OH)D 수치와 대장암, 유방암, 전립선암 위험의 역상관관계가 일관되게 보고되고 있으며, VITAL 연구 등 대규모 임상시험이 진행되었습니다.",
    dosage: {
      standard: "1,000~2,000 IU/일 (25~50μg)",
      therapeutic: "4,000~10,000 IU/일 (혈중 수치 기반 조절)",
      bioavailability:
        "지방 함유 식사와 함께 복용 시 흡수율 50% 향상. D3(콜레칼시페롤)가 D2(에르고칼시페롤)보다 혈중 수치 상승에 더 효과적",
      form: "소프트젤, 드롭, 정제, D3 + K2 복합 제품",
      notes:
        "목표 혈중 25(OH)D 농도: 40~60ng/mL (암 예방 연구 기준). 비타민 K2 병용으로 칼슘 대사 최적화",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "고칼슘혈증 (과량 투여 시)",
        "오심",
        "변비",
        "신장결석 (칼슘 과잉 병용 시)",
        "피로 (역설적, 드물게)",
      ],
      contraindications: [
        "고칼슘혈증 환자",
        "사르코이드증 및 육아종 질환 (칼슘 대사 이상)",
        "신장결석 재발 환자 (상대적 금기)",
        "부갑상선 기능 항진증",
      ],
      drugInteractions: [
        {
          drug: "티아지드 이뇨제",
          severity: "major",
          description:
            "칼슘 재흡수 증가와 비타민 D의 칼슘 흡수 촉진이 중복되어 고칼슘혈증 위험",
        },
        {
          drug: "디곡신",
          severity: "major",
          description:
            "비타민 D 유발 고칼슘혈증이 디곡신 독성을 증강. 칼슘 수치 모니터링 필수",
        },
        {
          drug: "스테로이드 (프레드니손 등)",
          severity: "moderate",
          description:
            "코르티코스테로이드가 비타민 D 대사를 촉진하여 효과 감소. 용량 증가 필요할 수 있음",
        },
        {
          drug: "오를리스탯",
          severity: "moderate",
          description:
            "지방 흡수 억제로 비타민 D 흡수 저하. 복용 시간 분리 또는 용량 조절",
        },
      ],
      pregnancySafety: "600~2,000 IU/일은 임신 중 안전하고 권장됨. 4,000 IU/일까지 안전성 확인. 10,000 IU/일 초과 금기",
      maxDuration: "4,000 IU/일 이하 장기 복용 안전 (상한 섭취량). 고용량 시 정기적 혈중 수치 및 칼슘 검사 필요",
    },
    keywords: [
      "비타민D",
      "VDR",
      "칼슘",
      "대장암",
      "유방암",
      "면역",
      "햇빛",
    ],
  },

  // 11. Selenium (셀레늄)
  {
    id: "selenium",
    name: "셀레늄",
    nameEn: "Selenium",
    aliases: ["셀렌", "Se", "아셀렌산나트륨", "셀레노메티오닌"],
    source: "브라질너트, 참치, 정어리, 소고기, 달걀, 해바라기씨",
    category: "mineral",
    description:
      "필수 미량 미네랄로, 글루타치온 과산화효소(GPx), 티오레독신 환원효소 등 25종의 셀레노단백질의 핵심 구성 성분입니다. DNA 손상 복구, 산화 스트레스 방어, 면역 기능 강화, 갑상선 호르몬 대사에 관여합니다. SELECT 연구에서 전립선암 예방 효과가 확인되지 않았으나, 셀레늄 부족 상태에서의 보충은 암 위험 감소와 관련됩니다.",
    dosage: {
      standard: "55~100μg/일",
      therapeutic: "200~400μg/일 (임상 연구 용량)",
      bioavailability:
        "유기 형태(셀레노메티오닌)가 무기 형태(아셀렌산나트륨)보다 흡수율 높음(약 90% vs 50%). 비타민 E와 시너지 효과",
      form: "정제, 캡슐, 셀레노메티오닌, 셀레늄 효모, 아셀렌산나트륨",
      notes:
        "셀레노메티오닌 형태 권장. 브라질너트 1~2알로 하루 권장량 충족 가능",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "마늘 냄새 호흡 (과량 시)",
        "탈모",
        "손톱 변형",
        "피로",
        "신경병증 (만성 과량 시)",
        "오심",
      ],
      contraindications: [
        "만성 셀레늄 과다 섭취자",
        "피부암(비흑색종) 병력 (SU.VI.MAX 연구 기반 주의)",
      ],
      drugInteractions: [
        {
          drug: "시스플라틴 등 백금계 항암제",
          severity: "moderate",
          description:
            "셀레늄이 시스플라틴의 산화 스트레스 기전에 영향. 항암 효과 감소 또는 부작용 경감 양면 가능",
        },
        {
          drug: "스타틴",
          severity: "minor",
          description:
            "셀레늄과 스타틴 병용 시 HDL 상승 효과 감소 보고",
        },
        {
          drug: "면역억제제",
          severity: "minor",
          description:
            "셀레늄의 면역 자극 효과가 면역억제제와 상충할 수 있음",
        },
      ],
      pregnancySafety: "60μg/일은 임신 중 권장. 상한섭취량 400μg/일 초과 금기",
      maxDuration: "200μg/일 이하 장기 복용 가능. 400μg/일은 상한섭취량으로 초과 시 셀레늄 중독 위험",
    },
    keywords: [
      "미량미네랄",
      "글루타치온",
      "GPx",
      "항산화",
      "브라질너트",
      "전립선암",
      "갑상선",
    ],
  },

  // 12. Zinc (아연)
  {
    id: "zinc",
    name: "아연",
    nameEn: "Zinc",
    aliases: ["Zn", "아연 피콜리네이트", "아연 글루콘산", "Zinc picolinate"],
    source: "굴, 소고기, 호박씨, 캐슈넛, 렌틸콩, 닭고기",
    category: "mineral",
    description:
      "300종 이상의 효소 반응에 관여하는 필수 미네랄로, DNA 합성 및 복구, 세포 분열, 면역 기능, 세포자멸사 조절에 핵심적입니다. p53 종양 억제 단백질의 구조 유지에 필수적이며, 아연 결핍은 산화적 DNA 손상 증가, 면역 기능 저하, 암 감수성 증가와 관련됩니다. 전립선, 식도, 두경부암에서 특히 연구가 활발합니다.",
    dosage: {
      standard: "8~11mg/일 (성인 권장량)",
      therapeutic: "15~30mg/일 (면역 강화 목적)",
      bioavailability:
        "아연 피콜리네이트, 비스글리시네이트 형태가 흡수율 높음. 피틴산(곡물), 칼슘이 흡수 방해. 공복 복용 시 흡수율 증가하나 위장 장애 가능",
      form: "정제, 캡슐, 로젠지, 아연 피콜리네이트, 아연 비스글리시네이트, 아연 시트레이트",
      notes:
        "장기 복용(15mg/일 이상) 시 구리 보충 필수(구리 1~2mg/일). 구리 대 아연 비율 1:10~1:15 유지",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "오심 (공복 복용 시)",
        "구리 결핍 (장기 고용량 시)",
        "금속 맛",
        "두통",
        "설사",
      ],
      contraindications: [
        "구리 결핍 환자 (아연이 구리 흡수 방해)",
        "만성 신장 질환 (축적 위험)",
      ],
      drugInteractions: [
        {
          drug: "퀴놀론계/테트라사이클린계 항생제",
          severity: "major",
          description:
            "아연이 항생제와 킬레이트를 형성하여 흡수 저하. 최소 2시간 간격 복용 필수",
        },
        {
          drug: "페니실라민",
          severity: "major",
          description:
            "아연이 페니실라민 흡수를 크게 감소시킴. 최소 2시간 간격 복용",
        },
        {
          drug: "이뇨제 (티아지드)",
          severity: "moderate",
          description:
            "티아지드 이뇨제가 아연 배출을 60% 증가시킬 수 있음. 아연 보충 고려",
        },
      ],
      pregnancySafety: "11~12mg/일은 임신 중 권장. 상한섭취량 40mg/일 초과 금기",
      maxDuration: "40mg/일 이하(상한섭취량) 장기 복용 가능하나, 구리 보충 필수. 정기적 혈중 구리 수치 검사 권장",
    },
    keywords: [
      "미네랄",
      "면역",
      "p53",
      "DNA복구",
      "굴",
      "전립선암",
      "구리",
    ],
  },

  // 13. Omega-3 (오메가-3)
  {
    id: "omega-3",
    name: "오메가-3",
    nameEn: "Omega-3 Fatty Acids",
    aliases: [
      "EPA",
      "DHA",
      "에이코사펜타엔산",
      "도코사헥사엔산",
      "Fish oil",
      "어유",
    ],
    source: "연어, 고등어, 정어리, 멸치, 아마씨, 호두, 조류유(DHA)",
    category: "fatty_acid",
    description:
      "EPA(에이코사펜타엔산)와 DHA(도코사헥사엔산)를 포함하는 필수 지방산으로, 항염증 매개체(레졸빈, 프로텍틴)의 전구체입니다. COX-2 억제, NF-kB 경로 조절, 세포막 유동성 변화를 통한 수용체 신호 조절 등의 기전으로 대장암, 유방암, 전립선암에서 항암 효과가 연구되고 있습니다.",
    dosage: {
      standard: "1,000~2,000mg/일 (EPA+DHA 합계)",
      therapeutic: "2,000~4,000mg/일 (항염증 용량)",
      bioavailability:
        "트리글리세리드(TG) 형태가 에틸에스터(EE) 형태보다 흡수율 70% 높음. 지방 함유 식사와 함께 복용 시 흡수 3배 증가",
      form: "소프트젤, 액상, 트리글리세리드형 어유, rTG형, 크릴오일, 조류유(비건)",
      notes:
        "EPA:DHA 비율은 목적에 따라 조절. 항염증 목적 시 EPA 비중 높은 제품 선택. IFOS 인증 제품 권장",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "생선 뒷맛/트림",
        "위장 불편",
        "설사 (고용량 시)",
        "비출혈 (드물게)",
      ],
      contraindications: [
        "생선/갑각류 알레르기 (어유 제품)",
        "수술 1~2주 전 (출혈 시간 연장 가능)",
      ],
      drugInteractions: [
        {
          drug: "와파린 및 항응고제",
          severity: "moderate",
          description:
            "출혈 시간 연장 가능. 4g/일 이상에서 임상적 유의미. INR 모니터링 권장",
        },
        {
          drug: "항고혈압제",
          severity: "minor",
          description:
            "오메가-3의 약한 혈압 강하 효과로 상가 작용 가능. 혈압 모니터링 권장",
        },
        {
          drug: "오를리스탯",
          severity: "minor",
          description:
            "지방 흡수 억제로 오메가-3 흡수 감소 가능. 시간 간격을 두고 복용",
        },
      ],
      pregnancySafety: "DHA 200~300mg/일은 태아 뇌 발달에 필수적이며 적극 권장. 수은 함량 낮은 정제 어유 선택",
      maxDuration: "장기 복용 안전. 5g/일(EPA+DHA) 이하에서 장기 안전성 확인 (EFSA 기준)",
    },
    keywords: [
      "EPA",
      "DHA",
      "어유",
      "항염증",
      "레졸빈",
      "대장암",
      "세포막",
    ],
  },

  // 14. Beta-Glucan (베타글루칸)
  {
    id: "beta-glucan",
    name: "베타글루칸",
    nameEn: "Beta-Glucan",
    aliases: [
      "β-글루칸",
      "β-1,3/1,6-glucan",
      "렌티난",
      "Lentinan",
      "PSK",
    ],
    source: "표고버섯, 잎새버섯(마이타케), 효모(Saccharomyces cerevisiae), 귀리, 보리",
    category: "mushroom",
    description:
      "β-1,3/1,6-결합 다당류로, 선천면역계의 강력한 생물학적 반응 조절제(BRM)입니다. 대식세포, NK세포, 수지상세포의 활성을 촉진하고, Dectin-1 수용체를 통해 면역 반응을 증강합니다. 일본에서 렌티난(표고)과 PSK(구름버섯)는 항암 보조제로 의약품 승인을 받았습니다.",
    dosage: {
      standard: "250~500mg/일",
      therapeutic: "500~1,500mg/일 (면역 강화 목적)",
      bioavailability:
        "경구 흡수가 제한적이나, 장관련 림프조직(GALT)을 통해 면역 활성화. 미립자 형태가 가용성 형태보다 면역 자극 효과 우수",
      form: "캡슐, 정제, 버섯 추출물, 효모 유래 베타글루칸",
      notes:
        "버섯 유래(β-1,3/1,6)와 곡물 유래(β-1,3/1,4)는 구조와 효과가 다름. 면역 목적 시 버섯/효모 유래 선택",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "복부팽만",
        "가스 (곡물 유래 시)",
        "피부 발진 (드물게, 버섯 알레르기)",
      ],
      contraindications: [
        "버섯 알레르기 (버섯 유래 제품)",
        "효모 알레르기 (효모 유래 제품)",
        "장기 이식 환자 (면역 자극으로 거부 반응 우려)",
      ],
      drugInteractions: [
        {
          drug: "면역억제제 (시클로스포린, 타크로리무스 등)",
          severity: "major",
          description:
            "면역 자극 효과가 면역억제제 효과를 상쇄할 수 있음. 장기 이식 환자에서 병용 금기",
        },
        {
          drug: "항응고제",
          severity: "minor",
          description:
            "일부 버섯 베타글루칸이 약한 항혈소판 작용 보고. 임상적 유의성 낮음",
        },
      ],
      pregnancySafety: "식품 수준은 안전. 보충제 용량의 안전성 데이터 제한적",
      maxDuration: "장기 복용 안전성 보고 있음. 500mg/일 이하로 장기 복용 가능",
    },
    keywords: [
      "버섯",
      "면역조절",
      "NK세포",
      "대식세포",
      "렌티난",
      "Dectin-1",
      "BRM",
    ],
  },

  // 15. Reishi (영지버섯)
  {
    id: "reishi",
    name: "영지버섯",
    nameEn: "Reishi Mushroom",
    aliases: [
      "영지",
      "불로초",
      "Ganoderma lucidum",
      "Lingzhi",
      "만년버섯",
    ],
    source: "영지버섯 (Ganoderma lucidum) 자실체 및 포자",
    category: "mushroom",
    description:
      "동양 전통의학에서 '불로초'로 불리는 약용버섯으로, 가노데릭산(트리테르페노이드)과 다당류(베타글루칸)가 주요 활성 성분입니다. 면역 조절(Th1/Th2 균형), NF-kB 억제, 세포자멸사 유도, 혈관신생 억제, 항산화 효과가 보고되었습니다. 특히 암 환자의 면역 기능 개선 및 삶의 질 향상에 대한 임상 근거가 축적되고 있습니다.",
    dosage: {
      standard: "1.5~9g/일 (건조 자실체 기준) 또는 추출물 1,000~3,000mg/일",
      therapeutic: "추출물 3,000~5,400mg/일 (임상시험 용량)",
      bioavailability:
        "다당류는 열수 추출, 트리테르페노이드는 알코올 추출이 효과적. 이중추출(열수+알코올) 제품이 전체 활성 성분 함유",
      form: "건조 분말, 열수 추출물, 이중추출 제품, 포자 파쇄 분말",
      notes:
        "포자벽을 파쇄한 제품이 활성 성분 흡수에 유리. 쓴맛이 강할수록 트리테르페노이드 함량이 높음",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "위장 장애",
        "피부 건조/가려움",
        "비출혈",
        "간독성 (드물게, 분말 형태 장기 복용 시)",
        "어지러움",
      ],
      contraindications: [
        "수술 2주 전 (항혈소판 작용)",
        "출혈 장애 환자",
        "자가면역 질환 환자",
        "장기 이식 환자",
        "간 질환 환자 (분말 형태 주의)",
      ],
      drugInteractions: [
        {
          drug: "항응고제/항혈소판제",
          severity: "major",
          description:
            "가노데릭산의 항혈소판 작용으로 출혈 위험 증가. 수술 전 2주간 중단",
        },
        {
          drug: "면역억제제",
          severity: "major",
          description:
            "면역 조절 작용이 면역억제제 효과와 상충. 장기 이식 환자 병용 금기",
        },
        {
          drug: "항고혈압제",
          severity: "moderate",
          description:
            "혈압 강하 효과 증강 가능. 혈압 모니터링 필요",
        },
      ],
      pregnancySafety: "임신 및 수유 중 안전성 데이터 불충분. 권장하지 않음",
      maxDuration: "6개월 이내 사용 권장. 장기 사용 시 간 기능 검사 필요 (드물게 간독성 보고)",
    },
    keywords: [
      "영지",
      "가노데릭산",
      "면역조절",
      "베타글루칸",
      "트리테르펜",
      "항암보조",
    ],
  },

  // 16. Chaga (차가버섯)
  {
    id: "chaga",
    name: "차가버섯",
    nameEn: "Chaga Mushroom",
    aliases: [
      "차가",
      "자작나무버섯",
      "Inonotus obliquus",
      "Birch mushroom",
      "Clinker polypore",
    ],
    source: "차가버섯 (Inonotus obliquus) - 자작나무 기생균핵",
    category: "mushroom",
    description:
      "자작나무에 기생하는 약용버섯으로, 베툴린산(betulinic acid), 멜라닌, 다당류, SOD(초산화물불균등화효소)를 풍부하게 함유합니다. 베툴린산은 암세포 선택적 세포자멸사를 유도하며, 흑색종, 뇌종양 등에서 연구가 진행 중입니다. 강력한 항산화 활성(ORAC 값 최고 수준)과 면역 조절 효과가 보고되었습니다.",
    dosage: {
      standard: "1~3g/일 (건조 분말) 또는 추출물 500~1,500mg/일",
      therapeutic: "추출물 1,500~3,000mg/일",
      bioavailability:
        "베툴린산은 지용성, 다당류는 수용성이므로 이중추출 제품이 효과적. 열수 추출이 다당류 수율에 중요",
      form: "건조 분말, 차(디코션), 열수추출물, 틴크처, 이중추출 제품",
      notes:
        "야생 수확 차가가 인공 재배보다 베툴린산 함량 높음. 자작나무 기원이 베툴린산 함량에 중요",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "옥살산 과다 (신장결석 위험)",
        "저혈당",
        "위장 장애",
        "출혈 경향 증가",
      ],
      contraindications: [
        "신장결석 환자 또는 병력자 (높은 옥살산 함량)",
        "만성 신장 질환 환자",
        "수술 2주 전",
        "자가면역 질환 환자",
      ],
      drugInteractions: [
        {
          drug: "항응고제/항혈소판제",
          severity: "major",
          description:
            "항혈소판 작용으로 출혈 위험 증가. 병용 시 응고 수치 모니터링 필수",
        },
        {
          drug: "인슐린/경구 혈당강하제",
          severity: "moderate",
          description:
            "혈당 강하 효과 증강으로 저혈당 위험. 혈당 모니터링 필요",
        },
        {
          drug: "면역억제제",
          severity: "moderate",
          description:
            "면역 자극 효과가 면역억제제와 상충 가능",
        },
      ],
      pregnancySafety: "안전성 데이터 없음. 임신 및 수유 중 사용 금지",
      maxDuration: "장기 안전성 데이터 제한적. 3개월 이내 사용 후 휴식기 권장. 옥살산 축적 모니터링 필요",
    },
    keywords: [
      "자작나무",
      "베툴린산",
      "항산화",
      "ORAC",
      "멜라닌",
      "면역",
      "옥살산",
    ],
  },

  // 17. Astragalus (황기)
  {
    id: "astragalus",
    name: "황기",
    nameEn: "Astragalus",
    aliases: [
      "황기",
      "Astragalus membranaceus",
      "Huang Qi",
      "밀크베치",
      "Astragalus propinquus",
    ],
    source: "황기 (Astragalus membranaceus) 뿌리",
    category: "herb",
    description:
      "한방에서 기(氣)를 보하는 대표 약재로, 아스트라갈로사이드 IV(사포닌)와 다당류가 주요 활성 성분입니다. 텔로머라아제 활성화(시클로아스트라게놀), NK세포 및 T세포 활성 증강, 인터페론 생산 촉진 등 면역 증강 효과가 우수합니다. 중국에서는 항암 화학요법의 보조제로 광범위하게 사용됩니다.",
    dosage: {
      standard: "건조 뿌리 9~30g/일 (달임) 또는 표준화 추출물 500~1,000mg/일",
      therapeutic: "추출물 2,000~4,000mg/일 (항암 보조)",
      bioavailability:
        "아스트라갈로사이드 IV의 경구 생체이용률 약 2.2%. 달임 형태가 전통적으로 가장 효과적",
      form: "건조 뿌리(달임), 추출물 캡슐, 정제, 주사제(중국 병원 사용)",
      notes:
        "황기 단독보다 복합 한약 처방에서 더 효과적. 항암치료 전후 면역 회복 목적으로 사용",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "복부팽만",
        "설사 (고용량 시)",
        "혈압 변동",
        "피부 발진 (드물게)",
      ],
      contraindications: [
        "자가면역 질환 환자 (면역 자극 우려)",
        "장기 이식 환자",
        "급성 감염 시기 (기존 한의학적 금기)",
      ],
      drugInteractions: [
        {
          drug: "면역억제제 (시클로스포린, 코르티코스테로이드 등)",
          severity: "major",
          description:
            "면역 증강 작용이 면역억제 효과를 상쇄할 수 있음. 장기 이식 환자에서 병용 금기",
        },
        {
          drug: "리튬",
          severity: "moderate",
          description:
            "황기의 이뇨 효과가 리튬 배출에 영향을 줄 수 있음. 리튬 수치 모니터링 필요",
        },
        {
          drug: "항응고제",
          severity: "minor",
          description:
            "약한 항혈소판 작용 보고. 고용량 병용 시 주의",
        },
      ],
      pregnancySafety: "전통적으로 임신 중 사용되어 왔으나, 면역 자극 작용으로 현대 의학에서는 권장하지 않음",
      maxDuration: "장기 복용 안전성 우수 (전통 한의학 기반). 3개월 복용 후 1~2주 휴식기 권장",
    },
    keywords: [
      "한방",
      "면역증강",
      "텔로머라아제",
      "NK세포",
      "아스트라갈로사이드",
      "기보충",
      "항암보조",
    ],
  },

  // 18. Licorice Root (감초)
  {
    id: "licorice-root",
    name: "감초",
    nameEn: "Licorice Root",
    aliases: [
      "글리시리진",
      "Glycyrrhiza glabra",
      "Glycyrrhizin",
      "DGL",
      "Licorice",
    ],
    source: "감초 (Glycyrrhiza glabra, Glycyrrhiza uralensis) 뿌리",
    category: "herb",
    description:
      "한방에서 '국로(國老)'로 불리며 다른 약재의 조화를 돕는 감초의 주요 성분인 글리시리진과 글라브리딘은 항암 활성을 나타냅니다. Akt/mTOR 경로 억제, 세포자멸사 유도, 에스트로겐 수용체 조절, 항혈관신생 효과가 보고되었습니다. 리코칼콘 A는 유방암, 전립선암 세포에서 강력한 세포독성을 보입니다.",
    dosage: {
      standard: "건조 뿌리 1~5g/일 또는 DGL 추출물 380~760mg/일",
      therapeutic: "글리시리진으로 100~200mg/일 (단기간)",
      bioavailability:
        "글리시리진은 장내 세균에 의해 글리시레틴산으로 전환되어 활성. DGL(탈글리시리진 감초)은 글리시리진 제거 제품",
      form: "건조 뿌리, DGL 정제, 추출물 캡슐, 차(디코션)",
      notes:
        "장기 복용 시 반드시 DGL(탈글리시리진) 제품 선택. 글리시리진 함유 제품은 6주 이내 단기 사용",
    },
    safety: {
      generalSafety: "warning",
      sideEffects: [
        "고혈압 (글리시리진의 의사알도스테론증)",
        "저칼륨혈증",
        "부종",
        "두통",
        "근력 저하",
        "부정맥 (심한 저칼륨 시)",
      ],
      contraindications: [
        "고혈압 환자",
        "심부전 환자",
        "신장 질환 환자",
        "저칼륨혈증 환자",
        "에스트로겐 민감성 암 환자",
        "간경화 환자",
      ],
      drugInteractions: [
        {
          drug: "디곡신",
          severity: "major",
          description:
            "감초에 의한 저칼륨혈증이 디곡신 독성을 심각하게 증강. 절대 병용 금기",
        },
        {
          drug: "이뇨제 (특히 루프이뇨제, 티아지드)",
          severity: "major",
          description:
            "칼륨 손실 상승 작용으로 심각한 저칼륨혈증 위험",
        },
        {
          drug: "코르티코스테로이드",
          severity: "major",
          description:
            "감초가 코르티솔 대사를 억제하여 스테로이드 효과 증강 및 부작용 증가",
        },
        {
          drug: "항고혈압제",
          severity: "moderate",
          description:
            "감초의 나트륨·수분 저류 작용이 혈압 강하 효과를 상쇄",
        },
        {
          drug: "와파린",
          severity: "moderate",
          description:
            "글리시리진이 와파린 대사에 영향. INR 변동 가능",
        },
      ],
      pregnancySafety: "임신 중 금기. 글리시리진이 태반의 11β-HSD2 억제로 태아 코르티솔 노출 증가. 조산 및 저체중아 위험",
      maxDuration: "글리시리진 함유 제품: 4~6주 이내. DGL 제품: 장기 복용 가능",
    },
    keywords: [
      "한방",
      "글리시리진",
      "항염증",
      "에스트로겐",
      "리코칼콘",
      "DGL",
      "저칼륨",
    ],
  },

  // 19. Rhodiola (홍경천)
  {
    id: "rhodiola",
    name: "홍경천",
    nameEn: "Rhodiola",
    aliases: [
      "로디올라",
      "Rhodiola rosea",
      "황금뿌리",
      "Golden root",
      "Arctic root",
    ],
    source: "홍경천 (Rhodiola rosea) 뿌리 및 근경",
    category: "herb",
    description:
      "대표적인 적응원(adaptogen) 약용식물로, 로사빈과 살리드로사이드가 주요 활성 성분입니다. 항피로, 스트레스 적응력 강화, HIF-1α 억제를 통한 혈관신생 차단, mTOR 경로 조절, 세포자멸사 유도 효과가 보고되었습니다. 항암 치료 중 피로 개선 및 삶의 질 향상에 대한 임상 근거가 있습니다.",
    dosage: {
      standard: "200~400mg/일 (로사빈 3%, 살리드로사이드 1% 표준화)",
      therapeutic: "400~680mg/일",
      bioavailability:
        "살리드로사이드의 경구 생체이용률 약 32%. 오전 또는 오후 초반 복용 권장 (야간 불면 방지)",
      form: "캡슐, 정제, 표준화 추출물(SHR-5), 틴크처",
      notes:
        "오전 공복 또는 식전 복용 권장. 오후 늦게 복용 시 수면 방해 가능. 로사빈 3% 이상 표준화 제품 선택",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "불면 (오후 복용 시)",
        "초조감",
        "어지러움",
        "구강 건조",
        "두통 (드물게)",
      ],
      contraindications: [
        "양극성 장애 환자 (조증 유발 가능)",
        "불안 장애 환자 (고용량 시 악화 가능)",
        "자가면역 질환 환자",
      ],
      drugInteractions: [
        {
          drug: "항우울제 (SSRI, SNRI)",
          severity: "moderate",
          description:
            "세로토닌 활성 증강으로 세로토닌 증후군 위험 가능. 저용량부터 시작하고 모니터링",
        },
        {
          drug: "면역억제제",
          severity: "moderate",
          description:
            "면역 조절 작용이 면역억제 효과와 상충 가능",
        },
        {
          drug: "항불안제/수면제",
          severity: "minor",
          description:
            "로디올라의 활성화 효과가 진정제 효과를 상쇄할 수 있음",
        },
      ],
      pregnancySafety: "안전성 데이터 불충분. 임신 및 수유 중 권장하지 않음",
      maxDuration: "12주간 연속 복용 후 2주 휴식기 권장 (적응원 순환 원칙)",
    },
    keywords: [
      "적응원",
      "항피로",
      "로사빈",
      "살리드로사이드",
      "HIF-1α",
      "스트레스",
      "삶의질",
    ],
  },

  // 20. Melatonin (멜라토닌)
  {
    id: "melatonin",
    name: "멜라토닌",
    nameEn: "Melatonin",
    aliases: [
      "N-아세틸-5-메톡시트립타민",
      "N-Acetyl-5-methoxytryptamine",
      "수면 호르몬",
    ],
    source: "송과체(뇌)에서 내인성 분비. 체리, 호두, 올리브 등에 미량 함유",
    category: "other",
    description:
      "송과체에서 분비되는 신경호르몬으로, 일주기 리듬 조절 외에 강력한 항산화 및 항암 작용이 주목받고 있습니다. MT1/MT2 수용체를 통한 신호전달, 항에스트로겐 작용, 혈관신생 억제, 텔로머라아제 억제, 면역 조절 효과가 보고되었습니다. 유방암, 대장암, 전립선암에서 항암제와의 병용으로 치료 효과 증강 및 부작용 감소가 임상시험에서 확인되었습니다.",
    dosage: {
      standard: "0.5~5mg/일 (수면 목적)",
      therapeutic: "10~20mg/일 (항암 보조, 임상시험 용량)",
      bioavailability:
        "경구 생체이용률 약 15%. 간 초회통과 효과로 낮음. 설하정이 경구정보다 빠른 효과. 서방정은 야간 혈중 농도 유지",
      form: "정제, 설하정, 서방형 정제, 액상",
      notes:
        "취침 30~60분 전 복용. 항암 보조 목적 시 고용량(20mg)은 취침 전 1회 복용. 빛 노출을 줄여 내인성 분비 촉진",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "주간 졸음",
        "두통",
        "어지러움",
        "오심",
        "생생한 꿈/악몽",
        "일시적 우울감",
      ],
      contraindications: [
        "자가면역 질환 환자 (면역 자극 가능)",
        "간질 환자 (발작 역치 변화 가능)",
        "우울증 환자 (증상 악화 가능)",
        "장기 이식 환자 (면역억제제와 상충)",
      ],
      drugInteractions: [
        {
          drug: "면역억제제",
          severity: "major",
          description:
            "멜라토닌의 면역 자극 효과가 면역억제 효과를 상쇄. 장기 이식 환자에서 주의",
        },
        {
          drug: "항응고제 (와파린)",
          severity: "moderate",
          description:
            "멜라토닌이 응고 인자에 영향을 줄 수 있음. INR 모니터링 권장",
        },
        {
          drug: "플루복사민 (SSRI)",
          severity: "moderate",
          description:
            "CYP1A2 억제로 멜라토닌 혈중 농도 12~17배 상승. 병용 시 용량 대폭 감량 필요",
        },
        {
          drug: "진정제/수면제 (벤조디아제핀 등)",
          severity: "moderate",
          description:
            "진정 효과 상가 작용. 과도한 졸음 및 인지 기능 저하 위험",
        },
        {
          drug: "항당뇨제",
          severity: "minor",
          description:
            "멜라토닌이 인슐린 분비 및 감수성에 영향. 혈당 모니터링 권장",
        },
      ],
      pregnancySafety: "임신 중 안전성 데이터 불충분. 생식 호르몬에 영향을 줄 수 있어 권장하지 않음",
      maxDuration: "5mg/일 이하 장기 복용 가능. 고용량(10~20mg)은 의료진 감독 하에 사용",
    },
    keywords: [
      "수면",
      "송과체",
      "일주기리듬",
      "항에스트로겐",
      "항산화",
      "유방암",
      "면역조절",
    ],
  },

  // 21. Modified Citrus Pectin (변형시트러스펙틴)
  {
    id: "modified-citrus-pectin",
    name: "변형시트러스펙틴",
    nameEn: "Modified Citrus Pectin",
    aliases: ["MCP", "PectaSol", "변형감귤펙틴", "저분자 시트러스 펙틴"],
    source: "감귤류 껍질 (Citrus) - 효소/pH 처리로 저분자화",
    category: "other",
    description:
      "감귤 펙틴을 pH 및 온도 처리하여 저분자화한 것으로, 갈렉틴-3(Galectin-3) 억제제로 작용합니다. 갈렉틴-3는 암세포의 전이, 혈관신생, 면역 회피에 관여하는 핵심 단백질이며, MCP는 이를 차단하여 전이 억제, 면역 감시 회복, 중금속 킬레이션 효과를 나타냅니다. 전립선암에서 PSA 감소 등 임상 근거가 축적되고 있습니다.",
    dosage: {
      standard: "5~15g/일 (분말)",
      therapeutic: "15~20g/일 (분할 복용)",
      bioavailability:
        "일반 펙틴은 분자량이 커서 흡수 불가하나, MCP는 저분자화(3~15kDa)되어 장에서 흡수 가능. PectaSol-C 제품이 가장 많이 연구됨",
      form: "분말, 캡슐, PectaSol-C",
      notes:
        "물이나 주스에 타서 식간(식전 30분 또는 식후 2시간)에 복용. 다른 약물과 30분 이상 간격 두기",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "복부팽만",
        "가스",
        "경미한 소화 불편",
        "묽은 변 (초기)",
      ],
      contraindications: [
        "감귤류 알레르기",
        "장 폐쇄 환자",
      ],
      drugInteractions: [
        {
          drug: "경구 약물 전반",
          severity: "minor",
          description:
            "펙틴이 다른 약물의 흡수를 지연시킬 수 있음. 다른 약물과 최소 30분~1시간 간격 복용",
        },
        {
          drug: "항생제 (테트라사이클린 등)",
          severity: "moderate",
          description:
            "펙틴이 항생제 흡수를 감소시킬 수 있음. 2시간 이상 간격 복용 권장",
        },
      ],
      pregnancySafety: "안전성 데이터 불충분. 임신 및 수유 중 권장하지 않음",
      maxDuration: "장기 복용 안전성 보고. 12개월 이상 사용 사례 있음",
    },
    keywords: [
      "갈렉틴-3",
      "전이억제",
      "펙틴",
      "킬레이션",
      "PSA",
      "전립선암",
      "중금속",
    ],
  },

  // 22. Artemisinin (아르테미시닌)
  {
    id: "artemisinin",
    name: "아르테미시닌",
    nameEn: "Artemisinin",
    aliases: [
      "청호소",
      "Qinghaosu",
      "아르테수네이트",
      "Artesunate",
      "디하이드로아르테미시닌",
      "DHA",
    ],
    source: "개똥쑥 (Artemisia annua, 청호) - 2015 노벨 의학상 수상 성분",
    category: "terpene",
    description:
      "세스퀴테르펜 락톤으로, 말라리아 치료제로 노벨상을 수상한 성분입니다. 암세포가 정상세포보다 철분을 많이 축적하는 점을 이용하여, 철분과 반응하여 활성산소를 생성하고 선택적으로 암세포를 사멸시킵니다. 페로프토시스(ferroptosis) 유도, 혈관신생 억제, Wnt/β-catenin 경로 조절 효과가 보고되었습니다.",
    dosage: {
      standard: "200~400mg/일 (아르테미시닌)",
      therapeutic: "아르테수네이트 100~200mg/일 (항암 연구 용량, 의료진 감독 필수)",
      bioavailability:
        "경구 생체이용률 약 32% (아르테미시닌). 디하이드로아르테미시닌(DHA)이 주요 활성 대사체. 자가유도 대사로 반복 투여 시 효과 감소",
      form: "캡슐, 정제, 아르테수네이트(수용성 유도체), 개똥쑥 추출물",
      notes:
        "철분 보충제와 함께 복용 시 항암 효과 증강 보고 (철분 로딩 전략). 간헐적 투여(2주 복용/1주 휴식)가 자가유도 대사 회피에 효과적",
    },
    safety: {
      generalSafety: "warning",
      sideEffects: [
        "오심",
        "구토",
        "복통",
        "어지러움",
        "이명",
        "간 효소 상승",
        "빈혈 (장기 사용 시)",
        "서맥 (드물게)",
      ],
      contraindications: [
        "임산부 (첫 삼분기 기형 유발 가능)",
        "중증 간 질환 환자",
        "QT 연장 환자",
        "G6PD 결핍 환자 (용혈 위험)",
      ],
      drugInteractions: [
        {
          drug: "CYP2B6/CYP3A4 기질 약물",
          severity: "major",
          description:
            "아르테미시닌이 해당 효소를 유도하여 병용 약물 대사 촉진. 항암제, 면역억제제 등 효과 감소 가능",
        },
        {
          drug: "QT 연장 약물 (항부정맥제 등)",
          severity: "major",
          description:
            "QT 간격 연장 위험 증가. 심전도 모니터링 필수",
        },
        {
          drug: "철분 보충제",
          severity: "moderate",
          description:
            "의도적 병용 시 활성산소 생성 증강 (항암 전략). 비의도적 병용 시 정상세포 손상 우려. 의료진 감독 하에만 사용",
        },
      ],
      pregnancySafety: "첫 삼분기 절대 금기 (동물 실험에서 기형 유발). 임신 전 기간 사용 자제 권장",
      maxDuration: "연속 사용 2주 이내 권장 (자가유도 대사). 간헐적 투여: 2주 복용/1주 휴식 패턴",
    },
    keywords: [
      "개똥쑥",
      "페로프토시스",
      "철분",
      "활성산소",
      "말라리아",
      "아르테수네이트",
      "혈관신생",
    ],
  },

  // 23. Apigenin (아피게닌)
  {
    id: "apigenin",
    name: "아피게닌",
    nameEn: "Apigenin",
    aliases: [
      "4',5,7-Trihydroxyflavone",
      "카모마일 플라보노이드",
      "아피게닌-7-글루코사이드",
    ],
    source: "카모마일, 파슬리, 셀러리, 양파, 자몽, 오렌지",
    category: "flavonoid",
    description:
      "식이 플라보노이드 중 가장 낮은 독성과 넓은 항암 스펙트럼을 가진 성분입니다. CD38 억제를 통한 NAD+ 수치 상승, CK2 키나아제 억제, 세포주기 G2/M 정지, VEGF 억제를 통한 혈관신생 차단 효과가 보고되었습니다. 유방암, 폐암, 대장암, 전립선암 등에서 항암제 감작 효과가 전임상 연구로 확인되었습니다.",
    dosage: {
      standard: "50~100mg/일",
      therapeutic: "100~500mg/일",
      bioavailability:
        "경구 생체이용률 낮음. 장내 세균에 의해 대사되어 활성 대사체 생성. 카모마일 차 1잔에 약 3~5mg 함유",
      form: "캡슐, 카모마일 추출물, 순수 아피게닌 보충제",
      notes:
        "순수 아피게닌 보충제가 카모마일 차보다 훨씬 고용량 가능. 취침 전 복용 시 수면 개선 효과도 기대",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "졸음 (GABA 수용체 조절 작용)",
        "근이완 (경미)",
        "위장 불편 (드물게)",
      ],
      contraindications: [
        "카모마일/국화과 알레르기",
        "수술 전 (약한 진정 작용)",
      ],
      drugInteractions: [
        {
          drug: "벤조디아제핀계 약물",
          severity: "moderate",
          description:
            "아피게닌의 GABA 수용체 조절 작용으로 진정 효과 증강 가능",
        },
        {
          drug: "CYP2C9 기질 약물",
          severity: "moderate",
          description:
            "아피게닌이 CYP2C9를 억제하여 와파린, 이부프로펜 등의 혈중 농도 상승 가능",
        },
        {
          drug: "타목시펜",
          severity: "minor",
          description:
            "전임상에서 타목시펜 감작 효과 보고. 임상적 유의성은 추가 연구 필요",
        },
      ],
      pregnancySafety: "식품 수준은 안전. 보충제 용량의 안전성 데이터 불충분. 권장하지 않음",
      maxDuration: "장기 복용 안전성 데이터 제한적이나, 식이 섭취 수준에서는 안전. 보충제는 3개월 이내 권장",
    },
    keywords: [
      "카모마일",
      "플라보노이드",
      "CD38",
      "NAD+",
      "CK2",
      "GABA",
      "항혈관신생",
    ],
  },

  // 24. Ellagic Acid (엘라그산)
  {
    id: "ellagic-acid",
    name: "엘라그산",
    nameEn: "Ellagic Acid",
    aliases: [
      "엘라지탄닌",
      "Ellagitannin",
      "우롤리틴",
      "Urolithin A",
      "석류 폴리페놀",
    ],
    source: "석류, 딸기, 라즈베리, 블랙베리, 호두, 오크통 숙성 와인",
    category: "polyphenol",
    description:
      "엘라지탄닌에서 유래하는 폴리페놀로, 장내 세균에 의해 우롤리틴(Urolithin) A, B로 전환되어 활성을 나타냅니다. NF-kB 억제, VEGF 경로 차단, 세포주기 정지, DNA 메틸화 조절 등 후성유전학적 항암 효과가 보고되었습니다. 우롤리틴 A는 미토파지(mitophagy) 촉진을 통한 미토콘드리아 기능 개선 효과로도 주목받고 있습니다.",
    dosage: {
      standard: "150~500mg/일 (엘라그산 또는 석류 추출물)",
      therapeutic: "500~1,000mg/일",
      bioavailability:
        "엘라그산 자체의 생체이용률은 낮으나, 장내 세균에 의해 우롤리틴으로 전환. 우롤리틴 생성능은 개인별 장내 미생물 구성에 따라 차이가 큼",
      form: "석류 추출물 캡슐, 엘라그산 정제, 우롤리틴 A 보충제, 라즈베리 추출물",
      notes:
        "우롤리틴 생성능이 낮은 사람은 우롤리틴 A 직접 보충제(Mitopure 등) 고려. 석류 주스 240mL = 약 100~150mg 엘라그산",
    },
    safety: {
      generalSafety: "safe",
      sideEffects: [
        "위장 불편 (드물게)",
        "설사 (고용량 시)",
        "알레르기 반응 (드물게)",
      ],
      contraindications: [
        "석류/베리류 알레르기",
        "수술 전 (약한 항혈소판 작용)",
      ],
      drugInteractions: [
        {
          drug: "CYP3A4 기질 약물 (스타틴, 칼슘채널차단제 등)",
          severity: "moderate",
          description:
            "석류 추출물이 CYP3A4를 억제하여 해당 약물의 혈중 농도 상승 가능. 자몽과 유사한 상호작용",
        },
        {
          drug: "항고혈압제 (ACE 억제제)",
          severity: "minor",
          description:
            "석류의 ACE 억제 활성으로 혈압 강하 효과 증강 가능",
        },
        {
          drug: "항응고제",
          severity: "minor",
          description:
            "약한 항혈소판 작용 보고. 임상적 유의성 낮으나 고용량 시 주의",
        },
      ],
      pregnancySafety: "식품 수준은 안전. 보충제 용량의 안전성 데이터 제한적",
      maxDuration: "장기 복용 안전성 양호. 12개월간 안전성 보고 있음",
    },
    keywords: [
      "석류",
      "우롤리틴",
      "미토파지",
      "폴리페놀",
      "NF-kB",
      "후성유전학",
      "베리",
    ],
  },

  // 25. Baicalein (바이칼레인)
  {
    id: "baicalein",
    name: "바이칼레인",
    nameEn: "Baicalein",
    aliases: [
      "바이칼린",
      "Baicalin",
      "황금 추출물",
      "5,6,7-Trihydroxyflavone",
      "Scutellaria extract",
    ],
    source: "황금 (Scutellaria baicalensis) 뿌리",
    category: "flavonoid",
    description:
      "한약재 황금의 주요 플라보노이드로, 바이칼린(배당체)과 바이칼레인(비당체) 형태로 존재합니다. 12/15-리폭시게나아제(12/15-LOX) 억제, 세포주기 S기 정지, 미토콘드리아 경로를 통한 세포자멸사 유도, HIF-1α 억제, Wnt/β-catenin 경로 차단 효과가 보고되었습니다. 간암, 폐암, 유방암, 백혈병에서 활발한 전임상 연구가 진행 중입니다.",
    dosage: {
      standard: "250~500mg/일 (황금 추출물, 바이칼린 85% 이상 표준화)",
      therapeutic: "500~2,000mg/일",
      bioavailability:
        "바이칼린은 장내 세균(β-글루쿠로니다아제)에 의해 바이칼레인으로 전환 후 흡수. 바이칼레인의 생체이용률이 바이칼린보다 높음",
      form: "캡슐, 황금 추출물, 한약 달임, 표준화 바이칼린 제품",
      notes:
        "한방에서는 복합 처방의 일부로 사용. 단독 사용 시 위장 장애 가능하므로 식후 복용 권장",
    },
    safety: {
      generalSafety: "caution",
      sideEffects: [
        "위장 장애 (오심, 설사)",
        "간 효소 상승 (고용량, 드물게)",
        "폐독성 (매우 드물게, 특이체질 반응)",
        "피부 발진",
      ],
      contraindications: [
        "간 질환 환자 (고용량 시 간독성 보고)",
        "폐 질환 환자 (특이체질 폐독성 보고)",
        "비장/위가 허한 체질 (한의학적 금기, 한랭 성질)",
      ],
      drugInteractions: [
        {
          drug: "CYP1A2/CYP2C9 기질 약물",
          severity: "moderate",
          description:
            "바이칼레인이 해당 효소를 억제하여 카페인, 와파린, 디클로페낙 등의 대사 지연",
        },
        {
          drug: "시클로포스파미드 등 알킬화 항암제",
          severity: "moderate",
          description:
            "전임상에서 화학요법 감작 효과 보고. 임상 의미는 추가 연구 필요하며 의료진 상담 필수",
        },
        {
          drug: "항응고제",
          severity: "minor",
          description:
            "약한 항혈소판 작용 보고. 고용량 병용 시 출혈 위험 모니터링 권장",
        },
      ],
      pregnancySafety: "임신 중 안전성 데이터 불충분. 한의학에서 한랭 성질로 임신 중 사용을 자제하는 경향",
      maxDuration: "3개월 이내 사용 권장. 장기 사용 시 간 기능 검사 권장",
    },
    keywords: [
      "황금",
      "한방",
      "리폭시게나아제",
      "HIF-1α",
      "플라보노이드",
      "간암",
      "Wnt",
    ],
  },
];
