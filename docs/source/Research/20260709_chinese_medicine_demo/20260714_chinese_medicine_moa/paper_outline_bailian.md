---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (sample 1 of 6)"
herb: "白蘞 Bailian — Ampelopsis japonica (+ 近緣種 A. brevipedunculata)"
date: "2026-07-14"
status: "draft — for user review before drafting remaining 5"
source: "batch6_mechanism_map.md (M9–M11) | batch6_recall_comparison.md §三 | batch6_sota_review.md Theme 1/2/4 | batch4_references_apa.md"
---

# Paper Outline — Bailian (*Ampelopsis japonica*) Against Atopic Dermatitis: Three Convergent Direct-Skin-Model Mechanisms and an Emergent STAT3 Signal

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質**: 單一藥材(白蘞)之 MoA 文獻回顧 — 資料完全承接自本 session 既有全文精讀成果(`batch5_full_text/`、`batch6_mechanism_map.md`),**不重新搜尋文獻**。
> **與六味合一版的關係**: 白蘞的 STAT3 發現(M11/BakEtAl2023)是六味合一版《STAT 家族收斂假說》的第三塊拼圖之一;本篇聚焦白蘞自身的完整證據,STAT 收斂假說僅作為 Discussion 的橫向連結,不在此篇重複展開為主論點。
> **為何白蘞適合單獨成篇**: 六味中證據密度最高 — 三篇獨立論文、三個皆為**直接皮膚/AD 模型**(無需跨組織外推辯護),recall 對 Word GT 2/2 完整命中,是六味中最接近「可直接投稿」門檻的一味。

**Working title 候選**
- *Ampelopsis japonica (Bailian) against atopic dermatitis: convergent evidence from gallic acid, ethanolic extract, and a related-species fraction across three direct skin models*
- *Three papers, one herb, one skin axis: a recall-validated mechanism synthesis of Bailian's anti-inflammatory activity in atopic and contact dermatitis*
- *From root extract to STAT3: reconstructing the multi-compound, multi-model evidence base for Ampelopsis in inflammatory skin disease*

**One-sentence thesis（Golden Thread）**
白蘞(*Ampelopsis japonica*)在 BHLA-18 六味藥中證據密度最高——三篇獨立研究、三個獨立化合物/萃取物(gallic acid、EEAJ 乙醇萃取、ABE-M 近緣種萃取),**皆為直接的 AD 或接觸性皮膚炎動物/角質細胞模型**,對既有人工 ground truth 兩條 claim 完整命中(2/2),且其中 ABE-M 萃取物額外報告抑制 STAT3 對 IL-6 之活性——使白蘞不僅是六味中證據等級最一致的藥材,也是跨藥材 STAT 家族收斂假說的第三塊獨立拼圖;但 STAT3 發現來自**近緣種 *A. brevipedunculata*** 而非藥典基原 *A. japonica* 本身,此物種邊界須在解讀時明確保留。

---

## 1. Introduction

### 1.1 背景
- 白蘞(*Ampelopsis japonica* root)為傳統清熱解毒藥材,BHLA-18 複方六味藥之一;既有人工整理 ground truth(Word「Mechanism of chronic inflammatory skin diseases.docx」§2)已列兩條機轉 claim,但僅以綜述文獻為引(GT-白蘞-1 原引 Bai et al. 2021 綜述,`[CITE: 33212373]`),未追溯至直接動物/細胞模型原始論文。`[DB: batch6_recall_comparison.md §三]`
- 中藥材機轉文獻常見問題:綜述引用掩蓋了原始實驗證據的模型類型與強度差異 — 「gallic acid 降 TNF-α/IL-6」這句話,可能來自 AD 小鼠模型,也可能來自泛用細胞株,人工整理若只引綜述,讀者無法分辨。

### 1.2 問題陳述
- 白蘞在 GT 中僅有 2 條 claim,但全文精讀後發現至少 **3 篇獨立、皆為直接皮膚相關模型**的論文支持,且分屬 3 個不同化合物/萃取層級(單體 gallic acid、單一物種乙醇萃取 EEAJ、近緣種萃取 ABE-M)——這種「多層次、同方向收斂」的證據結構,在原始 GT 的兩行摘要中完全看不出。
- 三篇論文之一(BakEtAl2023, ABE-M)取材自 *A. brevipedunculata*,與藥典基原 *A. japonica* 為近緣種而非同一物種——這類「近緣種證據能否直接歸給基原藥材」的問題,在中藥 MoA 文獻回顧中普遍存在但常被忽略。

### 1.3 本文取徑
- 對白蘞執行 PICO 化合物層級的 search→screen→export→fulltext→SOTA 全文深度管線(本 session 步驟 0–6),並對 Word §2 之白蘞兩條 GT claim 做逐條 recall 驗證。`[DB: batch0_session_config.md]`

### 1.4 貢獻列點
1. 白蘞的 **3 篇全文精讀機制記錄**(M9–M11),涵蓋 gallic acid、EEAJ、ABE-M 三個化合物/萃取層級,皆為直接 AD 或接觸性皮膚炎模型。`[DB: batch6_mechanism_map.md]`
2. 對 Word GT 白蘞兩條 claim 的 recall 驗證:嚴格/寬鬆皆 2/2 = 100%,其中 GT-白蘞-1 由原本僅引綜述**升級為直接 DNCB AD 小鼠模型全文**(HuZhou2021)。`[DB: batch6_recall_comparison.md §三]`
3. 一條 beyond-GT 發現:ABE-M 萃取物抑制 **STAT3 對 IL-6 之活性**,是跨藥材 STAT 收斂假說(白芷+白朮+白蘞)的第三塊獨立證據。`[DB: batch6_sota_review.md Theme 1]`
4. 明確標註 **物種邊界**(*A. japonica* vs. *A. brevipedunculata*)作為證據解讀的必要但書,不可將近緣種證據無條件歸給藥典基原種。

> **溯源標籤**:`[DB: file]` 本 session 資料檔;`[CITE: 待補]` 需補真背景文獻(未收錄於 `batch4_references.bib` 者不杜撰)。

---

## 2. Methods

### 2.1 研究對象
| 化合物/萃取 | 物種來源 | 模型 | citation key |
|---|---|---|---|
| Gallic acid | *A. japonica*(基原種) | DNCB 誘導 AD 小鼠 | HuZhou2021 (PMID 34815684) |
| EEAJ(乙醇萃取) | *A. japonica*(基原種) | 接觸性皮膚炎小鼠 | OhEtAl2022 (PMID 35907172) |
| ABE-M(萃取物) | *A. brevipedunculata*(**近緣種**) | HaCaT 角質細胞 + DNCB AD 小鼠 | BakEtAl2023 (PMID 37823139) |

### 2.2 PICO 模板
沿用六味共用模板(Population=keratinocyte/mast cell/AD 動物模型;**Intervention=化合物/萃取名**;Comparison=vehicle;Outcome=分子標的+方向+cytokine;Setting=in-vitro+in-vivo;Timeframe 2010–2026)。`[DB: batch0_session_config.md]`

### 2.3 Search→Screen→Export→Full-text→SOTA(白蘞子集)
承接六味藥共用管線,白蘞子集:13 篇搜得(排除 1 篇已撤回論文 PMID 27274634)、3 篇取得全文精讀。`[DB: batch3_screening_results.md]`

### 2.4 Recall 驗證設計
- Ground truth:Word §2 白蘞 2 條原子化 claim。
- 判定量尺:✅完整/⚠️部分/❌未命中;嚴格 recall(僅計✅)vs. 寬鬆 recall(✅+⚠️皆計)。
- 前次基準:2026-07-08 摘要層 pass(白蘞 2/2 ✅,但 GT-白蘞-1 僅引綜述)。`[DB: batch6_recall_comparison.md §三]`

### 2.5 可複現性
Raw JSON、全文 markdown(`batch5_full_text/HuZhou2021.md`、`OhEtAl2022.md`、`BakEtAl2023.md`)全數存檔備查。

---

## 3. Results

### 3.1 機制表(M9–M11,承 `batch6_mechanism_map.md`)

| # | 化合物 | 機制 | 模型 | PMID | 備註 |
|---|---|---|---|---|---|
| M9 | Gallic acid | ↓血清 IgE/TNF-α;↓淋巴結 TNF-α/IL-4/IFN-γ/IL-17;↓耳 IL-4/IL-5/IL-17/IL-23;↑IL-10/TGF-β;↓ROR-γt、↑SOCS3 → Th17/Treg 再平衡 | DNCB AD 小鼠 | 34815684 | **直接 AD 模型,tier 1**;SOCS3↑ 為 JAK/STAT 負調控間接連結 |
| M10 | EEAJ | ↓TNF-α/IL-6/MCP-1;抑制表皮增生+免疫細胞浸潤 | 接觸性皮膚炎小鼠 | 35907172 | 直接皮膚模型,tier 1;Word GT-白蘞-2 逐字命中原文 |
| M11 | ABE-M | ↓CCL17/TARC、CCL22/MDC、IL-1β/IL-6/IL-8、TSLP、IL-4;↓IgE/IgG1/IgG2a;↓肥大細胞浸潤;抑 p-ERK/p-JNK/p-NF-κB;**抑制 STAT3 對 IL-6 之活性** | HaCaT+DNCB AD 小鼠 | 37823139 | ⚠️近緣種(*A. brevipedunculata*非*A. japonica*);STAT3 = 跨藥材收斂第 3 味 |

### 3.2 Recall 驗證結果:2/2 完整命中,其中一條由「引綜述」升級為「直接模型」
| GT# | Word §2 claim | 判定 | 證據 | vs. 前次 |
|---|---|---|---|---|
| GT-白蘞-1 | gallic acid 降 TNF-α/IL-6 | ✅ | M9(HuZhou2021),直接 DNCB AD 小鼠模型,含完整 Th17/Treg 免疫機制 | **證據等級升級**:前次僅引綜述(Bai et al. 2021),本次找到直接動物模型全文 |
| GT-白蘞-2 | EEAJ 降 TNF-α/IL-6/MCP-1,抑表皮增生+免疫浸潤 | ✅ | M10(OhEtAl2022)逐字命中 | 維持✅ |

**白蘞 recall:嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**。`[DB: batch6_recall_comparison.md §三]`

### 3.3 Beyond-GT 發現:STAT3 收斂與 Th17/Treg 完整鏈
- M11(ABE-M)報告抑制 **STAT3 對 IL-6 之活性** — Word §2 完全未提及,是跨藥材 STAT 家族收斂假說(白芷 Phellopterin→STAT3、白朮 ATL III→STAT3/5/6、白蘞→STAT3)的第三塊獨立拼圖。`[DB: batch6_sota_review.md Theme 1]`
- M9(gallic acid)之 **Th17/Treg 再平衡**(↓ROR-γt、↑SOCS3、多重 cytokine 軸)為 Word GT 原僅寫「降 TNF-α/IL-6」單點所看不出的完整免疫調控鏈。

### 3.4 ChEMBL Layer-2 交叉核對(gallic acid)
Gallic acid 為六味核心化合物中唯一於 ChEMBL 有大量資料者(632 筆活性記錄,唯一達 max_phase=2 臨床 Phase 2),但**0 筆 curated mechanism**,且靶點多為表型/抗氧化(RAW264.7、自由基清除、tyrosinase),**未**直接佐證 M9 之 STAT/NF-κB/Th17-Treg 分子機制。`[DB: batch6_mechanism_map.md]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 白蘞是六味中**唯一三篇獨立論文皆為直接皮膚/AD 模型**的藥材(相較白芨全數為巨噬細胞/肺模型、白茯苓有一條心肌細胞跨組織外推),證據一致性最高。
- 三個不同層級的介入(單體 gallic acid、同種萃取 EEAJ、近緣種萃取 ABE-M)在**不同實驗室、不同模型**下皆指向 TNF-α/IL-6(±MCP-1/TSLP)抑制,構成跨研究的收斂而非單一課題組的重複發表。

### 4.2 與臨床/跨藥材脈絡對照
- ABE-M 的 STAT3 抑制方向與臨床 AD 之 JAK/STAT 標靶生物製劑/小分子一致,呼應白芷、白朮的 STAT 家族收斂假說(完整假說展開見 `../paper_outline.md` Theme 1 / 六味合一版)。`[CITE: 待補 — JAK/STAT 抑制劑臨床背景文獻本 session 未收錄]`
- NF-κB p65 抑制(M11)與六味共通的 NF-κB/cytokine 抑制骨幹一致。`[DB: batch6_sota_review.md Theme 2]`

### 4.3 限制(Limitations register)
- **物種邊界**:M11(ABE-M,含 STAT3 發現)取材自 *Ampelopsis brevipedunculata*,與藥典基原 *A. japonica* 為近緣種而非同一物種——STAT3 抑制活性**不可未經保留地歸給** *A. japonica* 本身,須待同物種驗證。
- **Recall 樣本量小**:僅 2 條 GT claim,單一 claim 之判定不足以支撐強統計宣稱。
- **ChEMBL 對 gallic acid 之機制無新增佐證**:雖資料量最大,但靶點集中於表型/抗氧化,STAT/NF-κB 機制仍完全依賴文獻本身。
- **跨研究收斂 ≠ 直接比較**:三篇論文之模型(DNCB AD 小鼠、接觸性皮膚炎小鼠、HaCaT+DNCB)雖同屬皮膚發炎範疇,但誘發方式與終點指標不完全相同,不宜直接加總或視為同一實驗的重複驗證。

### 4.4 未來工作
- 針對 STAT3 假說做 *A. japonica*(基原種)本身之 STAT3 磷酸化驗證,以排除近緣種混淆。
- 檢視 gallic acid、EEAJ、ABE-M 三者是否可在同一體外模型中做劑量-反應/加成效應比較。

---

## 5. Conclusion
白蘞在 BHLA-18 六味藥中是證據密度與一致性最高的一味——三篇獨立論文、三個化合物/萃取層級,全數為直接皮膚/AD 相關模型,對 Word GT 完整命中(2/2),且額外浮現 STAT3 收斂訊號,使其同時是「最適合單獨投稿的一味藥」與「跨藥材 STAT 假說的關鍵拼圖之一」;但 STAT3 發現的近緣種來源(*A. brevipedunculata*)必須在任何後續引用中明確保留,不可與藥典基原 *A. japonica* 混同。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃
- **Table 1**:白蘞三篇論文基本資料(化合物/萃取、物種、模型、PMID)。
- **Table 2**:GT claim × recall 判定表(2 條,含前後對照)。
- **Fig 1**:三個化合物/萃取層級 → 共同下游(TNF-α/IL-6/MCP-1)收斂示意圖,STAT3 節點另外標出並註記物種來源。

## 附:建議投稿方向
- Ethnopharmacology 取向:*Journal of Ethnopharmacology*、*Phytomedicine*。
- 若強調「近緣種證據歸屬」方法論觀點:可作為 short report/correspondence 投遞 *Journal of Ethnopharmacology* 或 *Chinese Medicine*(BioMed Central)。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `HuZhou2021` | Hu, G., & Zhou, X. (2021). Gallic acid ameliorates atopic dermatitis-like skin inflammation through immune regulation in a mouse model. *Clinical, Cosmetic and Investigational Dermatology*. https://doi.org/10.2147/CCID.S327825 | M9, GT-白蘞-1(§3.1, 3.2) |
| `OhEtAl2022` | Oh, Y., Lee, H., Yang, B., Kim, S., Jeong, H., & Kim, H. (2022). Anti-inflammatory effects of ampelopsis japonica root on contact dermatitis in mice. *Chinese Journal of Integrated Traditional and Western Medicine*. PMID 35907172 | M10, GT-白蘞-2(§3.1, 3.2) |
| `BakEtAl2023` | Bak, S. G. et al. (2023). Effect of ampelopsis brevipedunculata (maxim.) trautv extract on a model of atopic dermatitis in HaCaT cells and mice. *Food Science & Nutrition*. https://doi.org/10.1002/fsn3.3610 | M11, STAT3 發現(§3.1, 3.3) |

> **背景引文缺口誠實註**:§4.2 涉及「JAK/STAT 標靶生物製劑臨床現況」之陳述,經核對 `batch4_references.bib` 未收錄對應背景文獻,已標記 `[CITE: 待補]`,定稿前須另行搜尋補入,不可挪用其他 session 之引用清單。

---
Files: `batch7_per_herb_outlines/paper_outline_bailian.md` | 交叉檔:`../batch6_mechanism_map.md`(M9–M11)、`../batch6_recall_comparison.md`(§三)、`../batch6_sota_review.md`(Theme 1)、`../paper_outline.md`(六味合一版,STAT 收斂假說完整展開處)
