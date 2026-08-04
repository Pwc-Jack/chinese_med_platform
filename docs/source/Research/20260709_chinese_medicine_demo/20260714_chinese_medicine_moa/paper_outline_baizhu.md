---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (2 of 6)"
herb: "白朮 Baizhu — Atractylodes macrocephala (Atractylenolide III)"
date: "2026-07-14"
status: "draft"
source: "batch6_mechanism_map.md (M1–M4) | batch6_recall_comparison.md §一 | batch6_sota_review.md Theme 1/2/4 | batch4_references_apa.md"
---

# Paper Outline — Atractylenolide III (Baizhu) Suppresses the TSLP–Mast-Cell–STAT Axis: A Citation-Correction Case Study in Atopic Dermatitis MoA Review

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質**: 單一藥材(白朮)之 MoA 文獻回顧 — 資料完全承接自本 session 既有全文精讀成果,**不重新搜尋文獻**。
> **與六味合一版的關係**: 白朮 ATL III 橫跨 STAT3/5/6 是六味合一版 STAT 收斂假說的核心支柱之一(三味中唯一單一藥材本身即橫跨三個 STAT 亞型);本篇聚焦白朮自身完整證據與引用錯誤更正案例,STAT 收斂假說僅作 Discussion 橫向連結。
> **為何白朮適合單獨成篇**: 是六味中**唯一有具體「錯誤引用被全文查證更正」案例**的藥材——原本支持核心宣稱的兩篇 PMID 完全文不對題,真正原始文獻需靠全文追溯找回,這本身是一則值得獨立呈現的方法學案例。

**Working title 候選**
- *Atractylenolide III (Baizhu) inhibits TSLP-induced mast cell activation via STAT3/5/6: correcting a misattributed citation chain*
- *When ground truth cites the wrong paper: a full-text recall audit of Atractylodes macrocephala's anti-inflammatory mechanism in atopic dermatitis*
- *From two irrelevant PMIDs to the real source: reconstructing Atractylenolide III's mast-cell STAT mechanism for AD*

**One-sentence thesis（Golden Thread）**
白朮的活性成分 Atractylenolide III(ATL III)在 TSLP 刺激的 HMC-1 肥大細胞中同時下調 **pSTAT6、MDM2 與 p-STAT3/5/6**,是 BHLA-18 六味藥中**唯一單一化合物本身即橫跨三個 STAT 亞型**的機制節點,方向與臨床已驗證的 AD JAK/STAT 標靶生物製劑一致;但這個核心宣稱在既有人工整理 ground truth 中原本引用的兩篇 PMID(潰瘍性結腸炎、非酒精性脂肪肝論文)**完全文不對題**,唯有透過全文深度查證才找回真正的原始文獻(Yoou et al. 2017),使白朮同時是本 Task B 證據最強的節點,也是「摘要層引用錯誤如何被全文查證揪出」的具體方法學案例。

---

## 1. Introduction

### 1.1 背景
- 白朮(*Atractylodes macrocephala*)為傳統健脾燥濕藥材,主要活性成分之一 Atractylenolide III(ATL III)已有多篇獨立文獻報告其抗發炎活性,涵蓋巨噬細胞、肥大細胞、氣喘肺組織等多種模型。`[DB: batch6_mechanism_map.md]`
- 既有人工整理 ground truth(Word §2)對白朮列有兩條 claim,其中一條(「下調 pSTAT6/MDM2 抑制 TSLP 誘導肥大細胞增殖」)是六味藥中**與 AD 病理最直接相關**的單一宣稱——TSLP 是 AD 的核心警報素(alarmin),此機制若成立,等於白朮直接命中 AD 的上游驅動節點。

### 1.2 問題陳述
- 2026-07-08 摘要層 pass 對此條 claim 引用了 PMID 35114907、35280674 作為支持文獻;但這兩篇經全文查證,分別是「潰瘍性結腸炎」與「非酒精性脂肪肝」研究,**完全未提及 TSLP、pSTAT6 或 MDM2**——摘要層篩選被文字表面相似度(可能是化合物名稱共現)誤導,產生了「引用存在但文不對題」的隱性錯誤,這種錯誤在僅讀摘要的流程中極難被發現。
- 若不追溯全文,此條 claim 會以「有引用支持」之姿被延續使用,而實際上支撐宣稱的真正實驗證據從未被讀過。

### 1.3 本文取徑
- 對白朮執行 PICO 化合物層級的 search→screen→export→fulltext→SOTA 全文深度管線,並針對此條 claim 做**逐一 PMID 核對**(讀取全文確認每篇是否真的支持宣稱內容,而非僅憑標題/摘要關鍵字比對)。`[DB: batch0_session_config.md]`

### 1.4 貢獻列點
1. 白朮的 **4 篇全文精讀機制記錄**(M1–M4),涵蓋肥大細胞、巨噬細胞、氣喘肺組織、腦缺血四種模型。`[DB: batch6_mechanism_map.md]`
2. 一個具體的**引用錯誤更正案例**:找回真正原始文獻 **PMID 28545868**(Yoou et al. 2017),並由獨立綜述(PMID 37241729)交叉佐證。`[DB: batch6_recall_comparison.md §一]`
3. 對 Word GT 白朮兩條 claim 的 recall 驗證:嚴格/寬鬆皆 2/2 = 100%,其中一條由 ⚠️(前次因誤引僅摘要層待補)升級為 ✅。
4. 白朮本身橫跨 **STAT3/5/6** 三個亞型(非僅單一 STAT 節點),是跨藥材 STAT 收斂假說中證據最集中的單一藥材。`[DB: batch6_sota_review.md Theme 1]`

---

## 2. Methods

### 2.1 研究對象
| 化合物 | 模型 | citation key | PMID |
|---|---|---|---|
| Atractylenolide III | TSLP 刺激 HMC-1 肥大細胞 | MSEtAl2017 | 28545868 |
| Atractylenolide III | PMA/A23187 刺激 HMC-1 肥大細胞(IL-6/組織胺) | THEtAl2011 | 21302967 |
| Atractylenolide III | LPS-RAW264.7 巨噬細胞;哮喘肺組織;腦缺血 | ZEtAl2023 | 37241729 |

### 2.2 PICO 模板
沿用六味共用模板(Population=keratinocyte/mast cell/AD 動物模型;Intervention=Atractylenolide III;Comparison=vehicle;Outcome=分子標的+方向+cytokine;Setting=in-vitro+in-vivo;Timeframe 2010–2026)。`[DB: batch0_session_config.md]`

### 2.3 引用查證流程(本篇方法學重點)
- 對 2026-07-08 版本引用之 PMID 35114907、35280674 進行全文核對:確認標題、摘要、關鍵詞完全不涉及 TSLP/pSTAT6/MDM2/肥大細胞。
- 以化合物名(Atractylenolide III)+ 機制關鍵詞(TSLP、STAT6、mast cell)重新搜尋,鎖定真正原始文獻 PMID 28545868,取得全文確認逐字機制吻合。`[DB: batch3_screening_results.md]`

### 2.4 Recall 驗證設計
- Ground truth:Word §2 白朮 2 條原子化 claim。
- 判定量尺:✅完整/⚠️部分/❌未命中;嚴格 vs. 寬鬆 recall。
- 前次基準:2026-07-08 摘要層 pass(白朮判定為 ⚠️ 部分命中,因引用文不對題)。`[DB: batch6_recall_comparison.md §一]`

### 2.5 可複現性
Raw JSON、全文 markdown(`batch5_full_text/MSEtAl2017.md`、`THEtAl2011.md`、`ZEtAl2023.md`)全數存檔備查。

---

## 3. Results

### 3.1 機制表(M1–M4,承 `batch6_mechanism_map.md`)

| # | 化合物 | 機制 | 模型 | PMID | 備註 |
|---|---|---|---|---|---|
| M1 | ATL III | **下調 pSTAT6+MDM2 → 抑制 TSLP 誘導 HMC-1 肥大細胞增殖**;↓p-STAT3/5/6、IL-13;↓IL-6/IL-1β/TNF-α/IL-8;↓Bcl2/proCaspase-3、↑p53/Caspase-3/cleaved PARP | TSLP-HMC-1 肥大細胞 | 28545868 | ⚠️**更正來源**:取代前次誤引 PMID 35114907/35280674;直接 AD/肥大細胞/TSLP 軸,tier 1 |
| M2 | ATL III | ↓IL-6 分泌與組織胺釋放;抑制 p38/JNK/NF-κB/caspase-1/RIP2 | PMA/A23187-HMC-1 肥大細胞 | 21302967 | 同細胞株,不同上游機制,佐證肥大細胞軸 |
| M3 | ATL III | ↓NO/TNF-α/IL-6/PGE2 經 MAPK/NF-κB(ERK1/2、p38、JNK1/2) | LPS-RAW264.7 巨噬細胞 | 37241729 | 巨噬細胞模型,非皮膚;**對應 Word GT-白朮-1** |
| M4 | ATL III | ↓STAT3 表現(哮喘肺組織);JAK2/STAT3/Drp1(腦缺血) | 動物模型(非皮膚) | 37241729 | **STAT 家族收斂延伸**:白朮打 STAT3+STAT6,非皮膚模型 |

### 3.2 Recall 驗證結果:引用更正使 ⚠️→✅
| GT# | Word §2 claim | 判定 | 證據 | vs. 前次 |
|---|---|---|---|---|
| GT-白朮-1 | ATL III 抑 NO/TNF-α/IL-6/PGE2(MAPK/NF-κB) | ✅ | M3 逐字命中(綜述 Table 1 原始 ref) | 維持 ✅ |
| GT-白朮-2 | 下調 pSTAT6/MDM2 抑 TSLP 誘導肥大細胞 | ✅ | **M1 由更正真源 28545868 完整重建** | **⚠️→✅ 升級**,前次引用文不對題僅摘要層待補 |

**白朮 recall:嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**。`[DB: batch6_recall_comparison.md §一]`

### 3.3 引用更正案例的完整鏈路
1. 前次(2026-07-08)摘要層版本引用 PMID 35114907(潰瘍性結腸炎)、35280674(NAFLD)支持「ATL III 下調 pSTAT6/MDM2 抑制 TSLP 誘導肥大細胞」。
2. 全文查證後確認:兩篇皆不提 TSLP/pSTAT6/MDM2/肥大細胞,判定為誤引。
3. 以機制關鍵詞重新搜尋,找到 **PMID 28545868**(Yoou et al. 2017, *Food and Chemical Toxicology*),全文逐字確認 pSTAT6+MDM2 下調機制。
4. 交叉佐證:獨立綜述(PMID 37241729)引用同一機制,並進一步報告 ATL III 於氣喘模型抑制 STAT3、於腦缺血模型作用於 JAK2/STAT3/Drp1。`[DB: batch6_mechanism_map.md]`

### 3.4 STAT 家族收斂:白朮單一藥材橫跨 STAT3/5/6
- M1 顯示 ATL III 同時下調 **p-STAT3、STAT5、STAT6**(非僅 GT 原述之 pSTAT6),M4 獨立報告 ATL III 於哮喘模型抑制 STAT3、於腦缺血模型作用 JAK2/STAT3/Drp1 軸。`[DB: batch6_sota_review.md Theme 1]`
- 這使白朮成為六味中**唯一單一化合物本身即橫跨三個 STAT 亞型**的節點,與白芷(STAT3 單點)、白蘞(STAT3+SOCS3)共同構成三味藥收斂假說,但白朮貢獻的 STAT 廣度最大。

### 3.5 ChEMBL Layer-2 交叉核對
ATL III 於 ChEMBL(CHEMBL486961)雖 0 筆 curated mechanism,但有 **39 筆 bioactivity records**,其中 **10 筆為 HMC1 人類肥大細胞活性記錄**——直接獨立佐證 M1/M2 所用之肥大細胞株;另有 5-lipoxygenase、COX-1 靶點記錄,佐證類花生酸抗發炎軸。`[DB: batch6_mechanism_map.md]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 白朮是本 Task B **唯一有具體「錯誤引用鏈路」可完整重建**的藥材:從「摘要層引用文不對題」到「全文查證找回真源」到「獨立綜述交叉佐證」,三個環節皆有紀錄可查,是一則完整的方法學案例,而非僅是「recall 數字提升」的抽象陳述。
- ATL III 同時作用於 TSLP(AD 上游警報素)與 STAT3/5/6(下游轉錄),使其成為六味中與 AD 病理鏈路最直接吻合的單一化合物。

### 4.2 與臨床脈絡對照
- pSTAT6 下調的方向與 Dupilumab(IL-4Rα 單抗,下游作用於 STAT6)之臨床機制方向一致;STAT3 下調則呼應口服/外用 JAK 抑制劑之標靶。此為方向性呼應,非機轉等價聲稱。`[CITE: 待補 — 臨床 JAK/STAT 抑制劑背景文獻本 session 未收錄]`
- 完整跨藥材 STAT 收斂假說(白芷+白朮+白蘞)之全貌見 `../paper_outline.md` Theme 1。

### 4.3 限制(Limitations register)
- M3/M4 之機制(NO/TNF-α/IL-6/PGE2 經 MAPK/NF-κB;STAT3 於氣喘/腦缺血模型)皆非皮膚特異模型,僅 M1/M2(肥大細胞)具 AD 直接相關性。
- 引用更正案例僅涵蓋此一條 GT claim,不代表 Word §2 其餘白朮相關陳述皆有類似問題;本文不對未涉及之陳述做延伸推論。
- ChEMBL 佐證雖有肥大細胞活性記錄,但無 STAT/NF-κB 分子靶點結合數據,機制細節仍完全依賴文獻本身。

### 4.4 未來工作
- 針對 ATL III 之 STAT3/5/6 同時抑制做劑量-反應與時序驗證,釐清是否為單一上游事件(如 JAK 抑制)所致的下游連鎖反應,或為獨立平行機制。
- 建議對本 session 其餘 claim 也做同等的「逐 PMID 全文核對」,而非僅信任摘要層或標題關鍵字比對。

---

## 5. Conclusion
白朮的 Atractylenolide III 在 TSLP-肥大細胞軸同時下調 pSTAT6、MDM2 與 STAT3/5/6,是 BHLA-18 六味藥中與 AD 病理最直接吻合、且單一化合物 STAT 收斂範圍最廣的節點;但這個核心宣稱能被驗證,仰賴的是全文深度查證揪出並更正了一條摘要層引用文不對題的錯誤——這提醒我們,人工整理文件的「有引用」不等於「引用被讀過、且真的支持宣稱」。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃
- **Table 1**:白朮 3 篇論文基本資料(模型、PMID、機制)。
- **Table 2**:GT claim × recall 判定表(2 條,含前後對照)。
- **Table 3**:引用更正案例對照表(原引用 PMID / 內容不符原因 / 更正後真源 / 交叉佐證來源)。
- **Fig 1**:ATL III → TSLP-HMC-1 肥大細胞 → pSTAT6/STAT3/5/6 → 下游 cytokine 的機制示意圖。

## 附:建議投稿方向
- Ethnopharmacology / MoA 取向:*Journal of Ethnopharmacology*、*Phytomedicine*。
- 若強調「引用查證方法學」角度:可作為 short report/methods correspondence 投遞 *Research Integrity* 相關期刊,或作為本文 Discussion 的方法學亮點併入主投稿。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `MSEtAl2017` | Yoou, M. S. et al. (2017). Ameliorative effect of atractylenolide III in the mast cell proliferation induced by TSLP. *Food and Chemical Toxicology*. https://doi.org/10.1016/j.fct.2017.05.042 | M1, GT-白朮-2, 更正真源(§3.1, 3.2, 3.3) |
| `THEtAl2011` | Kang, T. H. et al. (2011). Blockade of IL-6 secretion pathway by the sesquiterpenoid atractylenolide III. *Journal of Natural Products*. https://doi.org/10.1021/np100686a | M2(§3.1) |
| `ZEtAl2023` | Zhu, X. et al. (2023). Chemical constitution, pharmacological effects and the underlying mechanism of atractylenolides: A review. *Molecules*. https://doi.org/10.3390/molecules28103987 | M3, M4, GT-白朮-1, STAT 收斂佐證(§3.1, 3.2, 3.4) |

> **背景引文缺口誠實註**:§4.2 涉及「JAK/STAT 標靶生物製劑臨床現況」之陳述,經核對 `batch4_references.bib` 未收錄對應背景文獻,已標記 `[CITE: 待補]`,定稿前須另行搜尋補入。

---
Files: `batch7_per_herb_outlines/paper_outline_baizhu.md` | 交叉檔:`../batch6_mechanism_map.md`(M1–M4)、`../batch6_recall_comparison.md`(§一)、`../batch6_sota_review.md`(Theme 1)、`../paper_outline.md`(六味合一版)
