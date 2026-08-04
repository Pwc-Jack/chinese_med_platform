---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (4 of 6)"
herb: "白芨 Baiji — Bletilla striata (Coelonin / Militarine)"
date: "2026-07-14"
status: "draft"
source: "batch6_mechanism_map.md (M5–M8) | batch6_recall_comparison.md §二 | batch6_sota_review.md Theme 2/4 | batch4_references_apa.md"
---

# Paper Outline — Coelonin and Militarine (Baiji): A Real but General Anti-Inflammatory Constituent, Skin-Specificity Unproven

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質**: 單一藥材(白芨)之 MoA 文獻回顧 — 資料完全承接自本 session 既有全文精讀成果,**不重新搜尋文獻**。
> **為何白芨需要謙抑框架**: 白芨是六味中唯一一味「Word GT 兩條 claim 皆完整命中(2/2),但全數證據落在巨噬細胞/急性肺損傷/微膠細胞模型」的藥材——命中 ground truth 不等於具備皮膚級證據,這正是本篇要誠實呈現的核心張力,而非包裝成「白芨對 AD 有效」的過度宣稱。

**Working title 候選**
- *Coelonin and militarine from Bletilla striata: complete ground-truth recall, zero skin-specific evidence*
- *When hitting the target isn't the same as proving relevance: a tier-3 anti-inflammatory reconstruction of Baiji's documented MoA*
- *Bletilla striata's NF-κB/PTEN axis is real and reproducible — but has never been tested in skin*

**One-sentence thesis（Golden Thread）**
白芨的兩個活性成分 coelonin 與 militarine,在既有人工整理 ground truth 的兩條 claim 上皆獲得全文層級的完整命中(2/2)——coelonin 經 NF-κB p65 抑制 + PTEN/AKT 恢復降低 IL-1β/IL-6/TNF-α,並在急性肺損傷模型中透過成分敲除法量化驗證;militarine 則在 PM2.5 誘導的微膠細胞模型中展現抗發炎活性——但**四篇全文追溯到的實驗模型全部是巨噬細胞、急性肺損傷或微膠細胞,沒有一篇使用皮膚、角質細胞或 AD 動物模型**;這使白芨成為本 Task B 中「recall 命中率」與「皮膚證據強度」出現最大落差的藥材,其在 documented MoA 中的定位應誠實措辭為「泛抗發炎成分,皮膚特異性未證」,而非與白蘞、白朮並列為皮膚導向證據。

---

## 1. Introduction

### 1.1 背景
- 白芨(*Bletilla striata*)為傳統收斂止血藥材,主要活性成分 coelonin、militarine 已有多篇獨立文獻報告其抗發炎活性;既有人工整理 ground truth(Word §2)對白芨列有兩條 claim,皆以「抑制 cytokine」為核心描述。`[DB: batch6_recall_comparison.md §二]`

### 1.2 問題陳述
- Word §2 的兩條 claim 文字本身正確(coelonin/militarine 確實抑制 IL-1β/IL-6/TNF-α),摘要層與全文層皆判定完整命中——但這種「命中」掩蓋了一個關鍵問題:**支持這兩條 claim 的全部四篇論文,實驗模型分別是 RAW264.7 巨噬細胞、LPS 急性肺損傷小鼠、PM2.5 誘導 BV-2 微膠細胞**,沒有一篇涉及皮膚、角質細胞或 AD 相關模型。
- 若僅以「recall 命中與否」評估藥材證據強度,白芨會與白蘞、白朮(皆有直接皮膚/AD 模型)被同等看待,但兩者的證據等級實際上有本質差異。

### 1.3 本文取徑
- 對白芨執行 PICO 化合物層級的全文深度管線,並在 recall 判定之外,額外標註每條機制證據的**模型組織別**,作為證據分層(evidence tier)的依據,而非僅以 recall 命中與否論斷。`[DB: batch0_session_config.md]`

### 1.4 貢獻列點
1. 白芨的 **4 篇全文精讀機制記錄**(M5–M8),涵蓋巨噬細胞、急性肺損傷、微膠細胞三種非皮膚模型。`[DB: batch6_mechanism_map.md]`
2. 對 Word GT 白芨兩條 claim 的 recall 驗證:嚴格/寬鬆皆 2/2 = 100%,深度加強(補上 NF-κB/PTEN/AKT 分子細節與成分敲除法驗證)。
3. 一個明確的**證據分層警示**:白芨命中 GT 但全數落於 evidence tier 3(泛用非皮膚模型),與白蘞、白朮的 tier 1 形成對照。`[DB: batch6_sota_review.md Theme 2]`
4. 誠實的措辭建議:白芨在配方 documented MoA 中應定位為「一般性抗發炎成分,皮膚特異性未證」,不應與皮膚導向證據並列陳述而不加區分。

---

## 2. Methods

### 2.1 研究對象
| 化合物 | 機制軸 | 模型 | citation key | PMID |
|---|---|---|---|---|
| Coelonin | NF-κB p65 / PTEN-AKT | RAW264.7 巨噬細胞 | FEtAl2019 | 31500401 |
| Coelonin + batatasin III | NF-κB p65(成分敲除驗證) | LPS 急性肺損傷小鼠 | CEtAl2021 | 33776576 |
| Militarine(+coelonin 代謝物) | NF-κB(PM2.5 誘導) | BV-2 微膠細胞 | XEtAl2024 | 38293334 |

### 2.2 PICO 模板
沿用六味共用模板,Intervention=coelonin/militarine;本篇特別在 Outcome 欄位額外標註「模型組織別是否為皮膚相關」作為證據分層依據。`[DB: batch0_session_config.md]`

### 2.3 證據分層方法(本篇方法學重點)
- 對每一篇支持 cytokine 抑制宣稱的論文,核對其 Methods 段落的細胞株/動物模型類型,並依 `batch6_sota_review.md` Theme 2 之 tier 分層標準(tier 1 直接皮膚/AD 模型、tier 2 疾病相關非皮膚模型、tier 3 泛用巨噬細胞/肺/微膠細胞模型)歸類。`[DB: batch6_sota_review.md Theme 2]`

### 2.4 Recall 驗證設計
- Ground truth:Word §2 白芨 2 條原子化 claim。
- 前次基準:2026-07-08 摘要層 pass(白芨兩條皆記為 ✅ 完整命中)。`[DB: batch6_recall_comparison.md §二]`

### 2.5 可複現性
Raw JSON、全文 markdown(`batch5_full_text/FEtAl2019.md`、`CEtAl2021.md`、`XEtAl2024.md`)全數存檔備查。

---

## 3. Results

### 3.1 機制表(M5–M8,承 `batch6_mechanism_map.md`)

| # | 化合物 | 機制 | 模型 | PMID | 備註 |
|---|---|---|---|---|---|
| M5 | Coelonin | ↓LPS 誘導 IL-1β/IL-6/TNF-α(2.5 μg/mL)經 **NF-κB p65 抑制**(阻斷核轉位)、↓iNOS/COX2;回復 PTEN 活性 → 負調控 PI3K/AKT | RAW264.7 巨噬細胞 | 31500401 | tier 3,非皮膚特異;**對應 Word GT-白芨-1** |
| M6 | Coelonin | (PTEN 依賴)阻斷 p27Kip1 降解 → G1 細胞週期停滯(抗巨噬細胞增殖) | RAW264.7 巨噬細胞 | 31500401 | 機制輔證;巨噬細胞 |
| M7 | Coelonin(EFBS 效應部位)+ batatasin III | ↓IL-1β/IL-6/MCP-1/TNF-α;↓iNOS/COX2/NF-κB p65;阻斷 p65 核轉位;成分敲除法驗證 | LPS 急性肺損傷小鼠 | 33776576 | tier 3,急性肺損傷模型,非皮膚 |
| M8 | Militarine(+代謝物 coelonin) | ↓PM2.5 誘導 IL-1/TNF-α,減緩 NF-κB 活化與細胞遷移 | BV-2 微膠細胞 | 38293334 | tier 3,多靶點,皮膚特異性弱;**對應 Word GT-白芨-2** |

### 3.2 Recall 驗證結果:2/2 完整命中,但全數 tier 3
| GT# | Word §2 claim | 判定 | 證據 | vs. 前次 |
|---|---|---|---|---|
| GT-白芨-1 | coelonin 抑 LPS 誘導 IL-1β/IL-6/TNF-α | ✅ | M5 逐字命中(Word 引同篇 31500401);全文再補 NF-κB/PTEN 分子細節 + 第二篇 CEtAl2021 敲除驗證 | 維持 ✅(深度加強) |
| GT-白芨-2 | militarine 抗發炎、多靶點 | ✅ | M8 綜述確認 militarine 抗發炎(+代謝物 coelonin 之 NF-κB 機制) | 維持 ✅ |

**白芨 recall:嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**。`[DB: batch6_recall_comparison.md §二]`

> **關鍵備註**:白芨兩條 GT 皆命中,但**全部為肺/巨噬細胞/微膠細胞模型,無皮膚特異證據**——recall 命中不等於皮膚證據強度。`[DB: batch6_recall_comparison.md §二]`

### 3.3 全文深度帶來的分子細節加強(而非模型類型改變)
- 與 2026-07-08 摘要層版本相比,本次全文精讀補上的是**分子機制細節**(NF-κB p65 核轉位阻斷、PTEN/AKT 負調控、p27Kip1/G1 細胞週期停滯、EFBS 成分敲除法量化四成分貢獻),但**沒有任何一篇新找到的全文把模型從巨噬細胞/肺/微膠細胞換成皮膚相關模型**——這是白芨與白朮、白茯苓「recall 升級同時伴隨模型類型改善」的關鍵差異。`[DB: batch6_mechanism_map.md]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 白芨的 NF-κB p65/PTEN-AKT 機制是**真實且經多篇獨立論文、含成分敲除法驗證的**扎實抗發炎證據——這一點不應被否定;但其證據的**適用範圍**僅限於巨噬細胞、肺損傷、微膠細胞等泛發炎情境,尚未有任何研究將其應用於皮膚或 AD 相關模型。
- 這是全文深度審查的另一種價值:**不誇大**已命中 GT 的證據,誠實標註其證據邊界,避免「命中 = 皮膚有效」的過度推論在配方敘事中被默認接受。

### 4.2 與臨床/跨藥材脈絡對照
- 白芨命中的 IL-1β/IL-6/TNF-α(±MCP-1)四重奏,與六味共通的 NF-κB/cytokine 抑制骨幹方向一致(見 `../paper_outline.md` Theme 2),但白芨是**唯一沒有任何 tier 1/tier 2 證據支撐**的核心藥材,與白蘞(三個 tier 1)、白朮(tier 1 於肥大細胞/TSLP)形成鮮明對比。
- 白芨的定位若要用於配方敘事,應與「已在皮膚/AD 模型驗證」的藥材明確區分措辭,例如標註為「機制上可能有貢獻的一般性抗發炎成分,皮膚適用性待驗證」。

### 4.3 限制(Limitations register)
- **四篇全文皆非皮膚/角質細胞模型**:RAW264.7 巨噬細胞(M5, M6)、LPS 急性肺損傷小鼠(M7)、BV-2 微膠細胞(M8),無一涉及皮膚屏障、角質細胞分化或 AD 特異性終點。
- Coelonin 在 ChEMBL 幾乎無結構化資料(僅 1 筆 RAW264.7 記錄),Layer-2 交叉核對未能提供額外佐證。`[DB: batch6_mechanism_map.md]`
- 「命中 GT」與「皮膚證據強度」是兩個獨立的評估維度,本文的 recall 數字(2/2)不應被解讀為「白芨對 AD 的療效證據與白蘞、白朮同等」。

### 4.4 未來工作
- 建議針對 coelonin/militarine 補做角質細胞(如 HaCaT)或 AD 動物模型的直接驗證,以確認現有 NF-κB/PTEN 機制是否可外推至皮膚情境。
- 若配方敘事需要引用白芨,建議在文字上明確加註「機制證據來自非皮膚模型」的但書,而非省略此限制。

---

## 5. Conclusion
白芨的 coelonin 與 militarine 對既有人工 ground truth 的兩條 claim 皆完整命中,且全文深度補上了扎實的 NF-κB p65/PTEN-AKT 分子機制與成分敲除法驗證——這是真實、可重複的抗發炎證據。但誠實地說,支撐這些證據的四篇論文全數使用巨噬細胞、急性肺損傷或微膠細胞模型,沒有一篇是皮膚或 AD 相關模型。白芨的價值在於「命中 GT 的方法學完整性」,而非「已證實的皮膚療效」——這正是本文希望呈現、也是配方敘事中容易被忽略的區別。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃
- **Table 1**:白芨 3 篇論文基本資料(化合物、模型組織別、PMID)。
- **Table 2**:GT claim × recall 判定表(2 條)。
- **Table 3**:證據分層對照表(白芨 vs. 白蘞/白朮 之 tier 分布),視覺化呈現「命中 GT ≠ 皮膚證據」的核心論點。
- **Fig 1**:Coelonin → NF-κB p65/PTEN-AKT → 下游 cytokine 機制示意圖,標註「未曾於皮膚模型驗證」的警示框。

## 附:建議投稿方向
- 若维持正面框架:*Journal of Ethnopharmacology*、*Phytomedicine*(需在 Discussion 明確揭露非皮膚模型限制)。
- 若強調「recall 命中 ≠ 皮膚證據」之方法學角度:可作為 methods/critical-appraisal correspondence,投遞著重系統性文獻回顧方法學的期刊或期刊之 letters 欄目。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `FEtAl2019` | Jiang, F. et al. (2019). Coelonin, an anti-inflammation active component of bletilla striata and its potential mechanism. *International Journal of Molecular Sciences*. https://doi.org/10.3390/ijms20184422 | M5, M6, GT-白芨-1(§3.1, 3.2) |
| `CEtAl2021` | Zhang, C. et al. (2021). Anti-inflammatory effect fraction of bletilla striata and its protective effect on LPS-induced acute lung injury. *Mediators of Inflammation*. https://doi.org/10.1155/2021/6684120 | M7(§3.1) |
| `XEtAl2024` | Jia, X. et al. (2024). Advances in militarine: Pharmacology, synthesis, molecular regulation and regulatory mechanisms. *Heliyon*. https://doi.org/10.1016/j.heliyon.2024.e24341 | M8, GT-白芨-2(§3.1, 3.2) |

---
Files: `batch7_per_herb_outlines/paper_outline_baiji.md` | 交叉檔:`../batch6_mechanism_map.md`(M5–M8)、`../batch6_recall_comparison.md`(§二)、`../batch6_sota_review.md`(Theme 2)、`../paper_outline.md`(六味合一版)
