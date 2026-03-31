import { MechanismCompoundRelation } from "../types";

export const relationships: MechanismCompoundRelation[] = [
  // ============================================================
  // CURCUMIN (커큐민) — 10 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 Bcl-2 발현을 하향조절하고 Bax를 상향조절하여 미토콘드리아 의존적 세포사멸 경로를 활성화합니다. Caspase-3, -8, -9의 활성화를 촉진하며, Survivin 발현을 억제하여 암세포의 세포사멸 회피를 차단합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["Bcl-2", "Bax", "Caspase-3", "Caspase-9", "Survivin", "Cytochrome c"],
    keyPaperPMIDs: ["17569211", "22407299"],
    relevanceScore: 78,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 VEGF 발현을 전사 수준에서 억제하며, HIF-1α의 안정화를 방해하여 저산소 환경에서의 혈관신생 유도를 차단합니다. Angiopoietin-2 발현도 하향조절합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "HIF-1α", "Angiopoietin-2", "VEGFR-2"],
    keyPaperPMIDs: ["18202017", "21517892"],
    relevanceScore: 62,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 COX-2와 iNOS 발현을 억제하여 PGE2 및 NO 생성을 감소시킵니다. IL-6, IL-1β, TNF-α 등 염증성 사이토카인 분비를 억제하며, STAT3 인산화를 차단합니다. 다수의 메타분석에서 항염 효과가 확인되었습니다.",
    evidenceLevel: "meta_analysis",
    molecularTargets: ["COX-2", "iNOS", "IL-6", "TNF-α", "STAT3", "IL-1β"],
    keyPaperPMIDs: ["20434961", "26007179"],
    relevanceScore: 92,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 IKKβ 활성을 직접 억제하여 IκBα의 인산화 및 분해를 방지합니다. 이를 통해 NF-κB의 핵 전위가 차단되며, NF-κB 의존적 항세포사멸 유전자 및 염증 매개체 발현이 감소합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NF-κB p65", "IKKβ", "IκBα", "p50"],
    keyPaperPMIDs: ["15489888", "22044805"],
    relevanceScore: 85,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 MMP-2 및 MMP-9의 발현과 활성을 억제하여 세포외기질 분해를 방지합니다. EMT 과정에서 Snail, Slug 전사인자 발현을 억제하고 E-cadherin 발현을 회복시켜 상피 표현형을 유지합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MMP-2", "MMP-9", "E-cadherin", "Snail", "Slug", "N-cadherin"],
    keyPaperPMIDs: ["23072773", "25422102"],
    relevanceScore: 58,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 EGFR 자가인산화를 억제하고 RAS/RAF/MEK/ERK 신호전달 경로를 차단합니다. PI3K/AKT/mTOR 경로 억제를 통해 세포 증식과 생존 신호를 동시에 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["EGFR", "ERK1/2", "AKT", "mTOR", "Cyclin D1"],
    keyPaperPMIDs: ["19237584", "22407299"],
    relevanceScore: 60,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "curcumin",
    action: "modulate",
    actionDetail:
      "커큐민은 이중적 작용을 가집니다. 정상세포에서는 Nrf2/ARE 경로를 활성화하여 항산화 효소(SOD, Catalase, GPx)를 유도하지만, 암세포에서는 ROS 수준을 높여 산화적 손상을 통한 세포사멸을 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Nrf2", "HO-1", "SOD", "Catalase", "ROS"],
    keyPaperPMIDs: ["20388102", "25575824"],
    relevanceScore: 55,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 종양 미세환경에서 Treg 세포의 분화를 억제하고 CD8+ T세포의 세포독성 기능을 회복시킵니다. PD-L1 발현을 하향조절하여 면역 관문 억제에 기여합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["PD-L1", "CD8+ T cell", "Treg", "IFN-γ"],
    keyPaperPMIDs: ["28698768", "30081789"],
    relevanceScore: 50,
  },
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "curcumin",
    action: "modulate",
    actionDetail:
      "커큐민은 DNMT1 활성을 억제하여 종양억제유전자 프로모터의 과메틸화를 역전시킵니다. HDAC 억제 활성도 보유하며, miR-21 발현을 하향조절하여 PTEN 기능을 회복시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["DNMT1", "HDAC", "miR-21", "PTEN", "p16"],
    keyPaperPMIDs: ["21455268", "25068651"],
    relevanceScore: 42,
  },
  {
    mechanismId: "metabolism-reprogramming",
    compoundId: "curcumin",
    action: "inhibit",
    actionDetail:
      "커큐민은 HIF-1α를 억제하여 GLUT1, HK2 등 해당과정 효소 발현을 감소시킵니다. AMPK를 활성화하여 mTOR 의존적 동화작용을 억제하고 암세포의 와버그 효과를 약화시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["HIF-1α", "GLUT1", "HK2", "AMPK", "mTOR"],
    keyPaperPMIDs: ["26498185", "28093498"],
    relevanceScore: 38,
  },

  // ============================================================
  // EGCG (에피갈로카테킨 갈레이트) — 10 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "egcg",
    action: "modulate",
    actionDetail:
      "EGCG는 강력한 항산화제로 ROS를 직접 소거하고 Nrf2 경로를 활성화하여 Phase II 해독 효소를 유도합니다. 그러나 고농도에서는 자가산화를 통해 H₂O₂를 생성하여 암세포에 선택적 산화 스트레스를 유발합니다. 다수의 메타분석에서 산화 스트레스 바이오마커 개선이 확인되었습니다.",
    evidenceLevel: "meta_analysis",
    molecularTargets: ["Nrf2", "SOD", "GPx", "ROS", "8-OHdG"],
    keyPaperPMIDs: ["22138375", "25079073"],
    relevanceScore: 90,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 Bcl-2 family 단백질의 균형을 변화시켜 Bax/Bcl-2 비율을 증가시킵니다. TRAIL 수용체 DR4/DR5 발현을 상향조절하고, Caspase cascade를 활성화하여 외인성 및 내인성 세포사멸 경로를 모두 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Bax", "DR4", "DR5", "Caspase-3", "Caspase-8"],
    keyPaperPMIDs: ["17569211", "21802914"],
    relevanceScore: 60,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 EGFR에 직접 결합하여 자가인산화를 억제하고 하위 RAS/MAPK 신호전달을 차단합니다. PI3K/AKT 경로를 억제하며, Cyclin D1 발현 감소를 통해 G1 세포주기 정지를 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["EGFR", "PI3K", "AKT", "ERK1/2", "Cyclin D1", "p21"],
    keyPaperPMIDs: ["15870560", "22002516"],
    relevanceScore: 58,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 VEGF 발현을 억제하고 VEGFR-2의 인산화를 직접 차단합니다. HIF-1α 단백질 합성을 저해하여 저산소 유도 혈관신생을 방지하며, 내피세포의 증식, 이동, 관형성을 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "VEGFR-2", "HIF-1α", "FGF", "MMP-2"],
    keyPaperPMIDs: ["12432091", "19276385"],
    relevanceScore: 55,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 IKK 복합체 활성을 억제하여 NF-κB의 핵 전위를 방지합니다. TNF-α 유도 NF-κB 활성화를 효과적으로 차단하며, NF-κB 의존적 항세포사멸 유전자 발현을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB", "IKK", "IκBα", "TNF-α"],
    keyPaperPMIDs: ["14633673", "20578187"],
    relevanceScore: 55,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 MMP-2, MMP-9의 효소 활성을 직접 억제하고, uPA/uPAR 시스템을 하향조절합니다. EMT 마커인 Vimentin, N-cadherin 발현을 감소시키고 E-cadherin을 회복시켜 침윤 능력을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MMP-2", "MMP-9", "uPA", "E-cadherin", "Vimentin"],
    keyPaperPMIDs: ["15670823", "22983121"],
    relevanceScore: 52,
  },
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "egcg",
    action: "modulate",
    actionDetail:
      "EGCG는 DNMT1 및 DNMT3a를 직접 억제하여 종양억제유전자(p16, RAR-β, MGMT)의 재메틸화를 유도합니다. HDAC 활성도 억제하여 히스톤 아세틸화 수준을 증가시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["DNMT1", "DNMT3a", "HDAC", "p16", "RAR-β"],
    keyPaperPMIDs: ["12840228", "17352055"],
    relevanceScore: 42,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 COX-2 발현을 전사 수준에서 억제하고 PGE2 생성을 감소시킵니다. IL-8, MCP-1 등 케모카인 발현을 억제하여 면역세포의 종양 내 침윤 패턴을 조절합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["COX-2", "PGE2", "IL-8", "MCP-1", "TNF-α"],
    keyPaperPMIDs: ["16377355", "23558189"],
    relevanceScore: 72,
  },
  {
    mechanismId: "p53-mutation",
    compoundId: "egcg",
    action: "modulate",
    actionDetail:
      "EGCG는 야생형 p53의 안정화를 촉진하고 MDM2 매개 분해를 억제합니다. p53 의존적 p21 발현을 유도하여 세포주기 정지를 촉진하며, 변이형 p53의 기능 회복 가능성도 보고되었습니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["p53", "MDM2", "p21", "GADD45"],
    keyPaperPMIDs: ["18577556", "22422510"],
    relevanceScore: 35,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "egcg",
    action: "inhibit",
    actionDetail:
      "EGCG는 IDO(인돌아민 2,3-디옥시게나제) 발현을 억제하여 트립토판 고갈을 통한 T세포 억제를 방지합니다. NK 세포의 활성을 증강시키고, MDSC(골수유래 억제세포)의 축적을 감소시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["IDO", "NK cell", "MDSC", "IFN-γ"],
    keyPaperPMIDs: ["24566534", "28966482"],
    relevanceScore: 35,
  },

  // ============================================================
  // RESVERATROL (레스베라트롤) — 9 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 p53 활성화를 통해 Bax 발현을 유도하고, Survivin 및 XIAP 발현을 억제하여 카스파제 의존적 세포사멸을 촉진합니다. 미토콘드리아 막전위 감소를 유도하여 Cytochrome c 방출을 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["p53", "Bax", "Survivin", "XIAP", "Caspase-3", "Cytochrome c"],
    keyPaperPMIDs: ["18094431", "22001745"],
    relevanceScore: 60,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 COX-1/2 활성을 직접 억제하고, iNOS 발현을 하향조절합니다. SIRT1 활성화를 통해 NF-κB의 아세틸화를 감소시켜 염증 유전자 전사를 억제합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["COX-1", "COX-2", "iNOS", "SIRT1", "IL-6"],
    keyPaperPMIDs: ["14645234", "24499072"],
    relevanceScore: 75,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 SIRT1을 활성화하여 NF-κB p65 서브유닛의 Lys310 탈아세틸화를 유도합니다. 이를 통해 NF-κB의 전사 활성이 감소하며, IKK 활성 억제를 통한 고전적 경로도 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["SIRT1", "NF-κB p65", "IKK", "Acetyl-p65"],
    keyPaperPMIDs: ["14645234", "21238609"],
    relevanceScore: 58,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 VEGF 발현을 억제하고 HIF-1α의 전사 활성을 감소시킵니다. 내피세포의 관형성과 이동을 저해하며, thrombospondin-1 발현을 증가시켜 항혈관신생 효과를 나타냅니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "HIF-1α", "VEGFR-2", "Thrombospondin-1"],
    keyPaperPMIDs: ["17786384", "22197643"],
    relevanceScore: 55,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "resveratrol",
    action: "modulate",
    actionDetail:
      "레스베라트롤은 SIRT1/SIRT3 활성화를 통해 미토콘드리아 기능을 개선하고 SOD2 발현을 유도합니다. Nrf2 핵 전위를 촉진하여 항산화 반응 요소(ARE) 의존적 유전자 발현을 유도합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["SIRT1", "SIRT3", "Nrf2", "SOD2", "GPx"],
    keyPaperPMIDs: ["22038230", "25669932"],
    relevanceScore: 72,
  },
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "resveratrol",
    action: "modulate",
    actionDetail:
      "레스베라트롤은 SIRT1 활성화를 통해 히스톤 탈아세틸화를 조절하며, DNMT3b 발현을 억제합니다. 특정 종양억제유전자의 프로모터 탈메틸화를 유도하고, miR-663 발현을 조절하여 TGF-β1 신호를 변경합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["SIRT1", "DNMT3b", "miR-663", "H3K9ac", "H4K16ac"],
    keyPaperPMIDs: ["21242339", "24048709"],
    relevanceScore: 40,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 PI3K/AKT/mTOR 경로를 억제하고 AMPK를 활성화하여 세포 성장 신호를 차단합니다. Cyclin D1, Cyclin E 발현을 감소시키고 p27 발현을 증가시켜 G1/S 세포주기 정지를 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["PI3K", "AKT", "mTOR", "AMPK", "Cyclin D1", "p27"],
    keyPaperPMIDs: ["15254037", "20160038"],
    relevanceScore: 52,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 MMP-9 발현을 AP-1 및 NF-κB 의존적 경로 억제를 통해 감소시킵니다. Twist, Snail 발현을 하향조절하여 EMT를 억제하고, 암세포의 이동 및 침윤 능력을 감소시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["MMP-9", "Twist", "Snail", "E-cadherin", "Fibronectin"],
    keyPaperPMIDs: ["22516946", "24895398"],
    relevanceScore: 38,
  },
  {
    mechanismId: "metabolism-reprogramming",
    compoundId: "resveratrol",
    action: "inhibit",
    actionDetail:
      "레스베라트롤은 AMPK 활성화를 통해 mTOR 의존적 단백질 합성을 억제하고, SIRT1 활성화로 미토콘드리아 생합성을 촉진합니다. 해당과정 핵심 효소인 PKM2의 활성을 조절하여 와버그 효과를 약화시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["AMPK", "SIRT1", "PKM2", "GLUT1", "LDH-A"],
    keyPaperPMIDs: ["22327741", "26474561"],
    relevanceScore: 35,
  },

  // ============================================================
  // QUERCETIN (퀘르세틴) — 8 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 DR5(TRAIL 수용체) 발현을 상향조절하여 TRAIL 매개 외인성 세포사멸을 증강시킵니다. Bcl-2 인산화를 촉진하여 항세포사멸 기능을 억제하고, Caspase-3 활성화를 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["DR5", "Bcl-2", "Caspase-3", "TRAIL", "PARP"],
    keyPaperPMIDs: ["22531131", "24389730"],
    relevanceScore: 55,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 EGFR 및 HER2 티로신 키나아제 활성을 직접 억제합니다. PI3K/AKT 경로를 차단하며, CDK2, CDK4 활성을 억제하고 p21, p27 발현을 유도하여 세포주기 정지를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["EGFR", "HER2", "PI3K", "AKT", "CDK2", "p21"],
    keyPaperPMIDs: ["17622257", "25972067"],
    relevanceScore: 52,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "quercetin",
    action: "modulate",
    actionDetail:
      "퀘르세틴은 카테콜 구조를 통해 ROS를 직접 소거하며, Nrf2 경로를 활성화하여 HO-1, NQO1, SOD 발현을 유도합니다. 산화적 DNA 손상 바이오마커(8-OHdG)를 유의하게 감소시킵니다.",
    evidenceLevel: "rct",
    molecularTargets: ["Nrf2", "HO-1", "NQO1", "SOD", "8-OHdG"],
    keyPaperPMIDs: ["20398034", "25027009"],
    relevanceScore: 72,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 LOX(리폭시게나제)와 COX-2를 억제하여 류코트리엔과 프로스타글란딘 생성을 감소시킵니다. NLRP3 인플라마솜 활성화를 억제하고, IL-1β, IL-18 분비를 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["COX-2", "LOX", "NLRP3", "IL-1β", "IL-18"],
    keyPaperPMIDs: ["19682396", "25600174"],
    relevanceScore: 58,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 IKK 복합체에 직접 결합하여 활성을 억제하고, IκBα의 인산화 및 분해를 방지합니다. 다양한 자극(TNF-α, LPS, PMA)에 의한 NF-κB 활성화를 광범위하게 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["IKK", "IκBα", "NF-κB p65", "AP-1"],
    keyPaperPMIDs: ["10590048", "21159664"],
    relevanceScore: 55,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 VEGF 분비를 용량 의존적으로 억제하고, VEGFR-2 자가인산화를 차단합니다. COX-2 억제를 통해 PGE2 매개 혈관신생 촉진도 감소시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["VEGF", "VEGFR-2", "COX-2", "PGE2"],
    keyPaperPMIDs: ["15284043", "21458549"],
    relevanceScore: 38,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "quercetin",
    action: "inhibit",
    actionDetail:
      "퀘르세틴은 Snail 발현을 억제하고 E-cadherin 발현을 회복시켜 EMT를 차단합니다. MMP-2, MMP-9 활성을 억제하며, CXCR4 발현 감소를 통해 SDF-1 유도 세포 이동을 억제합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["Snail", "E-cadherin", "MMP-2", "MMP-9", "CXCR4"],
    keyPaperPMIDs: ["22160170", "26091024"],
    relevanceScore: 35,
  },
  {
    mechanismId: "p53-mutation",
    compoundId: "quercetin",
    action: "modulate",
    actionDetail:
      "퀘르세틴은 야생형 p53 단백질을 안정화시키고 MDM2 매개 유비퀴틴화를 억제합니다. p53 의존적 전사 활성을 증강시켜 p21, PUMA 발현을 유도합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["p53", "MDM2", "p21", "PUMA"],
    keyPaperPMIDs: ["18088199", "23291285"],
    relevanceScore: 32,
  },

  // ============================================================
  // BERBERINE (베르베린) — 8 connections
  // ============================================================
  {
    mechanismId: "sustained-proliferation",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 AMPK를 강력하게 활성화하여 mTOR/S6K1 신호전달을 억제합니다. Cyclin D1, CDK4 발현을 하향조절하고, MAPK/ERK 경로를 억제하여 세포 증식을 효과적으로 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["AMPK", "mTOR", "S6K1", "Cyclin D1", "ERK"],
    keyPaperPMIDs: ["21169145", "25917128"],
    relevanceScore: 60,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 미토콘드리아 막전위를 감소시키고 Cytochrome c 방출을 촉진합니다. Caspase-3, -9를 활성화하고, 동시에 Bcl-2/Bcl-xL 발현을 하향조절하여 다양한 암세포주에서 세포사멸을 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Bcl-xL", "Caspase-3", "Caspase-9", "Cytochrome c"],
    keyPaperPMIDs: ["20564485", "24755262"],
    relevanceScore: 55,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 IKKα/β의 인산화를 억제하여 NF-κB 경로를 차단합니다. AMPK 활성화를 통한 간접적 NF-κB 억제 기전도 보유하며, 염증성 사이토카인 발현을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["IKKα", "IKKβ", "NF-κB", "AMPK", "COX-2"],
    keyPaperPMIDs: ["21637792", "26620888"],
    relevanceScore: 55,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 JAK/STAT3 경로를 억제하여 IL-6 매개 염증 신호를 차단합니다. 장내 미생물 조성을 개선하여 LPS 유도 전신 염증을 감소시키고, COX-2/PGE2 축을 억제합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["STAT3", "JAK2", "IL-6", "COX-2", "LPS/TLR4"],
    keyPaperPMIDs: ["22522797", "28111361"],
    relevanceScore: 72,
  },
  {
    mechanismId: "metabolism-reprogramming",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 미토콘드리아 복합체 I을 억제하여 세포 내 AMP/ATP 비율을 증가시키고 AMPK를 활성화합니다. 이를 통해 지방산 합성을 억제하고, 해당과정 의존적 암세포의 에너지 생산을 교란합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Complex I", "AMPK", "ACC", "FASN", "HK2"],
    keyPaperPMIDs: ["18675236", "24613129"],
    relevanceScore: 58,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "berberine",
    action: "inhibit",
    actionDetail:
      "베르베린은 MMP-1, MMP-2, MMP-9 발현을 억제하고, EMT 과정에서 ZEB1, Twist 전사인자 발현을 하향조절합니다. 세포접착분자 변화를 조절하여 암세포의 침윤과 이동을 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MMP-1", "MMP-2", "MMP-9", "ZEB1", "Twist"],
    keyPaperPMIDs: ["22580054", "26300371"],
    relevanceScore: 50,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "berberine",
    action: "modulate",
    actionDetail:
      "베르베린은 미토콘드리아 전자전달계를 교란하여 암세포에서 ROS 생성을 증가시키는 한편, 정상세포에서는 Nrf2 활성화를 통해 항산화 방어를 강화합니다. 이러한 이중 작용이 선택적 항암 효과에 기여합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["ROS", "Nrf2", "SOD", "Complex I", "GPx"],
    keyPaperPMIDs: ["23823508", "27164780"],
    relevanceScore: 40,
  },
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "berberine",
    action: "modulate",
    actionDetail:
      "베르베린은 DNMT1/DNMT3a 발현을 하향조절하여 종양억제유전자의 프로모터 탈메틸화를 유도합니다. HDAC 억제 활성도 보고되었으며, miR-21 발현 억제를 통해 PTEN 기능을 회복시킵니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["DNMT1", "DNMT3a", "HDAC", "miR-21", "PTEN"],
    keyPaperPMIDs: ["25690761", "28125096"],
    relevanceScore: 35,
  },

  // ============================================================
  // SULFORAPHANE (설포라판) — 8 connections
  // ============================================================
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "sulforaphane",
    action: "modulate",
    actionDetail:
      "설포라판은 HDAC 활성을 강력하게 억제하여 히스톤 H3/H4의 아세틸화를 증가시킵니다. p21, Bax 등 종양억제유전자 프로모터의 히스톤 아세틸화를 촉진하며, DNMT 발현도 하향조절합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["HDAC1", "HDAC2", "HDAC3", "H3Ac", "H4Ac", "p21"],
    keyPaperPMIDs: ["15068981", "21506889"],
    relevanceScore: 75,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "sulforaphane",
    action: "modulate",
    actionDetail:
      "설포라판은 Keap1-Nrf2 상호작용을 방해하여 Nrf2의 핵 전위를 강력하게 유도합니다. Phase II 해독 효소(GST, NQO1, HO-1)의 발현을 크게 증가시켜 세포의 항산화 및 해독 능력을 강화합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["Nrf2", "Keap1", "GST", "NQO1", "HO-1"],
    keyPaperPMIDs: ["12094621", "22446748"],
    relevanceScore: 82,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "sulforaphane",
    action: "inhibit",
    actionDetail:
      "설포라판은 Bcl-2 family 단백질 발현을 조절하고, Caspase-3 활성화를 통한 세포사멸을 유도합니다. Survivin 발현을 억제하며, ROS 의존적 경로를 통한 미토콘드리아 세포사멸도 활성화합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Bax", "Caspase-3", "Survivin", "ROS"],
    keyPaperPMIDs: ["16103425", "19546150"],
    relevanceScore: 55,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "sulforaphane",
    action: "inhibit",
    actionDetail:
      "설포라판은 HDAC 억제를 통해 p21 발현을 강력하게 유도하여 G2/M 세포주기 정지를 촉진합니다. PI3K/AKT/mTOR 경로를 억제하고, 자가포식(autophagy)을 유도하여 세포 생존을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["p21", "PI3K", "AKT", "mTOR", "LC3"],
    keyPaperPMIDs: ["17786389", "24614235"],
    relevanceScore: 52,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "sulforaphane",
    action: "inhibit",
    actionDetail:
      "설포라판은 IKKβ의 활성을 억제하고, NF-κB DNA 결합 활성을 직접 방해합니다. Thioredoxin reductase 억제를 통해 NF-κB 산화환원 조절을 변경하여 전사 활성을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB", "IKKβ", "TrxR", "IκBα"],
    keyPaperPMIDs: ["19428938", "22089375"],
    relevanceScore: 50,
  },
  {
    mechanismId: "dna-repair-deficiency",
    compoundId: "sulforaphane",
    action: "modulate",
    actionDetail:
      "설포라판은 Phase II 효소 유도를 통해 발암물질의 DNA 부가체 형성을 예방합니다. NER(뉴클레오타이드 절제 수복) 관련 유전자 발현을 증가시키고, DNA 손상 반응을 활성화합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["NER", "GST", "ERCC1", "γ-H2AX"],
    keyPaperPMIDs: ["16101037", "20064850"],
    relevanceScore: 65,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "sulforaphane",
    action: "inhibit",
    actionDetail:
      "설포라판은 Nrf2 활성화를 통해 항염증 효과를 발휘합니다. COX-2, iNOS 발현을 억제하고 NLRP3 인플라마솜 조립을 방해하여 IL-1β 성숙과 분비를 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Nrf2", "COX-2", "iNOS", "NLRP3", "IL-1β"],
    keyPaperPMIDs: ["19349093", "25038397"],
    relevanceScore: 55,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "sulforaphane",
    action: "inhibit",
    actionDetail:
      "설포라판은 NK 세포 활성을 증강시키고, 수지상세포의 성숙을 촉진하여 항종양 면역 반응을 강화합니다. PD-L1 발현을 하향조절하는 효과도 전임상 모델에서 보고되었습니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["NK cell", "DC maturation", "PD-L1", "MHC-I"],
    keyPaperPMIDs: ["24043399", "28946837"],
    relevanceScore: 35,
  },

  // ============================================================
  // GINSENOSIDE-RG3 (진세노사이드 Rg3) — 6 connections
  // ============================================================
  {
    mechanismId: "angiogenesis",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 VEGF/VEGFR-2 신호전달을 직접 억제하고, 내피세포의 증식 및 관형성을 차단합니다. HIF-1α 발현을 하향조절하여 종양 내 혈관신생을 효과적으로 억제합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["VEGF", "VEGFR-2", "HIF-1α", "Endothelial cells"],
    keyPaperPMIDs: ["22087616", "24142183"],
    relevanceScore: 70,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 MMP-2, MMP-9 발현을 억제하고, 아쿠아포린 1(AQP1) 발현을 하향조절하여 암세포의 이동성을 감소시킵니다. EMT 과정을 억제하며 전이성 암에서 임상적 효과가 보고되었습니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["MMP-2", "MMP-9", "AQP1", "E-cadherin", "N-cadherin"],
    keyPaperPMIDs: ["18695987", "26541816"],
    relevanceScore: 68,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 Bcl-2/Bax 비율을 감소시키고 미토콘드리아 의존적 세포사멸을 유도합니다. Wnt/β-catenin 경로를 억제하여 Survivin, c-Myc 등 항세포사멸 유전자 발현을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Bax", "β-catenin", "Survivin", "c-Myc"],
    keyPaperPMIDs: ["25484386", "28067259"],
    relevanceScore: 55,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 NK 세포와 CD8+ T세포의 활성을 증강시키고, MDSC(골수유래 억제세포)의 축적을 감소시킵니다. 항PD-1 항체와의 병용에서 시너지 효과가 전임상 모델에서 관찰되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NK cell", "CD8+ T cell", "MDSC", "PD-1"],
    keyPaperPMIDs: ["26062703", "29276013"],
    relevanceScore: 50,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 EGFR/MAPK 경로를 억제하고, PI3K/AKT 신호전달을 차단합니다. 세포주기 관련 단백질 발현을 조절하여 G0/G1 정지를 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["EGFR", "MAPK", "PI3K", "AKT", "Cyclin D1"],
    keyPaperPMIDs: ["23563892", "27350555"],
    relevanceScore: 48,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "ginsenoside-rg3",
    action: "inhibit",
    actionDetail:
      "진세노사이드 Rg3는 NF-κB 및 MAPK 경로를 동시에 억제하여 TNF-α, IL-6, IL-1β 등 전염증성 사이토카인 발현을 감소시킵니다. COX-2 발현 억제를 통한 PGE2 생성 감소도 확인되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB", "COX-2", "TNF-α", "IL-6", "IL-1β"],
    keyPaperPMIDs: ["24345823", "27620570"],
    relevanceScore: 50,
  },

  // ============================================================
  // LYCOPENE (리코펜) — 5 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "lycopene",
    action: "inhibit",
    actionDetail:
      "리코펜은 카로티노이드 중 가장 강력한 단일항산소(¹O₂) 소거 능력을 보유합니다. 지질 과산화를 억제하고, Nrf2 경로 활성화를 통해 항산화 효소 발현을 유도합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["ROS", "Nrf2", "Singlet oxygen", "MDA", "GPx"],
    keyPaperPMIDs: ["12424325", "22437137"],
    relevanceScore: 75,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "lycopene",
    action: "inhibit",
    actionDetail:
      "리코펜은 IGF-1 수준을 감소시키고 IGFBP-3를 증가시켜 IGF-1 매개 세포 증식 신호를 약화시킵니다. Ras/MAPK 경로를 억제하고, Gap junction 통신을 강화하여 접촉 억제를 회복시킵니다.",
    evidenceLevel: "rct",
    molecularTargets: ["IGF-1", "IGFBP-3", "Ras", "Connexin-43", "Cyclin D1"],
    keyPaperPMIDs: ["15113960", "21360099"],
    relevanceScore: 70,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "lycopene",
    action: "inhibit",
    actionDetail:
      "리코펜은 Bax 발현을 상향조절하고 Bcl-2를 하향조절하여 미토콘드리아 막투과성을 증가시킵니다. 전립선암 세포에서 Caspase-3 활성화를 통한 세포사멸 유도가 잘 입증되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bax", "Bcl-2", "Caspase-3", "Cytochrome c"],
    keyPaperPMIDs: ["15113960", "22173188"],
    relevanceScore: 50,
  },
  {
    mechanismId: "dna-repair-deficiency",
    compoundId: "lycopene",
    action: "promote",
    actionDetail:
      "리코펜은 산화적 DNA 손상을 예방하고 DNA 수복 효소의 발현을 지원합니다. Comet assay에서 리코펜 보충 후 DNA 가닥 절단이 유의하게 감소하는 것이 임상시험에서 확인되었습니다.",
    evidenceLevel: "rct",
    molecularTargets: ["8-OHdG", "OGG1", "DNA strand breaks"],
    keyPaperPMIDs: ["11880478", "21118726"],
    relevanceScore: 68,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "lycopene",
    action: "inhibit",
    actionDetail:
      "리코펜은 NF-κB 활성화를 억제하여 IL-6, TNF-α, CRP 등 염증 바이오마커를 감소시킵니다. 전신 염증 수준 감소가 역학 연구 및 개입 연구에서 일관되게 보고되었습니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NF-κB", "IL-6", "TNF-α", "CRP"],
    keyPaperPMIDs: ["16492908", "25266468"],
    relevanceScore: 65,
  },

  // ============================================================
  // BETA-CAROTENE (베타카로틴) — 4 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "beta-carotene",
    action: "modulate",
    actionDetail:
      "베타카로틴은 단일항산소 소거와 지질 라디칼 차단 능력을 보유합니다. 다만 고농도에서는 자가산화되어 프로옥시던트로 작용할 수 있으며, 특히 흡연자에서 폐암 위험을 증가시키는 역설적 효과가 보고되었습니다.",
    evidenceLevel: "rct",
    molecularTargets: ["ROS", "Singlet oxygen", "Lipid peroxidation", "β-carotene cleavage products"],
    keyPaperPMIDs: ["8602180", "9354456"],
    relevanceScore: 70,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "beta-carotene",
    action: "inhibit",
    actionDetail:
      "베타카로틴은 NK 세포 활성을 증강시키고 T림프구의 증식을 촉진합니다. 항산화 작용을 통해 면역세포의 산화적 손상을 예방하여 면역 감시 기능을 강화합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NK cell", "T lymphocyte", "IL-2", "IFN-γ"],
    keyPaperPMIDs: ["9250123", "12612174"],
    relevanceScore: 62,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "beta-carotene",
    action: "inhibit",
    actionDetail:
      "베타카로틴은 ROS 매개 미토콘드리아 손상을 통해 암세포의 세포사멸을 유도합니다. Caspase-3 활성화와 PARP 절단을 촉진하며, NF-κB 의존적 항세포사멸 유전자 발현을 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Caspase-3", "PARP", "NF-κB", "Bcl-2"],
    keyPaperPMIDs: ["14977878", "20107861"],
    relevanceScore: 45,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "beta-carotene",
    action: "inhibit",
    actionDetail:
      "베타카로틴은 NF-κB 의존적 염증 유전자 전사를 억제하고, IL-6, TNF-α 등 전염증성 사이토카인 분비를 감소시킵니다. 역학 연구에서 혈중 카로티노이드 수준과 염증 바이오마커의 역상관관계가 확인되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB", "IL-6", "TNF-α", "CRP"],
    keyPaperPMIDs: ["17906180", "22171099"],
    relevanceScore: 48,
  },

  // ============================================================
  // VITAMIN-D (비타민 D) — 6 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "vitamin-d",
    action: "inhibit",
    actionDetail:
      "비타민 D(1,25(OH)₂D₃)는 VDR(비타민 D 수용체)을 통해 Bax, Bak 발현을 유도하고 Bcl-2를 하향조절합니다. Caspase 의존적 세포사멸을 촉진하며, 대장암에서의 효과는 메타분석으로 확인되었습니다.",
    evidenceLevel: "meta_analysis",
    molecularTargets: ["VDR", "Bax", "Bak", "Bcl-2", "Caspase-3"],
    keyPaperPMIDs: ["24918120", "25810908"],
    relevanceScore: 88,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "vitamin-d",
    action: "inhibit",
    actionDetail:
      "비타민 D는 VDR 활성화를 통해 p21, p27 발현을 유도하고 CDK 활성을 억제하여 G0/G1 세포주기 정지를 유도합니다. c-Myc 발현을 하향조절하고, 세포 분화를 촉진합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["VDR", "p21", "p27", "c-Myc", "CDK4", "CDK6"],
    keyPaperPMIDs: ["17570362", "21297041"],
    relevanceScore: 78,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "vitamin-d",
    action: "modulate",
    actionDetail:
      "비타민 D는 면역 체계를 광범위하게 조절합니다. 항원제시세포의 기능을 활성화하고, CD8+ T세포의 세포독성을 증강시키는 한편, 과도한 면역반응을 조절하여 항종양 면역과 면역관용 사이의 균형을 유지합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["VDR", "CD8+ T cell", "Cathelicidin", "IL-10", "Th1/Th2"],
    keyPaperPMIDs: ["21527855", "24560622"],
    relevanceScore: 72,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "vitamin-d",
    action: "inhibit",
    actionDetail:
      "비타민 D는 NF-κB 활성을 억제하고, COX-2/PGE2 축을 하향조절합니다. IL-6, TNF-α 생성을 감소시키며, 항염증성 사이토카인 IL-10 발현을 촉진하여 종양 미세환경의 염증을 완화합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NF-κB", "COX-2", "IL-6", "TNF-α", "IL-10"],
    keyPaperPMIDs: ["18844843", "24753374"],
    relevanceScore: 75,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "vitamin-d",
    action: "inhibit",
    actionDetail:
      "비타민 D는 VEGF 발현을 VDR 의존적으로 억제하고, 내피세포의 증식 및 이동을 직접 억제합니다. HIF-1α 매개 혈관신생 신호전달을 하향조절합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "VDR", "HIF-1α", "Endothelial cells"],
    keyPaperPMIDs: ["17569627", "21270887"],
    relevanceScore: 52,
  },
  {
    mechanismId: "p53-mutation",
    compoundId: "vitamin-d",
    action: "modulate",
    actionDetail:
      "비타민 D는 야생형 p53 발현과 기능을 강화하며, p53 표적 유전자의 전사를 촉진합니다. VDR과 p53은 상호 양성 피드백 루프를 형성하여 세포사멸과 세포주기 정지를 시너지적으로 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["p53", "VDR", "p21", "GADD45", "BAX"],
    keyPaperPMIDs: ["23001976", "26515603"],
    relevanceScore: 48,
  },

  // ============================================================
  // SELENIUM (셀레늄) — 5 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "selenium",
    action: "inhibit",
    actionDetail:
      "셀레늄은 셀레노단백질(GPx, TrxR, SeP)의 필수 구성 요소로, 이들 효소를 통해 H₂O₂ 및 유기과산화물을 환원시킵니다. 항산화 방어의 핵심 미네랄로서, 산화적 DNA 손상 예방에 기여합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["GPx", "TrxR", "Selenoprotein P", "H₂O₂"],
    keyPaperPMIDs: ["8901854", "21775560"],
    relevanceScore: 78,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "selenium",
    action: "inhibit",
    actionDetail:
      "셀레늄 화합물(특히 메틸셀레노시스테인)은 Caspase 매개 세포사멸을 활성화하고, 세포 내 ROS 생성을 통해 미토콘드리아 경로를 유도합니다. p53 의존적 Bax 발현 유도가 보고되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Caspase-3", "Bax", "p53", "ROS", "Cytochrome c"],
    keyPaperPMIDs: ["11479233", "17237177"],
    relevanceScore: 52,
  },
  {
    mechanismId: "dna-repair-deficiency",
    compoundId: "selenium",
    action: "promote",
    actionDetail:
      "셀레늄은 DNA 수복 효소인 Ref-1(APE1)의 활성을 촉진하고, p53 활성화를 통해 DNA 손상 반응을 강화합니다. SELECT 시험 등 대규모 RCT에서 DNA 손상 바이오마커 감소가 보고되었습니다.",
    evidenceLevel: "rct",
    molecularTargets: ["APE1/Ref-1", "p53", "BRCA1", "8-OHdG"],
    keyPaperPMIDs: ["8901854", "19066370"],
    relevanceScore: 68,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "selenium",
    action: "inhibit",
    actionDetail:
      "셀레늄은 NK 세포와 세포독성 T세포의 활성을 증강시키고, 사이토카인 생산을 조절합니다. 적정 셀레늄 수준이 면역 감시 기능 유지에 필수적이며, 결핍 시 면역 기능이 저하됩니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NK cell", "CD8+ T cell", "IL-2", "IFN-γ"],
    keyPaperPMIDs: ["12134711", "25462847"],
    relevanceScore: 68,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "selenium",
    action: "inhibit",
    actionDetail:
      "셀레늄은 GPx 활성을 통해 PGG2/PGH2 환원을 촉진하여 프로스타글란딘 합성을 조절합니다. Selenoprotein S 발현을 통해 ER 스트레스 유도 염증을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["GPx", "Selenoprotein S", "PGE2", "NF-κB"],
    keyPaperPMIDs: ["14988439", "22884815"],
    relevanceScore: 52,
  },

  // ============================================================
  // ZINC (아연) — 4 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "zinc",
    action: "modulate",
    actionDetail:
      "아연은 p53의 구조적 안정성에 필수적인 미네랄로, 아연 결핍 시 p53 단백질 접힘이 방해되어 기능이 상실됩니다. 적정 아연 농도에서 Caspase-3 활성화를 통한 세포사멸이 정상적으로 진행됩니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["p53", "Caspase-3", "Zinc finger proteins", "Bax"],
    keyPaperPMIDs: ["15823618", "24413067"],
    relevanceScore: 50,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "zinc",
    action: "inhibit",
    actionDetail:
      "아연은 흉선 기능과 T세포 성숙에 필수적이며, NK 세포의 세포독성 활성을 유지합니다. 아연 결핍은 Th1/Th2 균형을 교란하고, 면역 감시 기능을 약화시켜 암 발생 위험을 증가시킵니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NK cell", "Thymulin", "T cell", "IL-2", "Zinc transporter"],
    keyPaperPMIDs: ["12730441", "20155490"],
    relevanceScore: 65,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "zinc",
    action: "inhibit",
    actionDetail:
      "아연은 Cu/Zn-SOD의 구성 성분으로 초과산화물 소거에 직접 참여합니다. Metallothionein 발현을 유도하여 세포 내 산화환원 완충 능력을 강화하고, NADPH oxidase 활성을 억제합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["Cu/Zn-SOD", "Metallothionein", "NADPH oxidase"],
    keyPaperPMIDs: ["10801944", "20459400"],
    relevanceScore: 68,
  },
  {
    mechanismId: "dna-repair-deficiency",
    compoundId: "zinc",
    action: "promote",
    actionDetail:
      "아연은 DNA 수복 효소인 PARP-1, OGG1의 활성에 필수적인 보조인자입니다. Zinc finger 도메인을 포함하는 다수의 전사인자와 DNA 수복 단백질의 구조적 안정성을 유지합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["PARP-1", "OGG1", "Zinc finger proteins", "p53"],
    keyPaperPMIDs: ["16818662", "22450747"],
    relevanceScore: 52,
  },

  // ============================================================
  // OMEGA-3 (오메가-3) — 5 connections
  // ============================================================
  {
    mechanismId: "chronic-inflammation",
    compoundId: "omega-3",
    action: "inhibit",
    actionDetail:
      "오메가-3 지방산(EPA/DHA)은 아라키돈산과 COX-2/LOX 기질 경쟁을 통해 전염증성 에이코사노이드 생성을 감소시킵니다. Resolvin, Protectin 등 항염증 지질 매개체를 생성하여 염증 해소를 촉진합니다.",
    evidenceLevel: "meta_analysis",
    molecularTargets: ["COX-2", "LOX", "PGE2", "Resolvin", "Protectin D1", "EPA", "DHA"],
    keyPaperPMIDs: ["12480795", "20500789"],
    relevanceScore: 90,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "omega-3",
    action: "inhibit",
    actionDetail:
      "오메가-3는 GPR120 수용체를 활성화하여 TAB1-TAK1 복합체 형성을 방해하고 NF-κB 활성화를 억제합니다. 세포막 지질 뗏목(lipid raft) 구성을 변경하여 TLR4 신호전달도 감소시킵니다.",
    evidenceLevel: "rct",
    molecularTargets: ["GPR120", "NF-κB", "TAK1", "TLR4", "Lipid rafts"],
    keyPaperPMIDs: ["20711192", "23103965"],
    relevanceScore: 72,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "omega-3",
    action: "inhibit",
    actionDetail:
      "오메가-3(특히 DHA)는 세포막 인지질 조성을 변화시켜 지질 뗏목 내 수용체 클러스터링을 교란합니다. Caspase-8 활성화와 미토콘드리아 막 투과성 증가를 통해 암세포의 세포사멸을 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Caspase-8", "Bcl-2", "Lipid rafts", "Fas/FasL"],
    keyPaperPMIDs: ["12716455", "22842122"],
    relevanceScore: 50,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "omega-3",
    action: "inhibit",
    actionDetail:
      "오메가-3는 COX-2 유래 PGE2 감소를 통해 EP 수용체 매개 증식 신호를 약화시킵니다. EGFR 횡활성화를 억제하고, β-catenin 핵 전위를 감소시켜 Wnt 신호 의존적 세포 증식을 억제합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["PGE2", "EP receptor", "EGFR", "β-catenin", "COX-2"],
    keyPaperPMIDs: ["17309383", "23558189"],
    relevanceScore: 65,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "omega-3",
    action: "inhibit",
    actionDetail:
      "오메가-3는 MMP-9 발현을 감소시키고, 세포 표면 접착 분자(ICAM-1, VCAM-1)의 발현을 억제합니다. 혈소판 활성 감소를 통해 순환 종양세포의 전이 과정을 방해합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MMP-9", "ICAM-1", "VCAM-1", "Platelet aggregation"],
    keyPaperPMIDs: ["15570046", "24518042"],
    relevanceScore: 48,
  },

  // ============================================================
  // BETA-GLUCAN (베타글루칸) — 4 connections
  // ============================================================
  {
    mechanismId: "immune-evasion",
    compoundId: "beta-glucan",
    action: "inhibit",
    actionDetail:
      "베타글루칸은 Dectin-1 수용체와 CR3(Complement Receptor 3)를 통해 대식세포, NK 세포, 수지상세포를 직접 활성화합니다. 항종양 면역 반응을 강화하고 종양 관련 대식세포(TAM)를 M1 표현형으로 전환시킵니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["Dectin-1", "CR3", "NK cell", "Macrophage", "TAM"],
    keyPaperPMIDs: ["18048435", "26621199"],
    relevanceScore: 72,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "beta-glucan",
    action: "modulate",
    actionDetail:
      "베타글루칸은 면역 체계를 훈련(trained immunity)시켜 선천면역의 에피제네틱 재프로그래밍을 유도합니다. TNF-α, IL-6 등의 적절한 면역 반응을 촉진하면서도, 과도한 염증을 조절하는 이중 작용을 합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["Dectin-1", "TNF-α", "IL-6", "H3K4me3", "Trained immunity"],
    keyPaperPMIDs: ["22258607", "25609841"],
    relevanceScore: 65,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "beta-glucan",
    action: "inhibit",
    actionDetail:
      "베타글루칸은 면역세포 활성화를 통한 간접적 세포사멸 유도 효과가 있습니다. 활성화된 NK 세포와 대식세포가 분비하는 TNF-α, Perforin, Granzyme B를 통해 암세포의 사멸을 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NK cell", "Perforin", "Granzyme B", "TNF-α"],
    keyPaperPMIDs: ["15630488", "22406323"],
    relevanceScore: 48,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "beta-glucan",
    action: "inhibit",
    actionDetail:
      "베타글루칸은 CR3 의존적 면역세포 활성화를 통해 순환 종양세포에 대한 면역 감시를 강화합니다. 동물 모델에서 폐 전이 결절 수를 유의하게 감소시키는 효과가 보고되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["CR3", "NK cell", "Macrophage", "ICAM-1"],
    keyPaperPMIDs: ["19132725", "23453067"],
    relevanceScore: 45,
  },

  // ============================================================
  // REISHI (영지버섯) — 5 connections
  // ============================================================
  {
    mechanismId: "immune-evasion",
    compoundId: "reishi",
    action: "inhibit",
    actionDetail:
      "영지버섯 다당류(특히 β-1,3/1,6-글루칸)는 Dectin-1, TLR2를 통해 수지상세포를 활성화하고, NK 세포, CD4+/CD8+ T세포의 세포독성을 증강시킵니다. 임상시험에서 면역 기능 개선이 확인되었습니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["Dectin-1", "TLR2", "NK cell", "CD4+ T cell", "CD8+ T cell"],
    keyPaperPMIDs: ["12718382", "19060032"],
    relevanceScore: 72,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "reishi",
    action: "inhibit",
    actionDetail:
      "영지버섯의 트리테르펜(가노데릭산)은 미토콘드리아 경로를 통해 암세포 사멸을 유도합니다. Bcl-2 하향조절, Cytochrome c 방출 촉진, Caspase-3 활성화가 주요 기전입니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Caspase-3", "Cytochrome c", "Ganoderic acid"],
    keyPaperPMIDs: ["16443645", "21061462"],
    relevanceScore: 50,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "reishi",
    action: "inhibit",
    actionDetail:
      "가노데릭산은 VEGF, TGF-β1 발현을 하향조절하여 내피세포의 이동 및 관형성을 억제합니다. MMP 활성 억제를 통해 혈관신생에 필요한 세포외기질 리모델링을 방지합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "TGF-β1", "MMP-9", "Endothelial cells"],
    keyPaperPMIDs: ["16205832", "20645031"],
    relevanceScore: 48,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "reishi",
    action: "inhibit",
    actionDetail:
      "가노데릭산은 IκB 인산화를 억제하여 NF-κB 핵 전위를 방지합니다. NF-κB 의존적 MMP-9, VEGF, Bcl-2 발현을 동시에 감소시켜 항전이, 항혈관신생, 세포사멸 촉진 효과를 나타냅니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["NF-κB", "IκB", "MMP-9", "VEGF", "Bcl-2"],
    keyPaperPMIDs: ["17604146", "22093479"],
    relevanceScore: 40,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "reishi",
    action: "inhibit",
    actionDetail:
      "영지버섯 추출물은 COX-2, iNOS 발현을 억제하고, NO 및 PGE2 생성을 감소시킵니다. 트리테르펜은 히스타민 방출 억제 효과도 보유하여 염증 반응을 다방면으로 조절합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["COX-2", "iNOS", "NO", "PGE2", "Histamine"],
    keyPaperPMIDs: ["12413700", "17383714"],
    relevanceScore: 50,
  },

  // ============================================================
  // CHAGA (차가버섯) — 4 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "chaga",
    action: "inhibit",
    actionDetail:
      "차가버섯은 멜라닌 복합체와 폴리페놀을 풍부하게 함유하여 강력한 ROS 소거 활성을 나타냅니다. SOD 유사 활성과 지질 과산화 억제 효과가 보고되었으며, Nrf2 경로를 활성화합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["ROS", "SOD", "Nrf2", "Melanin complex", "MDA"],
    keyPaperPMIDs: ["18997282", "25069389"],
    relevanceScore: 38,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "chaga",
    action: "inhibit",
    actionDetail:
      "차가버섯의 다당류는 대식세포와 NK 세포를 활성화하여 선천면역을 강화합니다. Th1 사이토카인(IL-12, IFN-γ) 분비를 촉진하여 항종양 면역 반응을 증강시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NK cell", "Macrophage", "IL-12", "IFN-γ", "Th1"],
    keyPaperPMIDs: ["21820502", "27257020"],
    relevanceScore: 48,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "chaga",
    action: "inhibit",
    actionDetail:
      "차가버섯은 iNOS 및 COX-2 발현을 억제하여 NO 및 PGE2 생성을 감소시킵니다. NF-κB 의존적 염증 유전자 전사를 억제하며, 베툴린산의 항염 효과도 기여합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["iNOS", "COX-2", "NF-κB", "NO", "Betulinic acid"],
    keyPaperPMIDs: ["15630179", "23510212"],
    relevanceScore: 48,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "chaga",
    action: "inhibit",
    actionDetail:
      "차가버섯의 베툴린산(Betulinic acid)은 미토콘드리아 막에 직접 작용하여 막투과성 전이공(MPTP)을 개방합니다. 이를 통해 Cytochrome c가 방출되고 Caspase cascade가 활성화되어 세포사멸이 유도됩니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["Betulinic acid", "MPTP", "Cytochrome c", "Caspase-3", "Caspase-9"],
    keyPaperPMIDs: ["18261857", "21996074"],
    relevanceScore: 35,
  },

  // ============================================================
  // ASTRAGALUS (황기) — 5 connections
  // ============================================================
  {
    mechanismId: "immune-evasion",
    compoundId: "astragalus",
    action: "inhibit",
    actionDetail:
      "황기의 아스트라갈로사이드 IV와 다당류는 T세포 증식을 촉진하고 NK 세포 활성을 증강시킵니다. 수지상세포의 성숙과 항원 제시 기능을 강화하며, 면역억제 미세환경을 개선합니다. 암 환자 대상 임상시험에서 면역 기능 개선이 확인되었습니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["NK cell", "T cell", "DC", "Astragaloside IV", "IL-2"],
    keyPaperPMIDs: ["14748848", "24086687"],
    relevanceScore: 68,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "astragalus",
    action: "inhibit",
    actionDetail:
      "아스트라갈로사이드 IV는 Bax/Bcl-2 비율을 증가시키고, Caspase-3 활성화를 유도합니다. PI3K/AKT 경로를 억제하여 항세포사멸 신호를 차단하고, p53 활성화를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bax", "Bcl-2", "Caspase-3", "PI3K", "AKT"],
    keyPaperPMIDs: ["22825629", "26666423"],
    relevanceScore: 48,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "astragalus",
    action: "inhibit",
    actionDetail:
      "황기 다당류는 TLR4/NF-κB 경로 조절을 통해 적절한 면역 반응을 유도하면서 과도한 염증을 억제합니다. TNF-α, IL-6 발현을 조절하고 항염증성 사이토카인 IL-10 분비를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["TLR4", "NF-κB", "TNF-α", "IL-6", "IL-10"],
    keyPaperPMIDs: ["20003833", "24891998"],
    relevanceScore: 50,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "astragalus",
    action: "inhibit",
    actionDetail:
      "아스트라갈로사이드 IV는 Nrf2/HO-1 경로를 활성화하여 항산화 효소 발현을 유도합니다. 미토콘드리아 기능을 보호하고, 텔로머라제 활성을 유지하여 세포 노화를 지연시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Nrf2", "HO-1", "SOD", "Telomerase", "Mitochondria"],
    keyPaperPMIDs: ["18175098", "22306534"],
    relevanceScore: 48,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "astragalus",
    action: "modulate",
    actionDetail:
      "황기는 정상 조직에서는 혈관 형성을 촉진하여 상처 치유를 돕지만, 종양 환경에서는 VEGF 발현을 하향조절하여 비정상적 혈관신생을 억제하는 이중 효과가 보고되었습니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["VEGF", "HIF-1α", "Angiopoietin"],
    keyPaperPMIDs: ["20378211", "25814076"],
    relevanceScore: 32,
  },

  // ============================================================
  // LICORICE-ROOT (감초) — 4 connections
  // ============================================================
  {
    mechanismId: "chronic-inflammation",
    compoundId: "licorice-root",
    action: "inhibit",
    actionDetail:
      "감초의 글리시리진(Glycyrrhizin)은 HMGB1에 직접 결합하여 RAGE/TLR4 매개 염증 신호를 차단합니다. 글라브리딘(Glabridin)은 COX-2 및 LOX를 억제하여 에이코사노이드 생성을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["HMGB1", "RAGE", "TLR4", "COX-2", "LOX"],
    keyPaperPMIDs: ["17112693", "21827733"],
    relevanceScore: 55,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "licorice-root",
    action: "inhibit",
    actionDetail:
      "이소리퀴리티게닌(Isoliquiritigenin)은 IKK 활성을 직접 억제하여 NF-κB 경로를 차단합니다. NF-κB 의존적 항세포사멸 유전자(Bcl-2, Bcl-xL, Survivin) 발현을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["IKK", "NF-κB", "Bcl-2", "Bcl-xL", "Isoliquiritigenin"],
    keyPaperPMIDs: ["17704255", "24931496"],
    relevanceScore: 48,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "licorice-root",
    action: "inhibit",
    actionDetail:
      "감초의 이소리퀴리티게닌과 리코칼콘 A(Licochalcone A)는 Bcl-2/Bax 비율을 감소시키고 Caspase cascade를 활성화합니다. ER 스트레스 유도를 통한 비전형적 세포사멸 경로도 활성화합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Bcl-2", "Bax", "Caspase-3", "CHOP", "Licochalcone A"],
    keyPaperPMIDs: ["22020373", "27064414"],
    relevanceScore: 48,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "licorice-root",
    action: "inhibit",
    actionDetail:
      "리코칼콘 A는 JAK/STAT3 경로를 억제하여 세포 증식 유전자 발현을 감소시킵니다. PI3K/AKT 경로 차단과 Cyclin D1 발현 억제를 통해 세포주기 정지를 유도합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["STAT3", "JAK", "PI3K", "AKT", "Cyclin D1"],
    keyPaperPMIDs: ["22522796", "28423646"],
    relevanceScore: 38,
  },

  // ============================================================
  // RHODIOLA (로디올라) — 3 connections
  // ============================================================
  {
    mechanismId: "oxidative-stress",
    compoundId: "rhodiola",
    action: "inhibit",
    actionDetail:
      "로디올라의 살리드로사이드(Salidroside)는 Nrf2/HO-1 경로를 활성화하여 항산화 효소 발현을 유도합니다. 미토콘드리아 기능을 보호하고, MDA(말론디알데히드) 수준을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Nrf2", "HO-1", "SOD", "MDA", "Salidroside"],
    keyPaperPMIDs: ["22218829", "25614027"],
    relevanceScore: 48,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "rhodiola",
    action: "inhibit",
    actionDetail:
      "살리드로사이드는 p53 경로를 활성화하고 Caspase-3 의존적 세포사멸을 유도합니다. HIPK2(Homeodomain-interacting protein kinase 2) 활성화를 통해 p53 Ser46 인산화를 촉진합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["p53", "Caspase-3", "HIPK2", "Bax"],
    keyPaperPMIDs: ["23886885", "26567228"],
    relevanceScore: 32,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "rhodiola",
    action: "inhibit",
    actionDetail:
      "로디올라 추출물은 NK 세포 활성을 증강시키고, T림프구 증식을 촉진합니다. 적응성 스트레스 반응(hormesis)을 통해 면역 체계의 전반적 기능을 강화합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["NK cell", "T lymphocyte", "IFN-γ"],
    keyPaperPMIDs: ["17990195", "26087000"],
    relevanceScore: 30,
  },

  // ============================================================
  // MELATONIN (멜라토닌) — 6 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 MT1/MT2 수용체를 통해 p53/p21 경로를 활성화하고, 미토콘드리아 의존적 세포사멸을 유도합니다. Bcl-2 하향조절, Bax 상향조절, Caspase-9 활성화를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MT1", "MT2", "p53", "Bcl-2", "Bax", "Caspase-9"],
    keyPaperPMIDs: ["20030017", "25979830"],
    relevanceScore: 55,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 직접적 ROS 소거 능력(cascade scavenging)과 간접적 항산화 효소 유도 능력을 동시에 보유합니다. Nrf2 활성화를 통해 SOD, Catalase, GPx 발현을 유도하며, 미토콘드리아 내 ROS를 효과적으로 제거합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["Nrf2", "SOD", "Catalase", "GPx", "ROS", "Mitochondria"],
    keyPaperPMIDs: ["15019999", "24473034"],
    relevanceScore: 75,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 NK 세포, T세포, 단핵구의 기능을 증강시키고, IL-2 생산을 촉진합니다. 면역억제 상태에서 면역 기능을 회복시키며, 암 관련 면역 감시를 강화합니다.",
    evidenceLevel: "rct",
    molecularTargets: ["NK cell", "T cell", "IL-2", "IFN-γ", "MT1"],
    keyPaperPMIDs: ["15723065", "22271210"],
    relevanceScore: 70,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 HIF-1α 안정화를 억제하여 VEGF 발현을 감소시킵니다. Endothelin-1 분비를 억제하고, 내피세포의 이동 및 관형성을 직접 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["HIF-1α", "VEGF", "Endothelin-1", "Endothelial cells"],
    keyPaperPMIDs: ["18590587", "24918120"],
    relevanceScore: 48,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 NF-κB p65의 핵 전위를 억제하고, IKK 활성을 감소시킵니다. NF-κB 의존적 염증 유전자(COX-2, iNOS, TNF-α)와 항세포사멸 유전자 발현을 동시에 하향조절합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB p65", "IKK", "COX-2", "iNOS"],
    keyPaperPMIDs: ["18466671", "23228514"],
    relevanceScore: 50,
  },
  {
    mechanismId: "metabolism-reprogramming",
    compoundId: "melatonin",
    action: "inhibit",
    actionDetail:
      "멜라토닌은 와버그 효과를 억제하고 미토콘드리아 산화적 인산화를 회복시킵니다. HIF-1α 억제를 통해 GLUT1, LDH-A 발현을 감소시키며, 세포 내 포도당 이용 패턴을 정상화합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["HIF-1α", "GLUT1", "LDH-A", "PDH", "Warburg effect"],
    keyPaperPMIDs: ["24918120", "27751896"],
    relevanceScore: 38,
  },

  // ============================================================
  // MODIFIED-CITRUS-PECTIN (변형 시트러스 펙틴) — 4 connections
  // ============================================================
  {
    mechanismId: "metastasis-invasion",
    compoundId: "modified-citrus-pectin",
    action: "inhibit",
    actionDetail:
      "변형 시트러스 펙틴(MCP)은 갈렉틴-3(Galectin-3)에 결합하여 그 기능을 억제합니다. 갈렉틴-3는 암세포의 혈관내피 접착, 동종/이종 세포 응집, 혈관외 유출에 관여하며, MCP는 이 과정을 차단하여 전이를 억제합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["Galectin-3", "Cell adhesion", "Homotypic aggregation"],
    keyPaperPMIDs: ["12488479", "25204096"],
    relevanceScore: 72,
  },
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "modified-citrus-pectin",
    action: "inhibit",
    actionDetail:
      "MCP는 갈렉틴-3의 항세포사멸 기능을 차단합니다. 갈렉틴-3는 미토콘드리아로 이동하여 Cytochrome c 방출을 억제하는데, MCP가 이를 방해하여 세포사멸 감수성을 회복시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Galectin-3", "Cytochrome c", "Caspase-3", "Mitochondria"],
    keyPaperPMIDs: ["21063913", "25839767"],
    relevanceScore: 52,
  },
  {
    mechanismId: "immune-evasion",
    compoundId: "modified-citrus-pectin",
    action: "inhibit",
    actionDetail:
      "MCP는 갈렉틴-3 매개 T세포 세포사멸을 억제하여 항종양 면역 반응을 보존합니다. 종양 미세환경에서 분비되는 갈렉틴-3는 T세포 표면 글리칸에 결합하여 면역억제를 유도하는데, MCP가 이를 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Galectin-3", "T cell", "NK cell", "Immune surveillance"],
    keyPaperPMIDs: ["17634524", "26337673"],
    relevanceScore: 48,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "modified-citrus-pectin",
    action: "inhibit",
    actionDetail:
      "MCP는 갈렉틴-3가 VEGFR-2와 상호작용하는 것을 방해하여 VEGF 매개 혈관신생 신호를 약화시킵니다. 내피세포의 이동 및 관형성 억제가 in vitro에서 확인되었습니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["Galectin-3", "VEGFR-2", "VEGF", "Endothelial cells"],
    keyPaperPMIDs: ["22002179", "26337673"],
    relevanceScore: 35,
  },

  // ============================================================
  // ARTEMISININ (아르테미시닌) — 5 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "artemisinin",
    action: "inhibit",
    actionDetail:
      "아르테미시닌과 유도체(DHA, Artesunate)는 철 의존적 ROS 생성을 통해 강력한 세포사멸을 유도합니다. 암세포는 철 흡수가 높아 선택적 감수성을 보이며, Caspase 의존적 및 비의존적 세포사멸 모두를 활성화합니다.",
    evidenceLevel: "clinical_trial",
    molecularTargets: ["ROS", "Iron", "Caspase-3", "Caspase-8", "Ferritin", "TfR"],
    keyPaperPMIDs: ["15936039", "26165228"],
    relevanceScore: 70,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "artemisinin",
    action: "inhibit",
    actionDetail:
      "아르테수네이트(Artesunate)는 VEGF 발현을 강력하게 억제하고, VEGFR-2/KDR 활성화를 차단합니다. 내피세포에서 Flt-1 발현을 감소시키며, 종양 내 미세혈관 밀도를 유의하게 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "VEGFR-2", "Flt-1", "Microvessel density"],
    keyPaperPMIDs: ["15936039", "20413017"],
    relevanceScore: 58,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "artemisinin",
    action: "inhibit",
    actionDetail:
      "디히드로아르테미시닌(DHA)은 Wnt/β-catenin 경로를 억제하여 c-Myc, Cyclin D1 발현을 감소시킵니다. CDK4 활성을 억제하고 p21 발현을 유도하여 G1 세포주기 정지를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["β-catenin", "c-Myc", "Cyclin D1", "CDK4", "p21"],
    keyPaperPMIDs: ["22071108", "27048770"],
    relevanceScore: 52,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "artemisinin",
    action: "promote",
    actionDetail:
      "아르테미시닌의 엔도퍼옥사이드 브릿지가 세포 내 Fe²⁺에 의해 분해되면서 탄소 중심 라디칼과 ROS가 폭발적으로 생성됩니다. 이는 암세포에서 선택적 산화적 손상을 유발하여 ferroptosis(철 의존적 세포사멸)를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["ROS", "Fe²⁺", "GPX4", "Ferroptosis", "Lipid peroxidation"],
    keyPaperPMIDs: ["19296498", "26304553"],
    relevanceScore: 60,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "artemisinin",
    action: "inhibit",
    actionDetail:
      "DHA는 MMP-2, MMP-7, MMP-9 발현을 억제하고, E-cadherin 발현을 회복시킵니다. u-PA 활성을 억제하여 세포외기질 분해를 방지하고, 암세포의 침윤 능력을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["MMP-2", "MMP-7", "MMP-9", "E-cadherin", "u-PA"],
    keyPaperPMIDs: ["20697076", "25817782"],
    relevanceScore: 48,
  },

  // ============================================================
  // APIGENIN (아피게닌) — 6 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "apigenin",
    action: "inhibit",
    actionDetail:
      "아피게닌은 p53을 안정화시키고 Bax 발현을 유도하여 미토콘드리아 의존적 세포사멸을 촉진합니다. DR5 상향조절을 통한 TRAIL 감수성 증가와 Survivin 발현 억제가 주요 기전입니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["p53", "Bax", "DR5", "Survivin", "Caspase-3", "TRAIL"],
    keyPaperPMIDs: ["22044810", "26086780"],
    relevanceScore: 55,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "apigenin",
    action: "inhibit",
    actionDetail:
      "아피게닌은 EGFR, HER2 자가인산화를 억제하고, PI3K/AKT/mTOR 경로를 차단합니다. Cyclin D1, CDK4 발현을 감소시키고, p21 유도를 통해 G2/M 세포주기 정지를 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["EGFR", "HER2", "PI3K", "AKT", "Cyclin D1", "p21"],
    keyPaperPMIDs: ["17965710", "25149359"],
    relevanceScore: 52,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "apigenin",
    action: "inhibit",
    actionDetail:
      "아피게닌은 HIF-1α 단백질 합성을 억제하고 VEGF 발현을 전사 수준에서 감소시킵니다. VEGFR-2 인산화를 차단하고 내피세포의 이동, 침윤, 관형성을 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["HIF-1α", "VEGF", "VEGFR-2", "Endothelial cells"],
    keyPaperPMIDs: ["17329207", "24798076"],
    relevanceScore: 52,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "apigenin",
    action: "inhibit",
    actionDetail:
      "아피게닌은 IKKα 활성을 억제하여 NF-κB 경로를 차단합니다. TNF-α 유도 NF-κB 활성화와 LPS 유도 NF-κB 활성화를 모두 억제하며, NF-κB 표적 유전자 발현을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["IKKα", "NF-κB", "IκBα", "TNF-α"],
    keyPaperPMIDs: ["11606625", "23566582"],
    relevanceScore: 50,
  },
  {
    mechanismId: "epigenetic-alteration",
    compoundId: "apigenin",
    action: "modulate",
    actionDetail:
      "아피게닌은 HDAC1, HDAC3 활성을 억제하여 히스톤 아세틸화 수준을 증가시킵니다. p21 프로모터의 히스톤 H3 아세틸화를 촉진하고, 전립선암 세포에서 DNMT 활성도 억제합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["HDAC1", "HDAC3", "H3Ac", "p21", "DNMT"],
    keyPaperPMIDs: ["22044810", "24275478"],
    relevanceScore: 38,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "apigenin",
    action: "inhibit",
    actionDetail:
      "아피게닌은 COX-2 발현을 강력하게 억제하고, iNOS를 통한 NO 생성을 감소시킵니다. NLRP3 인플라마솜 활성을 억제하여 IL-1β 분비를 차단하며, 대식세포의 전염증성 표현형을 조절합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["COX-2", "iNOS", "NLRP3", "IL-1β", "NO"],
    keyPaperPMIDs: ["11714299", "24831536"],
    relevanceScore: 52,
  },

  // ============================================================
  // ELLAGIC-ACID (엘라그산) — 5 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "ellagic-acid",
    action: "inhibit",
    actionDetail:
      "엘라그산은 Caspase-3, -9 활성화를 유도하고, Bcl-2/Bax 비율을 감소시켜 미토콘드리아 경로를 통한 세포사멸을 촉진합니다. p21, p53 발현을 유도하여 세포주기 정지와 세포사멸을 동시에 촉진합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Caspase-3", "Caspase-9", "Bcl-2", "Bax", "p53", "p21"],
    keyPaperPMIDs: ["18474304", "25427000"],
    relevanceScore: 52,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "ellagic-acid",
    action: "inhibit",
    actionDetail:
      "엘라그산은 강력한 ROS 소거 능력과 함께 Nrf2/ARE 경로를 활성화하여 Phase II 해독 효소를 유도합니다. 금속 킬레이팅 능력을 통해 Fenton 반응에 의한 하이드록실 라디칼 생성을 방지합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["Nrf2", "ROS", "NQO1", "GST", "Metal chelation"],
    keyPaperPMIDs: ["16817903", "24489112"],
    relevanceScore: 55,
  },
  {
    mechanismId: "angiogenesis",
    compoundId: "ellagic-acid",
    action: "inhibit",
    actionDetail:
      "엘라그산은 VEGF 발현을 억제하고 VEGFR-2 인산화를 차단합니다. PDGF 매개 평활근세포 증식도 억제하여 혈관 성숙 과정을 방해하며, CAM(융모요막) assay에서 강력한 항혈관신생 효과가 확인되었습니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["VEGF", "VEGFR-2", "PDGF", "Endothelial cells"],
    keyPaperPMIDs: ["15523729", "23283074"],
    relevanceScore: 50,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "ellagic-acid",
    action: "inhibit",
    actionDetail:
      "엘라그산은 NF-κB p65의 핵 전위를 억제하고, IκBα 분해를 방지합니다. COX-2, iNOS, TNF-α 등 NF-κB 표적 유전자 발현을 동시에 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["NF-κB p65", "IκBα", "COX-2", "iNOS"],
    keyPaperPMIDs: ["18069082", "22832897"],
    relevanceScore: 48,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "ellagic-acid",
    action: "inhibit",
    actionDetail:
      "엘라그산은 MMP-2, MMP-9 발현과 활성을 억제하고, TIMP-1 발현을 증가시켜 MMP/TIMP 균형을 전이 억제 방향으로 전환합니다. E-cadherin 발현을 회복시켜 EMT를 억제합니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["MMP-2", "MMP-9", "TIMP-1", "E-cadherin"],
    keyPaperPMIDs: ["21851807", "26027776"],
    relevanceScore: 38,
  },

  // ============================================================
  // BAICALEIN (바이칼레인) — 6 connections
  // ============================================================
  {
    mechanismId: "apoptosis-evasion",
    compoundId: "baicalein",
    action: "inhibit",
    actionDetail:
      "바이칼레인은 12/15-LOX를 강력하게 억제하여 12(S)-HETE 생성을 차단하고, 이를 통해 암세포의 생존 신호를 약화시킵니다. Bcl-2 하향조절과 Bax 상향조절을 통해 미토콘드리아 세포사멸을 유도합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["12-LOX", "15-LOX", "Bcl-2", "Bax", "Caspase-3", "12(S)-HETE"],
    keyPaperPMIDs: ["17056122", "25512096"],
    relevanceScore: 55,
  },
  {
    mechanismId: "sustained-proliferation",
    compoundId: "baicalein",
    action: "inhibit",
    actionDetail:
      "바이칼레인은 CDK1, CDK4 활성을 억제하고, p21, p27 발현을 유도하여 G1/S 및 G2/M 세포주기 정지를 유도합니다. mTOR/S6K1 경로를 억제하여 단백질 합성과 세포 성장을 감소시킵니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["CDK1", "CDK4", "p21", "p27", "mTOR", "S6K1"],
    keyPaperPMIDs: ["15974638", "23836564"],
    relevanceScore: 50,
  },
  {
    mechanismId: "chronic-inflammation",
    compoundId: "baicalein",
    action: "inhibit",
    actionDetail:
      "바이칼레인은 12/15-LOX 억제를 통한 류코트리엔 합성 차단과 COX-2 억제를 통한 PGE2 생성 감소를 동시에 달성합니다. HMGB1 분비를 억제하여 후기 염증 매개체를 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["12-LOX", "COX-2", "HMGB1", "PGE2", "LTB4"],
    keyPaperPMIDs: ["14612468", "25019922"],
    relevanceScore: 52,
  },
  {
    mechanismId: "nf-kb-activation",
    compoundId: "baicalein",
    action: "inhibit",
    actionDetail:
      "바이칼레인은 IKKβ에 직접 결합하여 효소 활성을 억제합니다. NF-κB의 DNA 결합 활성을 감소시키고, NF-κB 의존적 MMP-2/9, Bcl-2, VEGF 발현을 동시에 억제합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["IKKβ", "NF-κB", "MMP-2", "MMP-9", "VEGF"],
    keyPaperPMIDs: ["14612468", "22560544"],
    relevanceScore: 50,
  },
  {
    mechanismId: "metastasis-invasion",
    compoundId: "baicalein",
    action: "inhibit",
    actionDetail:
      "바이칼레인은 12-LOX/12(S)-HETE 축을 억제하여 암세포의 이동과 침윤을 감소시킵니다. Ezrin 인산화를 억제하고, E-cadherin 발현을 회복시켜 EMT를 차단합니다.",
    evidenceLevel: "in_vivo",
    molecularTargets: ["12-LOX", "Ezrin", "E-cadherin", "MMP-2", "MMP-9"],
    keyPaperPMIDs: ["22075539", "26124185"],
    relevanceScore: 48,
  },
  {
    mechanismId: "oxidative-stress",
    compoundId: "baicalein",
    action: "modulate",
    actionDetail:
      "바이칼레인은 Nrf2 경로 활성화를 통해 항산화 효소를 유도하는 한편, 철 킬레이팅 능력을 통해 Fenton 반응을 억제합니다. 고농도에서는 자가산화를 통해 암세포에 산화 스트레스를 유발할 수 있습니다.",
    evidenceLevel: "in_vitro",
    molecularTargets: ["Nrf2", "Iron", "ROS", "SOD", "12-LOX"],
    keyPaperPMIDs: ["15974638", "23485372"],
    relevanceScore: 40,
  },
];
