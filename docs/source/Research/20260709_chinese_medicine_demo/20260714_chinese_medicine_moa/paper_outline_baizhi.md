---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (baizhi — cross-file reconstruction, not one of the six 2026-07-14 pipeline herbs)"
herb: "白芷 Baizhi — Angelica dahurica (Imperatorin / Phellopterin)"
date: "2026-07-14"
status: "draft"
source: "Word GT 原文 `../../Mechanism of chronic inflammatory skin diseases.docx` §2 白芷段落(Part A/B/C)| `../../Mechanism_of_chronic_inflammatory_skin_diseases_REBUILT.docx` | `../../FINAL_ground_truth_reconstruction_report.md` | `../../TASK_B_remaining4_moa_and_recall.md` | `../../REPORT_layer3_docking.md` | 本 session `batch6_sota_review.md` Theme 1、`batch6_recall_comparison.md` §七、`paper_outline.md`、`batch6_knowledge_graph.canvas`(僅其中對白芷的既有交叉引用)| 2026-07-14 現場 PubMed/PMC 獨立核對(WebFetch/WebSearch)"
excludes: "依指示不參考 `../../20260708_baizhi-phellopterin-moa/` 內部 step0–step6 原始資料——該 session 之逐步 search/screen/fulltext/sota 產物與逐條 GT claim 判定表不在本文引用範圍"
---

# Paper Outline — Phellopterin/Imperatorin (Baizhi) Blocks the IL-4–STAT3–TSLP/IL-33 Axis in Keratinocytes: Reconstructing the Seed Node of a Cross-Herb STAT Convergence Hypothesis and Closing an Open Citation Gap

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),依使用者指示**不參考** `../20260708_baizhi-phellopterin-moa/`(白芷原始 POC session)內部資料,改以該 POC session 以外、已跨文件重複出現的既有確認文件 + 本文撰寫時現場獨立核對之 PubMed 紀錄重建。
> **性質**: 單一藥材(白芷)之 MoA 文獻回顧 — **資料重建**,非本 session 自產之全文精讀,亦非直接複製 POC session 產物。
> **與六味合一版的關係**: 白芷 Phellopterin→STAT3 是本 session `../paper_outline.md` 所述 STAT 家族跨藥材收斂假說(白朮/白蘞)的**起點節點**;本篇聚焦白芷自身證據的重建與一個既有引用缺口的具體化,STAT 收斂假說完整版仍以六味合一版為準。
> **為何白芷適合單獨成篇**: 是六味藥 GT 段落中**唯一同時具備三層獨立文獻證據**(全身動物模型 Part A、角質細胞分子機制 Part B、趨化因子 Part C)的藥材,且其一段已知的「未抓到文獻」缺口,本文首次現場核對出具體 PMID。

**Working title 候選**
- *Phellopterin (Baizhi) blocks IL-4-induced STAT3 activation in keratinocytes: reconstructing the founding node of a cross-herb STAT convergence hypothesis in atopic dermatitis*
- *From an aggregate recall number to a named citation: closing the Angelicae Dahuricae Radix reference gap in a traditional-formula mechanism dossier*
- *Two compounds, two evidence tiers: Imperatorin's systemic anti-allergic profile versus Phellopterin's keratinocyte-STAT3 mechanism in Baizhi (Angelica dahurica)*

**One-sentence thesis（Golden Thread）**
白芷的人工整理 ground truth 段落其實由三篇獨立論文構成三個證據層次——全身層級的 ADR/DNCB 動物模型(Part A)、角質細胞分子層級的 Phellopterin 抑制 IL-4 誘導 STAT3 活化以壓制 TSLP/IL-33 轉錄(Part B)、趨化因子層級的 ADR/塵蟎模型降低 TARC/MDC(Part C)——但先前僅以聚合 recall 數字(嚴格 44%、寬鬆 78%)呈現,其中一段「未抓到」的缺口從未被具體點名;本文在不重跑白芷 pipeline、亦不引用被排除之原始 POC session 內部檔案的前提下,以人工 GT 原文為骨架、以跨文件重複確認的 PMID 為錨點,現場核對出該缺口的真實來源(PMID 28173791),並進一步拆解先前被壓縮為單句概括的 Imperatorin「延伸分支」四篇文獻,發現其中僅一篇真正涉及 STAT3(且是癌症惡病質的跨疾病證據,非皮膚),藉此鞏固白芷作為 BHLA-18 三味藥 STAT 收斂假說起點節點的證據品質,同時誠實標出本文因資料邊界限制而無法提供的部分(逐條 claim 判定表、全文精讀、ChEMBL 交叉核對)。

---

## 1. Introduction

**目標**:建立「為什麼白芷值得以資料溯源透明的方式獨立成篇」的論證鏈,並誠實劃定本文與被排除 POC session 的資料邊界。

### 1.1 背景
- 白芷(*Angelica dahurica*)藥典記載主要成分為 Imperatorin(歐前胡素);人工整理 ground truth 文件(`Mechanism of chronic inflammatory skin diseases.docx` §2)以三段式描述其抗發炎活性,分別對應三篇獨立論文:全身/組織層級的 ADR(Angelicae Dahuricae Radix)DNCB 誘導 AD 樣皮膚病灶小鼠模型(Part A)、角質細胞分子層級的純化合物 Phellopterin 機制(Part B)、與趨化因子層級的 ADR 塵蟎誘導模型(Part C)。`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]`
- 白芷同時是本 BHLA-18 六味藥 **STAT 家族跨藥材收斂假說**最早確立的起點:本 session(`20260714_taskB_herbs_moa`)對白朮(ATL III→STAT3/5/6)、白蘞(Ampelopsis 萃取→STAT3)的收斂發現,方法學上都是在「延伸並深化」白芷已建立的 Phellopterin→STAT3 假說。`[DB: batch6_sota_review.md Theme 1]` `[DB: batch6_knowledge_graph.canvas]`

### 1.2 問題陳述
- 白芷的原始全文精讀與逐條 recall 判定發生在一個更早、獨立的 POC session,依使用者指示,其內部 step0–step6 逐步檔案(search/screen/fulltext/sota 產物、逐條 GT claim ✅/⚠️/❌ 判定表)不在本文引用範圍。這使得目前可查閱的白芷資料只剩三種:(a) 人工 GT 原文本身、(b) 跨文件重複出現的聚合統計與少數 PMID、(c) 本 session 對白芷的橫向交叉引用(僅限 STAT 收斂假說)。由此產生三個具體問題:
	1. **聚合層級遮蔽細節**:現存文件僅報告「9 條 claim、嚴格 recall 44%(4/9)、寬鬆 78%(7/9)」,看不到逐條命中內容。`[SRC: ../../FINAL_ground_truth_reconstruction_report.md]`
	2. **已知缺口從未具名**:2 條 ❌ 均來自 Part A 的 ADR/DNCB 論文(文件稱「文獻5」),但所有可查閱文件都只以「未抓到」帶過,從未給出具體 PMID 或標題。`[SRC: ../../TASK_B_remaining4_moa_and_recall.md]`
	3. **延伸分支的概括過度壓縮**:`Mechanism_of_chronic_inflammatory_skin_diseases_REBUILT.docx` 對 Imperatorin 的「延伸/超越原文」分支,用一句「mast-cell stabilization, IgE suppression and cross-organ STAT3 inhibition」概括 4 篇 PMID,但這四篇論文的模型與機制彼此差異甚大,概括方式有與本 session 對白朮引用鏈揭露的「摘要層概括掩蓋機制差異」相同類型的風險。`[SRC: ../../Mechanism_of_chronic_inflammatory_skin_diseases_REBUILT.docx]`

### 1.3 本文取徑
- 本篇**不**重跑白芷的 search→screen→fulltext pipeline(該深度已存在於被排除的 POC session,不重複勞動,亦不逾越使用者設下的資料邊界)。改採兩階段重建:
	1. 以人工 GT 原文(Part A/B/C 逐字段落 + Active Ingredients 對照表)作為敘述骨架與唯一的人工原始資料;
	2. 對「已知但無 PMID 的缺口」與「被壓縮的延伸分支」,於 2026-07-14 現場以 PubMed/PMC 頁面獨立核對(非資料庫批次查詢、非任何既有 pipeline 步驟),取得具體 PMID、期刊、年份與逐篇機制拆解。
- 全文以三種標籤標注出處,取代六味合一版原本的兩種標籤:`[DB: file]`(本 session 內部資料)、`[SRC: file]`(本 session 外、非被排除資料夾之既有確認文件,含 Word GT 原文)、`[VERIFY: PMID]`(本文撰寫時現場獨立核對之 PubMed/PMC 紀錄,標題/摘要層級,非全文)。

### 1.4 貢獻列點
1. 白芷 Word GT §2 三段式(Part A/B/C)敘述之完整逐字重建與 PMID 對照,是六味藥中唯一同時具備「全身動物模型」+「角質細胞分子機制」+「趨化因子」三層獨立文獻佐證的藥材。`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]`
2. 首次為「文獻5未抓到」的既有缺口賦予具體來源:2026-07-14 現場核對鎖定 **PMID 28173791**(Ku et al., 2017, *BMC Complementary and Alternative Medicine*),其標題、模型(DNCB 誘導 AD 樣皮膚病灶 BALB/c 小鼠)、指標(IgE/IL-6/IL-10/IL-12、皮膚厚度、脾臟重量、WBC、CD4+/肥大細胞浸潤、IL-4/IL-6/TNF-α mRNA)與 Word GT Part A 逐項吻合。`[VERIFY: PMID 28173791]` 註:能否把 recall 由 44% 實際推高,需要另一輪逐條 claim 比對,超出本文範圍(見 §4.4)。
3. 對 Imperatorin「延伸分支」4 篇 PMID 的逐篇拆解,更正 Rebuilt GT 文件的單句概括:僅 **1 篇**(32413482)真正涉及 STAT3,且是癌症惡病質/肌肉萎縮模型的跨疾病外推,非皮膚/AD 證據;**1 篇**(35483187)研究對象其實是**合成 imperatorin 衍生物**而非天然化合物本身;其餘 2 篇分屬肥大細胞 FcεRI/IgE 機制(30800677)與缺血性腦中風微膠細胞神經發炎(34674376),皆與 STAT3 無關。`[VERIFY: PMID 30800677, 34674376, 35483187, 32413482]`
4. 鞏固白芷作為 STAT 家族跨藥材收斂假說「起點節點」的證據品質:角質細胞層級的 Phellopterin→STAT3(36179418,tier 1、直接 AD 相關)之外,imperatorin→STAT3(32413482)在完全不同疾病模型中提供了「此分子家族本來就具備 STAT3 結合能力」的跨疾病獨立佐證(tier 2、支援性但非直接)。`[DB: batch6_sota_review.md Theme 1]` `[VERIFY: PMID 32413482]`
5. 誠實的方法邊界宣告:本文不含白芷專屬的 search/screen/fulltext 逐步 session 檔案(被排除)、不含逐條 GT claim ✅/⚠️/❌ 判定表(僅聚合統計可查)、不含 ChEMBL layer-2 交叉核對、不含 7 篇核對文獻的全文精讀(僅標題/摘要層級)。

> **溯源標籤說明**:`[DB: file]` 本 session(`20260714_taskB_herbs_moa`)內部資料;`[SRC: file]` 該 session 以外、`../../`(`20260709_chinese_medicine_demo/`)下既有且非被排除資料夾之確認文件;`[VERIFY: PMID]` 本文撰寫時(2026-07-14)現場透過 PubMed/PMC 頁面獨立核對之紀錄,標題/摘要層級,尚未取得全文。

---

## 2. Methods

**目標**:讓讀者能照做重建;每一步都對應一個可稽核的來源,且明確標示哪些步驟屬於「本文現場新做」而非既有 pipeline 產物。**Methods 不做解讀**。

### 2.1 研究對象:白芷 GT 段落對應之 7 篇文獻
| # | 化合物/萃取物 | 模型 | PMID | 對應 GT 段落 | 確認方式 |
|---|---|---|---|---|---|
| 1 | ADR(Angelicae Dahuricae Radix 乙醇萃取) | DNCB 誘導 AD 樣皮膚病灶,BALB/c 小鼠 | **28173791**(Ku et al., 2017) | Part A | `[VERIFY]` 本文現場核對,填補先前「文獻5未抓到」缺口 |
| 2 | Phellopterin(純化合物) | IL-4 刺激角質細胞;AD 樣皮膚 | **36179418**(Chen et al., 2022) | Part B | 跨文件重複確認(Rebuilt GT + FINAL 報告 + TASK_B 報告 + docking 設計文件皆引用一致)+ `[VERIFY]` 現場複核標題/機制相符 |
| 3 | ADR(同萃取物) | 塵蟎誘導 AD 樣皮膚病灶,NC/Nga 小鼠 | **22454682**(Lee et al., 2012) | Part C | 同上 |
| 4 | Imperatorin(純化合物,延伸分支) | 被動皮膚過敏、FcεRI 肥大細胞 | 30800677(Xian et al., 2019) | 無(Rebuilt GT「延伸/超越原文」) | `[VERIFY]` |
| 5 | Imperatorin(純化合物,延伸分支) | LPS 刺激微膠細胞;MCAO 缺血性腦中風小鼠 | 34674376(Ge et al., 2021/2022) | 無 | `[VERIFY]` |
| 6 | 合成 Imperatorin **衍生物**(非天然本體) | MRGPRX2 受體,LAD2 肥大細胞株 | 35483187(Wang et al., 2022) | 無 | `[VERIFY]` |
| 7 | Imperatorin(純化合物,延伸分支) | 癌症惡病質肌肉萎縮小鼠;STAT3 SH2 域直接結合 | 32413482(Chen et al., 2020) | 無 | `[VERIFY]` |

### 2.2 PICO 模板
沿用六味共用模板(Population=keratinocyte/mast cell/AD 動物模型;Intervention=Phellopterin/Imperatorin;Comparison=vehicle/untreated;Outcome=分子標的+方向+cytokine;Setting=in-vitro+in-vivo;Timeframe 2010–2026)。`[DB: batch0_session_config.md]`

### 2.3 資料重建流程(本篇方法學核心,取代 search→screen→fulltext)
- **Step R1**:逐字擷取 Word GT §2 白芷段落(Part A/B/C + Active Ingredients 對照表),作為敘述骨架與唯一的人工原始資料,不做任何 pipeline 式改寫。`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]`
- **Step R2**:比對至少兩份獨立確認文件(`Mechanism_..._REBUILT.docx`、`FINAL_ground_truth_reconstruction_report.md`、`TASK_B_remaining4_moa_and_recall.md`、`REPORT_layer3_docking.md`)中重複出現的 PMID,只保留跨文件一致者(36179418、22454682)進入機制骨架。
- **Step R3**:對聚合統計中「已知但無 PMID」的缺口(Part A/「文獻5」)與「概括式描述」(Imperatorin 延伸分支 4 篇),於 2026-07-14 現場執行 PubMed/PMC 獨立查證(WebFetch 逐一讀取,WebSearch 輔助定位標題),取得具體 PMID 與逐篇機制細節,標記為 `[VERIFY]`。
- **Step R4**:明確排除 `../../20260708_baizhi-phellopterin-moa/` 內部 step0–step6 逐步檔案——即便該資料夾很可能包含白芷更完整的全文精讀與逐條 recall 判定表,依使用者指示不在本文引用範圍。

### 2.4 Recall 現況(僅聚合層級,不含逐條表)
- Ground truth:Word §2 白芷段落拆解為 9 條原子化 claim(拆解本身完成於被排除的 POC session,本文僅引用其**聚合結果數字**,不重建拆解過程)。`[SRC: ../../FINAL_ground_truth_reconstruction_report.md]`
- 聚合結果:嚴格 recall **44%(4/9)**、寬鬆 recall **78%(7/9)**,2 條 ❌ 均來自 Part A 之 ADR/DNCB 論文。`[SRC: ../../TASK_B_remaining4_moa_and_recall.md]`
- 本文現場核對確認 Part A 論文之具體 PMID(28173791),但逐條 claim 層級的 ✅/⚠️/❌ 重新判定需要取得該論文全文並逐條比對,不在本文範圍(列入 §4.4 未來工作)。

### 2.5 STAT 收斂假說之跨 session 定位
- 沿用本 session 對白芷角色的既有交叉引用(`batch6_sota_review.md` Theme 1、`batch6_recall_comparison.md` §七、`paper_outline.md`、`batch6_knowledge_graph.canvas`):Phellopterin→STAT3 是白朮、白蘞的 STAT3 收斂發現的方法學前身。`[DB: 各檔案]`
- 本文新增一層獨立佐證:imperatorin→STAT3(32413482)雖非皮膚/AD 證據,但提供「此分子家族確實具備 STAT3(SH2 域)結合能力」的跨疾病獨立訊號,呼應 `REPORT_layer3_docking.md` 中對 Phellopterin×STAT3 SH2 域 docking 的設計構想——該文件原僅能引用 POC 內部資料作為對接理由,本文則補上了同分子家族在另一疾病模型中已被證實的 SH2 域結合機制作為外部佐證。`[SRC: ../../REPORT_layer3_docking.md]` `[VERIFY: PMID 32413482]`

### 2.6 2026-07-14 現場 PubMed/PMC 獨立核對(方法學透明度)
- **工具**:WebFetch 逐一讀取 PubMed/PMC 頁面;WebSearch 輔助定位缺口論文標題。非資料庫批次查詢、非本 session 之 search/screen 步驟。
- **核對範圍**:7 個 PMID(28173791、36179418、22454682、30800677、34674376、35483187、32413482),每筆記錄標題、期刊、年份、核心機制,逐筆列於 §3。
- **誠實揭露**:此核對僅止於**標題/摘要層級**(PubMed/PMC 摘要頁面經自動摘要工具讀取),未取得全文,不能排除摘要與全文機制細節有落差——這與本 session 對白朮引用鏈問題(摘要層級誤導)揭露的風險屬同一類型,故本文所有 `[VERIFY]` 標記之機制描述皆應視為「有待全文複核」而非定論。作者列表/卷期頁碼亦僅為自動摘要工具所讀出之片段,定稿前須以 PubMed 原始紀錄核實完整書目資訊。

### 2.7 可複現性
- 本文之 `[SRC:]` 標籤檔案皆位於 `../../`(`20260709_chinese_medicine_demo/` 根目錄),`[VERIFY:]` 標籤為 2026-07-14 現場查證,任何人可用相同 PMID 重新查詢複現;本文不含任何自產的全文精讀 markdown 存檔。

---

## 3. Results

**目標**:以資料錨定、逐一陳述發現,**不下因果語言**、每個數字對應一個 claim,明確區分「既有確認」與「本文現場新增」。

### 3.1 GT 三段式機制骨架(逐字重建自 Word §2,現已補齊 PMID)

**Part A — ADR 全身/組織層級指標(PMID 28173791,DNCB 誘導 AD 樣皮膚病灶,BALB/c 小鼠)**
- 降低皮膚厚度與脾臟重量;降低肥大細胞、發炎細胞、CD4+ 細胞浸潤皮膚;降低血液白血球數。
- 降低血清 IgE、IL-6、IL-10、IL-12;下調皮膚組織 IL-4、IL-6、TNF-α mRNA 表現。
`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]` `[VERIFY: PMID 28173791]`

**Part B — Phellopterin 角質細胞分子機制(PMID 36179418,IL-4 刺激角質細胞;AD 樣皮膚)**
- 減少 AD 樣皮膚嗜酸性球與肥大細胞浸潤。
- 降低角質細胞 TSLP、IL-33 蛋白表現;IL-33 由細胞核轉位至細胞質(定位改變,原文 Fig 2 相關)。
- IL-4 本身表現量未顯著改變(原文 Fig 2D)——顯示 Phellopterin 並非透過調控 IL-4 濃度本身,而是阻斷 IL-4 下游訊號。
- 機制結論:**Phellopterin 抑制 IL-4 誘導之角質細胞 STAT3(Tyr705)活化,進而壓制 STAT3 媒介的 TSLP、IL-33 轉錄**。
`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]`(逐字段落,含 Fig 2D 描述)`[VERIFY: PMID 36179418]`

**Part C — ADR 趨化因子層級(PMID 22454682,塵蟎萃取物誘導,NC/Nga 小鼠)**
- 抑制塵蟎萃取物誘導之 AD 樣皮膚病灶;降低血漿 IgE、組織胺。
- 降低 LPS 刺激 RAW264.7 巨噬細胞之 NO 生成。
- 降低 **TARC(CCL17)、MDC(CCL22)** 表現——此二趨化因子由樹突細胞、角質細胞、內皮細胞分泌,負責招募 Th2 細胞至發炎部位。
`[SRC: ../../Mechanism of chronic inflammatory skin diseases.docx]` `[VERIFY: PMID 22454682]`

### 3.2 Recall 聚合結果與缺口具體化
| 項目 | 數值 | 來源 |
|---|---|---|
| GT claim 總數 | 9 | `[SRC: ../../FINAL_ground_truth_reconstruction_report.md]` |
| 嚴格 recall(僅計 ✅) | 44%(4/9) | 同上 |
| 寬鬆 recall(✅+⚠️) | 78%(7/9) | 同上 |
| ❌ 未命中數 | 2(皆來自 Part A) | `[SRC: ../../TASK_B_remaining4_moa_and_recall.md]` |
| Part A 論文具體來源 | **PMID 28173791**(先前僅稱「文獻5未抓到」) | `[VERIFY]`,本文首次具名 |

> **誠實註**:上表為聚合層級;逐條 claim 的 ✅/⚠️/❌ 判定與拆解方式僅存在於被排除的 POC session 內部檔案,本文不重建、不臆測其分布,亦不宣稱本文的 PMID 具名發現已經「修復」recall——是否能實際推高 44%,取決於對 PMID 28173791 全文的逐條比對,見 §4.4。

### 3.3 Imperatorin 延伸分支:逐篇拆解 vs. Rebuilt GT 的單句概括
Rebuilt GT 原文將 4 篇 PMID 概括為「mast-cell stabilization, IgE suppression and cross-organ STAT3 inhibition」。現場逐篇核對顯示四篇論文機制與模型彼此差異甚大:

| PMID | 化合物 | 模型/疾病 | 核心機制 | 是否涉及 STAT3? | 是否為皮膚/AD 證據? |
|---|---|---|---|---|---|
| 30800677 | Imperatorin(本體) | 被動皮膚過敏,FcεRI 肥大細胞 | 抑制 Syk/Lyn/PLC-γ1/Gab2 磷酸化,阻斷 PI3K/Akt、MAPK、NF-κB;活化 Nrf2/HO-1 | ❌ 否 | 部分(過敏/肥大細胞相關,非 AD 動物模型) |
| 34674376 | Imperatorin(本體) | MCAO 缺血性腦中風,微膠細胞神經發炎 | 抑制 MAPK、NF-κB 訊號,降低微膠細胞活化與促炎細胞激素釋放 | ❌ 否 | ❌ 否(腦組織,跨器官外推最遠) |
| 35483187 | **合成 imperatorin 衍生物**(非天然本體) | MRGPRX2 受體,LAD2 肥大細胞株 | 阻斷 MRGPRX2 促效劑誘導之去顆粒化與細胞激素釋放 | ❌ 否 | 部分(肥大細胞,但化合物非天然 imperatorin) |
| **32413482** | Imperatorin(本體) | 癌症惡病質,肌肉萎縮小鼠 | **直接結合 STAT3 SH2 域,選擇性抑制其磷酸化**;降低 MuRF1、Atrogin-1 | ✅ **是** | ❌ 否(肌肉萎縮,非皮膚/AD) |

`[VERIFY: PMID 30800677, 34674376, 35483187, 32413482]`

**更正**:Rebuilt GT 的「cross-organ STAT3 inhibition」措辭僅由 **1 篇**(32413482)支持,且該篇是癌症惡病質模型,非「跨器官皆 STAT3」;另 3 篇分屬肥大細胞受體/激酶機制(30800677、35483187,後者化合物非 imperatorin 本體)與 MAPK/NF-κB 神經發炎機制(34674376),與 STAT3 無關。此為本文對既有概括式描述的具體化更正,方法學上與本 session 對白朮引用鏈的更正案例(見 `paper_outline_baizhu.md` §3.3)屬同一類型的「摘要層概括 vs. 逐篇核對」發現。

### 3.4 STAT 收斂假說中白芷的定位:tier 1 直接證據 + tier 2 跨疾病佐證
- **Tier 1(直接、AD/皮膚相關)**:Phellopterin→STAT3(角質細胞,PMID 36179418)——本 session 白朮(STAT3/5/6)、白蘞(STAT3+SOCS3)的收斂發現皆是在此基礎上擴展。`[DB: batch6_sota_review.md Theme 1]`
- **Tier 2(跨疾病,支援性佐證)**:Imperatorin→STAT3 SH2 域直接結合(癌症惡病質模型,PMID 32413482)——證實此分子家族本來就具備物理結合 STAT3 的能力,呼應 `REPORT_layer3_docking.md` 對 Phellopterin×STAT3-SH2 域 docking 的設計假設,但**不能**替代皮膚/AD 專屬證據。`[SRC: ../../REPORT_layer3_docking.md]`
- 三味藥(白芷+白朮+白蘞)獨立活性成分收斂到 STAT3(±STAT5/6、±SOCS3)之完整假說全貌見 `../paper_outline.md` Theme 1;本文僅補強白芷節點自身的證據分層。

### 3.5 誠實限制與資料邊界(本節彙整,不在 Discussion 重複展開)
- 7 篇 `[VERIFY]` 文獻僅核對至標題/摘要層級,未取得全文。
- 無 ChEMBL layer-2 交叉核對(白芷 POC 是否已做不在本文可複核範圍)。
- 無逐條 GT claim ✅/⚠️/❌ 判定表(僅聚合統計)。
- PMID 28173791 是否真能把 2 條 ❌ 轉為 ✅,需另一輪全文逐條比對,本文未執行。

---

## 4. Discussion

### 4.1 主要發現的意義
- 白芷是六味藥 GT 段落中**唯一同時具備三層獨立文獻證據**(全身動物模型 Part A、角質細胞分子機制 Part B、趨化因子 Part C)的藥材,這使其在 BHLA-18 配方的機轉論證中,天生比僅有單層證據的其餘藥材更完整。
- 本文的兩個具體貢獻——**具名一個先前無名的缺口**(28173791)、**拆解一個被壓縮的概括**(Imperatorin 延伸分支)——都不是新增機制發現,而是**資料溯源品質**的提升,這與本 session 對白朮(引用更正)、白蘞(物種邊界)已建立的「誠實查證」方法論一致,顯示這類查證在六味藥的每一味都各自浮現出不同形式的問題,並非單一藥材的特例。

### 4.2 與臨床脈絡對照
- Phellopterin 抑制角質細胞 STAT3 的方向,與臨床 AD 之 JAK/STAT 標靶生物製劑(dupilumab 下游作用於 STAT6、外用/口服 JAK 抑制劑)一致;此為方向性呼應,非機轉等價聲稱。`[CITE: 待補 — 臨床 JAK/STAT 抑制劑背景文獻本文未收錄]`
- 完整跨藥材 STAT 收斂假說(白芷+白朮+白蘞)之全貌見 `../paper_outline.md` Theme 1。

### 4.3 限制(Limitations register)
- **資料provenance 限制是本文的核心限制,而非附帶但書**:本文不含白芷專屬的 search/screen/fulltext 逐步資料,亦不引用被排除之原始 POC session。這代表本文對 Part A/B/C 的機制描述完全依賴人工 GT 原文的既有摘錄與 7 篇文獻的標題/摘要層級核對,**不具備本 session 其餘五味藥(白朮/白芨/白蘞/白茯苓/白附子/細辛)所擁有的全文精讀深度**。
- Imperatorin 延伸分支 4 篇文獻中,3 篇與皮膚/AD 無直接關聯(神經發炎、肌肉萎縮、合成衍生物),僅具跨疾病/跨分子的參考價值,不可作為白芷抗 AD 機制的直接證據疊加。
- PMID 28173791 的具名僅解決「缺口來源不明」的問題,不等於解決「recall 44% 偏低」的問題本身——後者需要全文逐條比對,本文未執行。

### 4.4 未來工作
1. 取得 PMID 28173791 全文,對 Word GT Part A 的 8 項具體指標逐一比對,確認能否把白芷嚴格 recall 從 44% 實際推高,並產出一張與本 session 其餘四味藥同格式的逐條判定表。
2. 對 Phellopterin(36179418)、ADR(22454682)取得全文,核實本文 §3.1 之逐字重建與原文機制描述完全一致(目前依據 Word GT 摘錄,尚未交叉全文)。
3. 補做 ChEMBL/PubChem layer-2 交叉核對(比照本 session 對白朮、白蘞的作法),核對 Phellopterin/Imperatorin 是否有結構化生物活性紀錄獨立佐證 STAT3 或 TSLP/IL-33 標的。
4. 若條件允許,依 `REPORT_layer3_docking.md` 之設計對 Phellopterin×STAT3 SH2 域執行 targeted docking(陽性對照 STA-21/Stattic、陰性 decoy),為 tier 1 證據補上第三層物理佐證;PMID 32413482 已提供 imperatorin 家族結合 STAT3 SH2 域的跨疾病前例,可作為 docking 對接域選擇的旁證。

---

## 5. Conclusion
白芷的人工 ground truth 段落實為三篇獨立論文構成的三層證據——全身動物模型(Part A)、角質細胞分子機制(Part B)、趨化因子(Part C)——但先前僅以聚合 recall 數字呈現,其中一段缺口從未被具體點名。本文在不重跑白芷 pipeline、不引用被排除 POC session 內部資料的前提下,以人工 GT 原文為骨架、以跨文件確認的 PMID 為錨點,現場核對出該缺口的真實來源(PMID 28173791),並拆解了先前被壓縮為單句的 Imperatorin 延伸分支,確認其中僅一篇真正涉及 STAT3(且是跨疾病證據)。這鞏固了白芷作為 BHLA-18 三味藥 STAT 收斂假說起點節點的證據品質,但也誠實劃出了本文因資料邊界而無法跨越的界線——逐條 recall 判定、全文精讀與 ChEMBL 交叉核對,仍待後續在完整資料存取權限下完成。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱與現場獨立核對(標題/摘要層級,非全文),未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃
- **Table 1**:白芷 7 篇對應文獻基本資料(化合物、模型、PMID、GT 段落、確認方式)。
- **Table 2**:GT 三段式(Part A/B/C)機制骨架對照表。
- **Table 3**:Recall 聚合結果與缺口具體化(9 條、44%/78%、PMID 28173791 具名)。
- **Table 4**:Imperatorin 延伸分支 4 篇逐篇拆解 vs. Rebuilt GT 概括式描述對照表。
- **Fig 1**:Phellopterin/Imperatorin → 三層證據(全身/角質細胞/趨化因子)→ STAT3-TSLP/IL-33-TARC/MDC 機制示意圖,並標示 tier 1(直接)vs. tier 2(跨疾病佐證)。

## 附:建議投稿方向
- Ethnopharmacology / MoA 取向:*Journal of Ethnopharmacology*、*Phytomedicine*。
- 若強調「資料溯源與引用查證方法學」角度:可作為 short report/methods correspondence,或併入六味合一版 Discussion 的方法學亮點(呼應白朮引用更正、白蘞物種邊界、白芷缺口具名/概括拆解,三者構成同一方法論主題的三個案例)。

## 附:References(本篇 `[VERIFY]` 文獻,皆不在本 session `batch4_references.bib` 內,書目資訊經現場 PubMed/PMC 頁面核對,定稿前須以原始紀錄複核完整作者列表與卷期頁碼)
| PMID | 暫定引用 | 支撐段落 |
|---|---|---|
| 28173791 | Ku, J. M., Hong, S. H., Kim, H. I., Seo, H. S., Shin, Y. C., & Ko, S. G. (2017). Effects of *Angelicae dahuricae* Radix on 2,4-dinitrochlorobenzene-induced atopic dermatitis-like skin lesions in a mice model. *BMC Complementary and Alternative Medicine, 17*, 98. | Part A(§3.1)、缺口具名(§3.2) |
| 36179418 | Chen, X., Zhang, Y., Pei, J., et al. (2022). Phellopterin alleviates atopic dermatitis-like inflammation and suppresses IL-4-induced STAT3 activation in keratinocytes. *International Immunopharmacology*. | Part B(§3.1)、STAT 收斂 tier 1(§3.4) |
| 22454682 | Lee, H., Lee, J. K., Ha, H., Lee, M.-Y., Seo, C.-S., & Shin, H. K. (2012). Angelicae Dahuricae Radix inhibits dust mite extract-induced atopic dermatitis-like skin lesions in NC/Nga mice. *Evidence-Based Complementary and Alternative Medicine, 2012*, 743075. | Part C(§3.1) |
| 30800677 | Xian, Z., Jin, G., Li, H., et al. (2019). Imperatorin suppresses anaphylactic reaction and IgE-mediated allergic responses by inhibiting multiple steps of FcεRI signaling in mast cells. *BioMed Research International, 2019*. | 延伸分支拆解(§3.3) |
| 34674376 | Ge, J.-W., Deng, S.-J., Xue, Z.-W., Liu, P.-Y., Yu, L.-J., et al. (2021/2022). Imperatorin inhibits mitogen-activated protein kinase and nuclear factor kappa-B signaling pathways and alleviates neuroinflammation in ischemic stroke. *CNS Neuroscience & Therapeutics, 28*(1). | 延伸分支拆解(§3.3) |
| 35483187 | Wang, et al. (2022). Synthetic imperatorin derivatives alleviate allergic reactions via mast cells. *Biomedicine & Pharmacotherapy*. | 延伸分支拆解(§3.3) |
| 32413482 | Chen, L., Xu, W., Yang, Q., Zhang, H., Wan, L., Xin, B., Zhang, J., & Guo, C. (2020). Imperatorin alleviates cancer cachexia and prevents muscle wasting via directly inhibiting STAT3. *Pharmacological Research*. | 延伸分支拆解、STAT 收斂 tier 2(§3.3, 3.4) |

> **背景引文缺口誠實註**:§4.2 涉及「JAK/STAT 標靶生物製劑臨床現況」之陳述未收錄背景文獻,已標記 `[CITE: 待補]`,定稿前須另行搜尋補入。上表所有條目之作者全名/卷期頁碼皆為現場核對之片段紀錄,非本 session `batch4_references.bib` 之標準化產物,提交前必須以 PubMed 原始紀錄逐筆複核。

---
Files: `batch7_per_herb_outlines/paper_outline_baizhi.md` | 交叉檔(`[SRC:]`,位於 `../../`):`Mechanism of chronic inflammatory skin diseases.docx`、`Mechanism_of_chronic_inflammatory_skin_diseases_REBUILT.docx`、`FINAL_ground_truth_reconstruction_report.md`、`TASK_B_remaining4_moa_and_recall.md`、`REPORT_layer3_docking.md` | 交叉檔(`[DB:]`,本 session):`../batch6_sota_review.md`(Theme 1)、`../batch6_recall_comparison.md`(§七)、`../paper_outline.md`(六味合一版)、`../batch6_knowledge_graph.canvas` | **明確排除**:`../../20260708_baizhi-phellopterin-moa/` 內部所有檔案
