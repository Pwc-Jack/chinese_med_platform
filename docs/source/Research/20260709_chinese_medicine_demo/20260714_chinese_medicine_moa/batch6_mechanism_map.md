---
session_id: "20260714_taskB_herbs_moa"
batch: 6
date: "2026-07-14"
deliverable: "MoA mechanism map (primary) + Layer-2 ChEMBL cross-check"
source: "Full-text reading of 18 batch5_full_text/*.md papers"
---

# Batch 6 — BHLA-18 六味藥 MoA 機制表 / Mechanism-of-Action Map

> **格式 / Format**: 沿用 Word §2 原始欄位 — 藥材 | 化合物 | 抑制/機制 | 出處 PMID | 備註(跨組織/複方/毒性但書)。
> 一列 = 一條可追溯機制宣稱,全部萃取自 `batch5_full_text/` 全文精讀(18 篇)。
> **Safety-first note**: 白附子/細辛 的正面機制**必須連同毒性但書一併呈現**(見備註欄與 §白附子/§細辛),不可只列抗發炎正面證據。

## 機制表 / Mechanism Table

### 白朮 Baizhu (*Atractylodes macrocephala*) — Atractylenolide III (ATL III)

| # | 藥材 | 化合物 | 抑制/機制 (inhibits / mechanism) | 出處 PMID | citation_key | 備註 (notes) |
|---|---|---|---|---|---|---|
| M1 | 白朮 | Atractylenolide III | **下調 pSTAT6 + MDM2 → 抑制 TSLP 誘導 HMC-1 肥大細胞增殖**;↓p-STAT3/5/6、↓IL-13;↓TSLP 誘導 IL-6/IL-1β/TNF-α/IL-8;↓Bcl2/proCaspase-3、↑p53/Caspase-3/cleaved PARP | 28545868 | MSEtAl2017 | **⚠️ 更正來源**:取代 2026-07-08 誤引的 PMID 35114907/35280674(結腸炎/NAFLD 論文)。直接 AD/肥大細胞/TSLP 軸,evidence tier 1 |
| M2 | 白朮 | Atractylenolide III | ↓IL-6 分泌與表現 + 組織胺釋放(PMA/A23187 刺激 HMC-1 肥大細胞);抑制 p38 MAPK、JNK、NF-κB、caspase-1、RIP2 | 21302967 | THEtAl2011 | 肥大細胞 IL-6 軸(與 M1 同細胞株,不同上游機制) |
| M3 | 白朮 | Atractylenolide III | ↓NO/TNF-α/IL-6/PGE2 經 MAPK/NF-κB(抑制 ERK1/2、p38、JNK1/2),LPS-RAW264.7 | 37241729 | ZEtAl2023 | 機制載於綜述 Table 1(原始 ref [29]);巨噬細胞模型,非皮膚。**對應 Word GT-白朮-1** |
| M4 | 白朮 | Atractylenolide III | ↓STAT3 表現(哮喘肺組織 OVA 模型);JAK2/STAT3/Drp1(腦缺血)— **STAT 家族收斂** | 37241729 | ZEtAl2023 | 非皮膚模型;**延伸跨藥材 STAT 假說(白朮打 STAT3+STAT6)** |

### 白芨 Baiji (*Bletilla striata*) — coelonin / militarine

| # | 藥材 | 化合物 | 抑制/機制 | 出處 PMID | citation_key | 備註 |
|---|---|---|---|---|---|---|
| M5 | 白芨 | Coelonin | ↓LPS 誘導 IL-1β/IL-6/TNF-α(2.5 μg/mL)經 **NF-κB p65 抑制**(阻斷核轉位)、↓iNOS/COX2;回復 PTEN 活性 → 負調控 PI3K/AKT;cytokine 抑制部分 PTEN 非依賴 | 31500401 | FEtAl2019 | RAW264.7 巨噬細胞,非皮膚特異。**對應 Word GT-白芨-1**;全文補足 PTEN/AKT/NF-κB 分子細節 |
| M6 | 白芨 | Coelonin | (PTEN 依賴)阻斷 p27Kip1 降解 → G1 細胞週期停滯(抗巨噬細胞增殖) | 31500401 | FEtAl2019 | 機制輔證;巨噬細胞 |
| M7 | 白芨 | Coelonin(於 EFBS 效應部位 15.88%)+ batatasin III | ↓IL-1β/IL-6/MCP-1/TNF-α(LPS 急性肺損傷小鼠);↓iNOS/COX2/NF-κB p65;阻斷 p65 核轉位;成分敲除法驗證 | 33776576 | CEtAl2021 | 急性肺損傷模型,非皮膚 |
| M8 | 白芨 | Militarine(+ 代謝物 coelonin) | ↓PM2.5 誘導 IL-1/TNF-α,減緩 NF-κB 活化與細胞遷移 | 38293334 | XEtAl2024 | BV-2 微膠細胞模型,多靶點,皮膚特異性弱。**對應 Word GT-白芨-2** |

### 白蘞 Bailian (*Ampelopsis japonica*) — gallic acid / Ampelopsis extract

| # | 藥材 | 化合物 | 抑制/機制 | 出處 PMID | citation_key | 備註 |
|---|---|---|---|---|---|---|
| M9 | 白蘞 | Gallic acid | (DNCB AD 小鼠)↓血清 IgE/TNF-α;↓淋巴結 TNF-α/IL-4/IFN-γ/IL-17;↓耳 IL-4/IL-5/IL-17/IL-23;↑IL-10/TGF-β;**↓ROR-γt、↑SOCS3 → Th17/Treg 再平衡** | 34815684 | HuZhou2021 | **直接 AD 模型,evidence tier 1**;SOCS3↑ = JAK/STAT 負調控(間接 STAT 連結)。強化 Word GT-白蘞-1(原僅引綜述) |
| M10 | 白蘞 | EEAJ(*A. japonica* 乙醇萃取) | (接觸性皮膚炎小鼠)↓TNF-α/IL-6/MCP-1;抑制表皮增生 + 免疫細胞浸潤 | 35907172 | OhEtAl2022 | 直接皮膚模型;**Word GT-白蘞-2 引用原文,逐字命中** |
| M11 | 白蘞 | ABE-M(*A. brevipedunculata* 萃取) | (TNF-α/IFN-γ HaCaT + DNCB AD 小鼠)↓CCL17/TARC、CCL22/MDC、IL-1β/IL-6/IL-8、TSLP、IL-4;↓IgE/IgG1/IgG2a;↓肥大細胞浸潤;抑制 p-ERK/p-JNK/p-NF-κB;**該萃取報告可抑制 STAT3 對 IL-6 之活性** | 37823139 | BakEtAl2023 | ⚠️ *A. brevipedunculata*(近緣種,非 *A. japonica*);**STAT3 = 跨藥材收斂第 3 味** |

### 白茯苓 Baifuling (*Poria cocos*) — Pachymic acid / Poria extract

| # | 藥材 | 化合物 | 抑制/機制 | 出處 PMID | citation_key | 備註 |
|---|---|---|---|---|---|---|
| M12 | 白茯苓 | Pachymic acid(+ dehydrotumulosic acid) | **↓leukotriene B4 釋放**;全 *P. cocos* 萃取 ↓5-LOX(IC50 141 μg/mL)、白血球彈性蛋白酶(IC50 80 μg/mL)、磷脂酶 A2 | 14604471 | PrietoEtAl2003 | 脂質介質軸;**Word GT-白茯苓-1 原引用來源,全文確認**(前次僅摘要層待補) |
| M13 | 白茯苓 | Pachymic acid | ↓IL-1β 誘導 NO/iNOS/PGE2/COX-2/TNF-α/IL-6 經 **SIRT6↑ → NF-κB 抑制**;逆轉 MMP-3/ADAMTS5↑、collagen-II/aggrecan↓ | 37657246 | WuEtAl2023 | ⚠️ 軟骨細胞/骨關節炎模型,非皮膚;機制為 SIRT6/NF-κB(非 ERK/p38) |
| M14 | 白茯苓 | Poria cocos bark 萃取 | **AhR 依賴**誘導/穩定 Foxp3+CD4+ Treg;↓Th2(IL-4/IL-5/IL-13)、IL-17、IFN-γ;↑IL-10/TGF-β;↓免疫細胞浸潤(HDM 誘導 AD 小鼠) | 27445434 | BaeEtAl2016 | 萃取層級(非 pachymic acid 特異);直接 AD 模型,免疫耐受機制 |
| M15 | 白茯苓 | Pachymic acid | ↓LPS 誘導 IL-1/IL-6/TNF-α 經 ERK1/2、p38(Word GT 引用之機制) | 25936656 | LiEtAl2015 | ⚠️⚠️ **H9c2 心肌細胞模型 — 跨組織外推,非皮膚/角質細胞證據**(篩選階段已標註)。**對應 Word GT-白茯苓-2** |

### 白附子 Baifuzi (*Typhonium giganteum* 禹白附 / *Aconitum coreanum* 关白附) — ➕beyond-GT, 毒性導向

| # | 藥材 | 化合物 | 抑制/機制 | 出處 PMID | citation_key | 備註 |
|---|---|---|---|---|---|---|
| M16 | 白附子 | Typhonium giganteum lectin (TGL) | **⚠️促發炎(方向相反)**:↑TNF-α/IL-1β、↑p-IκB/p-p65(NF-κB 活化)、↑ROS/胞內游離 Ca2+、↓粒線體膜電位;NAC 可逆;凋亡→壞死 | 28880234 | WEtAl2017 | **毒性/促發炎反證**:禹白附主凝集素本身即促發炎、NF-κB 活化、細胞毒;為生藥局部刺激毒性之機制基礎,需炮製解毒 |
| M17 | 白附子 | KMPS-2E(RG-II 多醣,关白附根) | 抗發炎:↓iNOS/TLR4/p-p65/p-IKK/p-IκBα,阻 IκBα 降解;↓TNF-α/IL-1β/IL-6/iNOS mRNA;↓NF-κB DNA 結合(−62.1% @200 μg/mL);體內卡拉膠足腫 | 24927178 | XEtAl2014 | 关白附(*A. coreanum*)品種,與禹白附不同 lineage;非皮膚(巨噬細胞+大鼠足腫) |
| M18 | 白附子 | 关白附二萜生物鹼(Guan-fu base A 等) | 55 化合物,hetisine 型 diterpenoid alkaloid — 抗心律不整/鎮痛/抗發炎 | (no PMID) | TEtAl2022 | **⚠️毒性**:含 aconitine 類 C19 雙酯二萜生物鹼 = 心臟毒(心律不整/低血壓),未炮製水解則毒 |

### 細辛 Xixin (*Asarum sieboldii / heterotropoides*) — ➕beyond-GT, 毒性導向

| # | 藥材 | 化合物 | 抑制/機制 | 出處 PMID | citation_key | 備註 |
|---|---|---|---|---|---|---|
| M19 | 細辛 | BS012(細辛+桔梗+肉桂,外用複方) | (DNCB AD 小鼠)↓皮膚炎評分、肥大細胞浸潤、血清 IgE/IFN-γ/IL-4/IL-17/**TSLP**;↓n-6 PUFA/LOX 介質(HODE/HETE/HpETE/DiHOME);↑GSH/GSSG;細辛 N-isobutyl-dodecatetraenamide 經皮吸收 | (PMID 38790668; doi 10.3390/antiox13050563) | GEtAl2024 | ⚠️**複方證據(非細辛單獨)**;直接 AD 模型,細辛確有經皮吸收之活性成分 |
| M20 | 細辛 | Asarum heterotropoides 木酚素 — 5'-O-methylpluviatilol(cpd 7) | ↓NO/iNOS/COX-2(LPS-RAW264.7)經 ERK + NF-κB 磷酸化抑制 | 35502747 | Tal.2022 | 巨噬細胞模型,單體分離物,非皮膚 |
| M21 | 細辛 | Asarum 精油(safrole/methyleugenol/單萜) | ↓TNF-α/IL-6(LPS-RAW264.7),輕質餾分(α/β-pinene)最強 | (doi 10.3389/fphar.2023.1196137) | YEtAl2023 | **⚠️⚠️毒性**:同一精油具神經毒(PC12 ROS/粒線體凋亡;LD50 ~1.89 g/kg);safrole/methyleugenol 為肝毒/致癌成分 |

**Row count / 各藥材機制列數**: 白朮 4 (M1–M4) | 白芨 4 (M5–M8) | 白蘞 3 (M9–M11) | 白茯苓 4 (M12–M15) | 白附子 3 (M16–M18) | 細辛 3 (M19–M21) = **21 rows total**.

---

## Layer-2 資料庫交叉核對 / ChEMBL Structured-Bioactivity Cross-Check

**方法 / Method**: 對 4 個核心化合物查詢 ChEMBL `molecule/search` → `/mechanism` → `/activity` endpoints(2026-07-14 即時查詢),獨立核對文獻 MoA 是否有結構化生物活性數據佐證。

| 化合物 | ChEMBL ID | Curated MoA | Bioactivity records | ChEMBL 靶點(佐證/新增) | 對文獻 MoA 的意義 |
|---|---|---|---|---|---|
| **Atractylenolide III** | CHEMBL486961 | **0** | 39 | **HMC1 人類肥大細胞 (10 records)**;5-lipoxygenase (1);Prostaglandin G/H synthase 1 = COX-1 (1);bile acid receptor (6);progesterone receptor (2);SOAT1/2 (2/2) | ✅**強佐證**:ChEMBL 獨立記錄 ATL III 對 **HMC1 肥大細胞**(即 M1/M2 關鍵 AD 機制所用細胞株)之活性,並新增 **5-LOX + COX-1** 酵素靶點(佐證類花生酸抗發炎軸) |
| **Gallic acid** | CHEMBL288114 | **0** | **632** | RAW264.7 巨噬細胞 (24);radical scavenging (50);tyrosinase (5);Aβ-precursor (6);Tdp1 (7);SARS-CoV-2 (7);**max_phase = 2(臨床 Phase 2)** | ⚠️**有量無標靶特異性**:632 筆多為表型/細胞株與自由基清除,佐證「抗氧化 + RAW264.7 抗發炎」表型,但**無** STAT/NF-κB/cytokine 分子靶點結合數據直接對應 M9 |
| **Pachymic acid** | CHEMBL468034 | **0** | 7 | **Acidic phospholipase A2 (2)**;EBV/gammaherpesvirus (4);Raji (1) | ✅**精準佐證**:ChEMBL 收錄 pachymic acid 對 **磷脂酶 A2** 之活性 — 直接佐證 PrietoEtAl2003(M12)之類花生酸/LTB4 上游機制(PLA2 → 花生四烯酸 → LTB4) |
| **Coelonin** | CHEMBL254600 | **0** | 10 | RAW264.7 (1);hepatocyte (2);多為 Unchecked/non-protein | ❌**近乎空白**:僅 1 筆 RAW264.7 記錄佐證巨噬細胞抗發炎表型;無分子靶點。另注:ChEMBL 之 coelonin 為 C16H16O3(二甲氧基),與 FEtAl2019 所述 2,7-dihydroxy-4-methoxy-coelonin(C15H14O3)結構/命名略有出入,需留意 |

**Layer-2 誠實結論 / Honest verdict**:
1. **4/4 化合物皆在 ChEMBL,但 0/4 有 curated mechanism-of-action** — 完全符合「TCM 天然物 ChEMBL 覆蓋稀疏」之預期,不強行湊配。
2. **兩條有價值的結構化佐證**:(a) ATL III → HMC1 肥大細胞 + 5-LOX/COX-1(獨立佐證本表最核心的 AD 肥大細胞機制 M1/M2 與抗發炎酵素軸);(b) Pachymic acid → 磷脂酶 A2(獨立佐證 M12 的 LTB4/類花生酸機制)。這兩條是 Layer-2 真正加分處。
3. **Gallic acid** 資料量最大(632 筆)且唯一達臨床 Phase 2,但靶點皆為表型/抗氧化,**未**新增分子標靶 → 文獻 M9 的免疫調控機制仍以文獻為唯一來源。
4. **Coelonin** 在 ChEMBL 幾乎無結構化資料,且存在結構命名出入 → M5–M7 之機制完全依賴文獻全文,無 Layer-2 加持。

---

## 三個關鍵查證更正(承 batch3_screening_results.md)/ Three Verified Corrections Carried Forward

1. **白朮**:M1 出處已由誤引的 PMID 35114907/35280674(結腸炎/NAFLD)更正為 **PMID 28545868 (Yoou et al. 2017)** — 全文確認 pSTAT6/MDM2/TSLP 機制。
2. **白蘞**:PMID 27274634(2016 已撤回)**未納入本表**,撤回論文不作機制依據。
3. **白茯苓**:M15(PMID 25936656)之 IL-1/IL-6/TNF-α via ERK/p38 機制來自 **H9c2 心肌細胞**,已於備註誠實標記為跨組織外推,非皮膚特異證據。

---
Files: `batch6_mechanism_map.md`, `batch6_mechanism_map.json` | Next: `batch6_recall_comparison.md`, `batch6_sota_review.md`, `batch6_knowledge_graph.canvas`
