# Paper Outline — A Reproducible Six-Dimension Target Landscape Fused with a PMID-Traceable Mechanism Map for Atopic Dermatitis Pathogenesis

> **來源 session**: `20260714_ad-pathogenesis-batch`（Run A — 致病機轉 Pathogenesis；2026-07-14 全新重跑快照）
> **性質**: computational target-identification / target-prioritization **+** literature-derived mechanism-mapping 研究（disease-agnostic 方法 + AD 致病機轉 case study）
> **對應知識卡**: [[B_draft_AD_pathogenesis_pathway_v2]]（融合交付物，`awaiting_professional_review: true`）
> **姊妹 session（背景參照，非本文範疇）**: `20260714_ad-moa-batch/`（Run B — 作用機轉 MoA，現有核准藥物）
> **前版比對基準**: `20260630_atopic-dermatitis-pathway-landscape/`（方法論來源、2026-06-30 快照，僅六維骨架、無 Batch 6 機轉層）
> **建議定位**: methods/resource paper —「六維靶點排序骨架 + PMID 可追溯機轉圖譜的雙層融合管線，用 AD 致病機轉當驗證案例」

**Working title 候選**
- *A reproducible target-prioritization landscape fused with a PMID-traceable mechanism map: revisiting atopic dermatitis pathogenesis with fresh 2026-07-14 data*
- *From ranking to wiring diagram: coupling a six-dimension target scorecard with a 50-row cell-cytokine-disease mechanism table for atopic dermatitis*
- *Two layers, one thesis: quantified target whitespace and literature-anchored mechanism for atopic dermatitis pathogenesis*

**One-sentence thesis（Golden Thread）**
把「AD 致病機轉該信哪個靶點、哪條路徑」的问题，用兩層可複現證據回答——重跑後仍然穩定的六維量化排序骨架（3,207 個關聯靶點、17 條通路、150 個評分靶點）**加上**一張全新產出、50 列皆可追溯到真實 PMID 的「細胞 × 誘導者 × 細胞激素 × 疾病」機轉表——兩者在 **IL7R**（白地榜第二、STRING 中心性全網第 3、且有獨立文獻機轉支持）上互相印證，同時誠實揭露 OVOL1、INPP5D、IL18R1、CYP24A1 四個標的在機轉層仍證據薄弱、以及骨架與機轉尚未融合成單一圖結構的方法論邊界。

---

## 1. Introduction

**目標**：建立「為什麼致病機轉需要『排序 + 機轉』雙層量化證據」的論證鏈，落在本文的具體貢獻。

### 1.1 臨床與生物學背景（problem framing）
- AD 是高盛行率的慢性發炎性皮膚病，核心為 Th2/JAK-STAT 訊號軸驅動的細胞激素級聯，並與屏障功能障礙相互強化 `[CITE: 待補]`（本 session 未執行獨立的一般流行病學文獻搜尋，此類背景數字暫不引已知 key，待補真實 epidemiology 文獻）。
- 近年機轉研究顯示 AD 並非單純「Th2 疾病」：IL-22/Th22 對表皮分化缺陷的貢獻現已被實驗證實為必要（非 Th2 單獨可重現），且 OX40/OX40L 共刺激軸提供上游、跨 T 細胞亞群的調控切入點 `[CARD: batch6_sota_review.md — Theme 1/2/4]`。
- 現有生物製劑/小分子（dupilumab、tralokinumab/lebrikizumab、upadacitinib/abrocitinib、baricitinib、nemolizumab 等）已充分驗證 Th2/JAK-STAT 核心的因果重要性，但也顯示單一細胞激素阻斷無法讓多數病人達到清除／幾乎清除 `[@Bieber2021; @TsiogkaEtAl2022; @FacherisEtAl2023]`——鋪陳「已驗證核心之外，還有哪些機轉層與靶點層的白地」這個缺口。

### 1.2 問題陳述（gap this paper attacks）
- 純靶點排序（如 `20260630_atopic-dermatitis-pathway-landscape` 骨架）能回答「哪個靶點證據強、哪個是白地」，但無法回答「這個靶點在細胞層級實際透過哪個機轉起作用、由誰誘導、分泌什麼」——這是排序榜單本身結構性無法回答的問題。
- 純文獻機轉綜述（如傳統 SOTA review）能描繪機轉，但通常不與一個量化、跨資料庫、可重跑的排序骨架對齊，難以判斷「這個機轉重要到值得優先開發」。
- 兩層各自存在但未融合時，容易出現「骨架说重要但机轉不明」（如 IL7R 遺傳證據強但效應細胞激素輸出未被任何論文直接量測）或「機轉写得漂亮但骨架排序低」的落差，本文明確要把兩層放在同一份文件中互相檢核。
- 另一個獨立問題：任何「重跑」研究都面臨「這次的數字跟上次一樣，是真的重算還是複製貼上？」的可信度質疑，需要方法論本身能自我證明。

### 1.3 本文取徑（approach in one paragraph）
- 沿用 `20260630` session 建立的 disease-agnostic 六維排序管線（6 資料庫、Batch 0–5），**於 2026-07-14 從零完整重新拉取**（不沿用任何舊 session 快照），並在 Batch 5 產出中明確與上一輪比對，誠實揭露一致與缺口之處。`[CARD: P_draft_Target_Landscape_Pipeline]`
- 新增 **Batch 6 — Research Agent 全流程**（search→screen→export→fulltext→SOTA），對 347+24 篇論文重新篩選（不沿用前一版 `20260713_ad-immunopathology` 的篩選結果），產出一張 50 列、逐列附真實 PMID 的「細胞 × 誘導者 × 細胞激素 × 疾病」機轉表，並在同一批文獻上做跨主題 SOTA 綜整。
- 將兩層（Batch 1–5 骨架 + Batch 6 機轉）在最終 Body 卡中融合，找出兩層互相印證或互相揭露缺口的標的。

### 1.4 貢獻列點（contributions — 之後在 Conclusion verbatim 重述）
1. 一條 **可複現、可重跑** 的多庫整合靶點排序管線，本次為**第二次獨立重跑**（2026-06-30 → 2026-07-14），並提供明確的跨快照穩定性驗證程序（非僅聲稱可重跑，而是實際重跑並比對）。`[CARD: P_draft_Target_Landscape_Pipeline]`
2. 六維加權評分卡（Six-Dimension Scorecard）在全新資料上的重新驗算結果：三榜（綜合／驗證度／白地）排序與 2026-06-30 快照高度一致，是管線穩健性的直接證據。`[CARD: P_draft_6Dim_Target_Scorecard]`
3. **新增的第二層貢獻（本 session 相對於 `20260630` 範本的核心擴充）**：一張 **50 列、逐列附真實 PMID** 的「細胞 × 誘導者 × 細胞激素 × 疾病」致病機轉表，涵蓋四象限（red_sea 13 / emerging 13 / whitespace 13 / barrier 11），另附 8 項超框架發現與 5 項誠實覆蓋缺口。`[DB: batch6_mechanism_map.json]`
4. 兩層證據融合後的整合洞見：IL7R 是唯一同時獲得「資料庫排序（白地榜第二）+ 網路中心性（全網第 3）+ 文獻機轉（TSLP/IL-7Rα 異二聚體驅動 Th2 分化）」三條獨立證據鏈收斂支持的標的；FLG 屏障軸成藥性鴻溝在機轉層補上分子細節（AHR→IL-24 路徑）但缺口本身未被解決。
5. 誠實的方法邊界宣告：專利維度代理、骨架與機轉尚未合併成單一圖結構、JAK-STAT 動力學模擬未執行、OVOL1 在骨架與機轉兩層都證據薄弱、以及 **`awaiting_professional_review` 狀態**——本文所有領域宣稱在專業審查完成前不得視為已驗證知識。

> **溯源標籤說明**：全文以 `[DB: file]`（資料庫或機轉表數字，可追回 `data/` 或 `batch6_*.json`）、`[CARD: id]`（知識卡/skill 文件）、`[CITE: 待補]`（需補真論文）三種標籤標注每個 claim 的出處。

> **Introduction 寫作紀律**：每個臨床/流行病學 claim 都要引文；貢獻條列的用詞要與 Conclusion 完全一致；避免在此下因果結論（留給 Discussion）。

---

## 2. Methods

**目標**：讓讀者能照做重建；每一維、每一步都對應一個可程式抓取或可稽核的客觀來源。**Methods 不做解讀**。

### 2.1 疾病錨定與重跑政策（Disease anchoring & rerun policy）
- 錨點：Atopic Dermatitis = **MONDO:0004980**（EFO_0000274 已 obsolete，沿用 `20260630` session 已驗證結論）；KEGG disease H01358；MeSH D003876。`[DB: batch0_config.json]`
- **關鍵方法論決定（必寫）**：2026-07-13/14 會議決議，本 run 從 Batch 0 **完整重跑**，不沿用 `20260713_ad-immunopathology` 既有產出，理由是要讓每一步 Batch 0–6 輸出都是這次真實產生、可獨立驗證的資料。`[CARD: PLAN.md §0]`
- 沿用的僅是「研究範疇定義」本身（疾病錨點、PICO、四象限起點清單、六維評分方法論），不是「可重跑的資料」——所有分數與內容都用新拉的資料重新計算。

### 2.2 資料來源與存取（Data sources，Batch 1–4，6 庫）

| 層 | 來源 | 用途 | 端點 | 狀態 |
|---|---|---|---|---|
| L0 | Open Targets (GraphQL v4) | 疾病↔靶點證據、overallScore、tractability | `api.platform.opentargets.org/api/v4/graphql` | ✅ 即時重新拉取 |
| L1a | KEGG (REST) | pathway→gene；H01358 藥物清單 | `rest.kegg.jp` | ✅ 16 條通路 |
| L1b | Reactome | 補屏障軸（cornified envelope、keratinization） | ContentService REST | ✅ 1 條通路 |
| L1c | WikiPathways | 社群策展 pathway（備援） | REST | ⚠️ Legacy web API 404，與前兩輪一致，不阻塞 |
| L3a | STRING | PPI 網路中心性（degree/betweenness） | `string-db.org/api` | ✅ top 120 靶點 |
| L3b | GWAS Catalog | genome-wide 顯著關聯（強化 D1） | REST | ✅ 2,201 筆關聯 |
| L3c | 文獻（PubMed/Europe PMC，Batch 6） | 機轉補強 | E-utilities/Europe PMC REST | ✅ 見 2.6 |
| L4a | ChEMBL | max_phase、AD 適應症藥物、action_type（MoA 方向） | `ebi.ac.uk/chembl/api` | ✅ 199 個 AD 藥物；top 80 靶點逐一查詢 |
| L4b | 專利（The Lens） | 全球專利擁擠度 | lens.org（需 token） | ⚠️ 環境無 token，退代理 |

`[DB: data/opentargets_targets_full.json, data/kegg_pathways.json, data/reactome_pathways.json, data/network_centrality.json, data/evidence_batch3.json, data/competitive_batch4.json]`

### 2.3 兩層結構建構（Pathway → Target join）
- 沿用 `20260630` 的 join 邏輯：跨庫 ID 統一映射到 Ensembl gene ID；KEGG 官方僅列 3 條 AD 相關 pathway，補足 13 條免疫學共識核心通路（共 16 條）+ Reactome 1 條屏障軸通路。`[DB: data/kegg_pathways.json]`
- **對照組驗證沿用**：Bile secretion（hsa04976）作為 negative control 列入排序，覆蓋率 20.0%，明顯低於免疫/發炎軸通路（66–76%），確認排序具區分力。`[DB: batch2_pathways.md]`

### 2.4 六維評分卡（Six-Dimension Scorecard，沿用權重、重新計算分數）

| 維度 | 語意 | 來源 | 權重 |
|---|---|---|---|
| D1 因果關聯 | causal relevance | OT genetic + GWAS Catalog | 0.30 |
| D2 人類證據 | human relevance | OT literature/expression | 0.15 |
| D3 可成藥性 | druggability | OT tractability + ChEMBL | 0.20 |
| D4 網路中心性 | network centrality | STRING degree/betweenness | 0.10 |
| D5 安全風險（反向） | safety liability | OT safety flags | 0.10 |
| D6 競品差異化（反向） | competitiveness | ChEMBL max_phase + AD 適應症 | 0.15 |

- 權重與理由完全沿用 `20260630` 版本（等權會讓 D6 凌駕證據，故以 D1+D2 為主幹）。`[CARD: PLAN.md §4]`
- 三榜定義沿用：綜合榜（平衡）/ 驗證度榜（D1+D2+D3 高，fast-follow）/ 白地榜（D1+D2 高但 D6 低，first-mover）。
- **範圍限制（誠實揭露，Methods 層即應交代）**：Batch 4 的 ChEMBL 逐靶點查詢僅涵蓋 Open Targets top 80 靶點；Batch 5 的六維 composite 分數僅涵蓋 top 150 靶點。OVOL1（全表排名第 174）落在兩個窗口之外，本輪**未計算其 D1–D6 綜合分**——這是方法論邊界，不是資料遺漏。`[DB: batch4_competitive.md; batch5_ranking.md]`

### 2.5 跨快照穩定性驗證方法（本文新增的方法論步驟，前版沒有）
- Batch 1/3/5 皆在產出中明確與 2026-06-30 快照逐項比對：關聯靶點總數（3,207）、GWAS 關聯總數（2,201）、STRING top hub 清單、六維綜合榜排序（IL6R/IL2/FLG/IL13/IL7R 居前）**全數一致**。`[DB: data/opentargets_targets_full.json; data/ranking_scored.json]`
- 方法論解讀（不做因果宣稱，僅方法陳述）：Open Targets 等資料庫依自身釋出週期更新，非逐次查詢即時變動；兩週內重跑結果穩定，是**預期中**的結果，用以證明本輪是真實重新呼叫 API 而非複製舊資料，而非證明「AD 靶點排序不會變」。

### 2.6 Batch 6 — Research Agent 文獻機轉管線（本文核心新增方法）
- **輸入池**：沿用 `20260626_atopic-dermatitis-pathway-mapping` 系統性 4 資料庫搜尋所得的 347 篇論文池（該池本身即系統性搜尋+去重的產出），另補充定向搜尋 24 篇（針對 whitespace/emerging 象限覆蓋不足問題）。`[CARD: PLAN.md §6]`
- **篩選（重新執行，不沿用前版篩選分數）**：拆 6 個約 58 篇區塊，由 6 個獨立 agent 平行評分（relevance 0.50 / quality 0.30 / recency-impact 0.20，三軸各 1–5 分，加權 composite），threshold 3.5。`[DB: batch6_screening_results.md]`
- **跨區塊校準稽核（本文方法論新增步驟）**：因 6 個評分者的原始納入率分佈從 32% 到 67%，另派第 7 個 agent 對兩極端區塊做完整重新評分、對其餘 4 區塊各抽樣 10 篇（共 40 篇）覆核。稽核結論：差距主要來自論文內容本身的切題度（區塊 6 混入乳癌體學/狼瘡腎炎等離題論文），而非評分者飄移；區塊 2 全部 58 篇零改判。最終校正：納入 177→179。完整過程見 `data/screening_calibration_report.md`。`[DB: batch6_screening_results.md]`
- **匯出**：179 篇納入 + 24 篇補充搜尋（去重複 3 篇）→ **最終 199 篇納入**，輸出 APA 引文（`batch6_references_apa.md`）、citation key 對照表（`batch6_citation_keys.md`）、BibTeX（`batch6_references.bib`）。
- **全文抓取**：15 篇優先論文（四象限均衡覆蓋），12 篇取得完整全文（80% 取得率，3 篇因付費牆/機器人防護僅摘要）。`[DB: batch6_sota_review.md]`
- **SOTA 綜整**：199 篇論文依機轉軸線分成 6 個主題（Th2/JAK-STAT 核心、OX40/警報素新興軸、白地標的、屏障/角質細胞生物學、遺傳學/GWAS 架構、臨床試驗證據），逐主題產出 consensus/debates/dominant methods/key results。`[DB: batch6_sota_review.md]`
- **機轉表萃取（PICO Outcome 的直接交付物）**：在 SOTA 綜整之上，額外整理成固定欄位機轉表：`cell type | induced by | cytokine(s) | disease context | PMID | zone`，50 列，逐列可追溯到 15 篇全文精讀論文及其餘納入論文中經 PMID 核實的摘要/標題文字；另列 8 項超框架發現、5 項誠實覆蓋缺口。`[DB: batch6_mechanism_map.json]`

### 2.7 兩層融合方法（Fusion into final Body card）
- 最終融合非簡單拼接：對每個四象限標的，同時檢視「骨架排序位置」與「機轉表是否有直接細胞激素證據」，標記出「骨架+機轉雙重收斂」（如 IL7R）與「骨架高但機轉薄弱」或「機轉有但骨架窗口外」（如 OVOL1）兩類不同性質的標的。`[DB: knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md §五]`

### 2.8 可複現性（Reproducibility）
- Batch 1–5：5 支 fetch 腳本 + `build_ranking.py`（`scripts/`），刪除 `data/` 後可依序重跑完整重建。
- Batch 6：**未腳本化**（6 個平行篩選 agent + 1 個校準稽核 agent + 1 個補充搜尋 agent + 3 個全文批次 agent + 1 個 SOTA 綜整 agent），與前版狀況相同，此為誠實揭露的方法邊界（見 §4.4）。

---

## 3. Results

**目標**：以資料錨定、逐一陳述發現，**不下因果語言**、每個數字對應一個 claim。

### 3.1 骨架規模與四象限重新驗算（Landscape scale, re-verified）
- AD 關聯靶點 **3,207 個**，與 2026-06-30 快照完全一致。`[DB: data/opentargets_targets_full.json — 2026-07-14 即時拉取]`
- 17 條通路（KEGG 16 + Reactome 1），對照組 Bile secretion 覆蓋率 20.0% 明顯墊底，免疫/發炎軸通路（Cytokine-cytokine receptor 66.4%、Th17 分化 76.1%、JAK-STAT 62.5%）居前。`[DB: batch2_pathways.md]`
- 四象限標的這次重新拉取排名：red_sea（IL13 #2、IL4R #4、JAK1 #8、JAK2 #12、TYK2 #13、IL31RA #17）、emerging（IL22 #18、TNFSF4 #20、IL1RL1 #44、INPP5D #47）、whitespace（IL6R #15、IL7R #16、CYP24A1 #19、IL18R1 #46）、barrier（FLG #1、OVOL1 #174）——與上一輪排名/分數逐一比對後**全數一致**。`[DB: batch1_opentargets.md]`

### 3.2 六維三榜（重新計算結果）`[DB: data/ranking_scored.json]`
- **綜合榜 Top5**：IL6R (0.709)、IL2 (0.709)、FLG (0.684)、IL13 (0.673)、IL7R (0.673)。
- **驗證度榜 Top5**（fast-follow）：IL13 (0.72)、IL2 (0.655)、IL22 (0.589)、IL6R (0.563)、IL7R (0.544)。
- **白地榜**（first-mover）：FLG (0.554)、**IL7R (0.536)**、IL2RA、IL6R (0.456)、IL18R1 (0.379)、CYP24A1 (0.341)。
- **與上一輪比對（誠實揭露，非隱藏差異）**：三榜排序、各標的六維分數與 2026-06-30 快照數值逐一比對後一致；本輪自身的比對敘述明確指出，此為「這次即時重新拉取仍得到同樣結論」，而非「複製舊分數」。`[DB: batch5_ranking.md §與上一輪比對]`
- **已知缺口（骨架層）**：OVOL1（GWAS 命中數全表第 2 高，31 次）因 Open Targets overallScore 排名（#174）落在 top-150 評分窗口外，本輪**未計算其六維 composite 分數**——與 `20260713_ad-immunopathology` session 記錄的同一缺口一致。`[DB: batch5_ranking.md]`

### 3.3 跨源交叉驗證（Cross-source triangulation，骨架層）
- IL7R：STRING 網路中心性全網第 3 高（degree 15，僅次於 IL2 的 19 與 IL13 的 16）、白地榜第二、零 AD 藥物。`[DB: data/network_centrality.json; batch3_evidence.md]`
- OVOL1：GWAS 命中數全表第 2 高（31 次），但 Open Targets 綜合分數低，構成「D1 高、D3 低（不可成藥）」的典型 barrier 標的。`[DB: batch3_evidence.md]`

### 3.4 MoA 方向與安全/特異性（沿用方法，重新拉取結果）
- red_sea 六個標的全部 max_phase=4（已上市），MoA 方向皆為 inhibit，與「Th2/JAK-STAT 軸需阻斷」的免疫學共識一致。`[DB: batch4_competitive.md]`
- whitespace 標的 IL6R/IL18R1 雖在其他適應症有藥物，但 **AD 適應症藥物數為 0**——這正是白地定義。IL7R 完全無藥、方向未知。`[DB: batch4_competitive.md]`

### 3.5 Batch 6 篩選結果（新資料層）
- 347+24 篇輸入池，經 6 agent 平行篩選 + 跨區塊校準稽核，最終 **199 篇納入**（51.6%）、64 篇邊緣（18.4%）、104 篇排除（30.0%）。`[DB: batch6_screening_results.md]`
- 四象限覆蓋度（納入論文）：red_sea 126、barrier 27、emerging 13、whitespace 6、none 17——whitespace/emerging 覆蓋明顯偏低，與 `20260713_ad-immunopathology` session 發現的同一缺口一致。`[DB: batch6_screening_results.md]`
- 15 篇全文精讀（80% 取得率，12/15 完整全文，3 篇因付費牆/機器人防護僅摘要）。`[DB: batch6_sota_review.md]`

### 3.6 PMID 可追溯機轉表（本文主交付物）`[DB: batch6_mechanism_map.json]`
- **50 列**跨四象限：red_sea 13、emerging 13、whitespace 13、barrier 11，每列固定欄位 cell type / induced by / cytokine(s) / disease context / PMID / zone。
- 代表性收斂：IL-4/IL-13 經 JAK1/TYK2→STAT6/STAT3 下調 filaggrin/loricrin/involucrin，並阻斷 OVOL1 核轉位（PMID 35956047, `TsiogkaEtAl2022`）；TSLP 經 IL-7Rα/TSLPR 異二聚體驅動 Th2 分化，並與 IL7R 持久性變異相關（PMID 32712161, `BernaEtAl2020`；PMID 21672057, `JariwalaEtAl2011`）。
- 8 項超框架發現（beyond-scope）：S. aureus dysbiosis 驅動第二型發炎（PMID 38607026）、Oncostatin M 神經免疫癢覺軸（PMID 40677708/42220857）、催乳素神經內分泌軸（PMID 42009143）、pDC 保護性角色（PMID 42292369）、dupilumab 抗藥性標記物 ANKFN1（PMID 42062651）、OX40 血清生物標記（PMID 42008513）等。`[DB: batch6_mechanism_map.md]`
- **5 項誠實覆蓋缺口**：OVOL1（僅 1 條薄弱且有爭議的機轉宣稱，且 Budu-Aggrey et al. 的 TWAS 在同一 locus 優先選了 MAP3K11）、INPP5D（僅小鼠功能研究+GWAS locus，無人類 AD 特異機轉數據）、IL18R1（證據指向 IL-18 配體與 IL18RAP locus，非受體鏈本身）、CYP24A1（因果方向未解決）、IL7R 效應細胞激素輸出（遺傳證據強但無論文直接量測其驅動的特定細胞激素分泌事件）。`[DB: batch6_mechanism_map.md — Coverage gaps]`

### 3.7 反直覺發現（機轉層，不下因果語言，僅陳述文獻報告內容）
- 文獻報告 IL-6R 的孟德爾隨機化結果：基因替代的 IL-6R 抑制反而**增加** AD 風險（合併 OR 1.89，跨三族裔），與「阻斷細胞激素應有幫助」的預期方向相反。`[DB: batch6_mechanism_map.md — PMID 38801923, ZhaoYiu2024]`
- 文獻報告單獨 Th2 細胞激素**不足以**重現病灶型 AD 的海綿樣水腫與屏障失效；須加入 IL-22（TH2+IL-22）才最接近病灶型 AD 轉錄體特徵。`[DB: batch6_sota_review.md — Theme 4; PMID 40409379, MeestersEtAl2025]`

---

## 4. Discussion

**目標**：解讀意義、對接領域、誠實談限制、指未來。**可用 hedged 語言**，限制段落 verbatim 引用。

### 4.1 主要發現的意義（Interpretation）
- 兩層獨立證據（量化排序骨架 + PMID 機轉表）在方法論上互為檢核：骨架回答「哪個標的值得優先」，機轉表回答「這個標的實際透過什麼細胞與訊號起作用」；兩者在 IL7R 上收斂，是本文方法論設計最有力的自我驗證案例。
- 骨架層本身的跨快照穩定性（2026-06-30 → 2026-07-14 排序一致），是管線可信度的直接證據，而非「什麼都沒變所以沒有新發現」——本文的新發現主要來自 Batch 6 這個 2026-06-30 版本沒有的機轉層。

### 4.2 可行動結論（Actionable，本文最有價值處）
1. **IL7R = 骨架 + 機轉雙重收斂的最強白地機會**：白地榜第二（0.536）、STRING 中心性全網第 3（degree 15）、且文獻機轉表補上 TSLP/IL-7Rα-TSLPR 異二聚體驅動 Th2 分化的具體路徑（PMID 32712161, 21672057）。`[DB: data/ranking_scored.json; batch6_mechanism_map.md]`
   - ⚠️ **稽核註**：即便三條證據鏈收斂，本批文獻中**沒有論文直接量測 IL7R 驅動的特定細胞激素分泌事件**（見 §3.6 覆蓋缺口）——IL7R 是「機轉合理、遺傳證據強、結構重要性高」的假說，其效應端機轉仍待實驗驗證，措辭不應超出此範圍。
2. **屏障軸（FLG）成藥性鴻溝持續存在，機轉層補上分子細節但未解決缺口**：機轉表新增 AHR 活化（tapinarof）誘導 IL-24→JAK-STAT3 的屏障修復路徑（PMID 33321923）與多重細胞激素（IFN-γ/TNF-α/IL-17）協同下調 FLG 的網路（PMID 35626720），但「FLG 是結構蛋白、傳統小分子/抗體打不到」的核心成藥性問題本身未被回答——真正的 gap 仍是「找 modality」而非「找靶點」。`[DB: data/opentargets_targets_full.json; batch6_mechanism_map.md]`
3. **whitespace/emerging 象限內部存在兩種不同性質的標的，需區分處理**：「遺傳證據強但機轉未明」（IL18R1、CYP24A1、IL7R 效應端）相對「有真實細胞×細胞激素機轉但仍屬早期臨床」（TNFSF4/OX40、IL1RL1/ST2）——前者的下一步是機轉研究，後者的下一步是臨床驗證，兩者不應用同一套「白地=優先開發」邏輯處理。`[DB: knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md §五]`

### 4.3 與臨床現況對照（Contextualization）
- 骨架的紅海區帶（IL13/IL4R/JAK1/JAK2/TYK2/IL31RA）與現有已上市藥完全對齊；機轉層的 SOTA 綜整進一步確認：JAK1 是 IL-4/IL-13/IL-22/IL-31/TSLP/IFN-γ 訊號匯聚的節點，解釋了為何單一 JAK1 抑制劑臨床表現優於僅阻斷 IL-4Rα 的 dupilumab。`[DB: batch6_sota_review.md — Theme 1]`
- OX40/OX40L 三支抗體（rocatinlimab、amlitelimab、telazorlimab）在第二期試驗中的停藥後持久反應，與骨架層 emerging 象限（TNFSF4）的「新興熱點、窗口關閉中」判定方向一致。`[DB: batch6_sota_review.md — Theme 2/6]`

### 4.4 限制（Limitations register — verbatim）
- **專利維度為代理**：真專利數需 The Lens token，環境不可用，目前用 ChEMBL 藥物數 + max_phase 代理，與前兩輪（20260630、acne session）策略一致。
- **骨架評分窗口的已知邊界**：ChEMBL 逐靶點查詢僅涵蓋 top 80 靶點，六維 composite 僅涵蓋 top 150 靶點；OVOL1（排名 #174）落在窗口外，本輪未計算其 composite 分數——這是方法論邊界，不是資料遺漏。
- **骨架與機轉表尚未合併成單一圖結構**：目前是兩份獨立文件（ranking 表 + 機轉表），PICO Outcome 要求的「每節點/邊證據等級（established vs. frontier）」在概念上都有對應資料，但沒有統一的資料結構同時承載兩者。
- **JAK-STAT 子模組動力學模擬（PICO Outcome #3）完全未執行**：與前一版狀況相同，判斷優先級較低而未做，誠實標記為缺口，非遺漏。
- **全文覆蓋率偏低**：15/199 篇全文比例僅 7.5%（前一版為 14/98，14.3%），因本輪納入池更大；其餘 184 篇維持篩選階段摘要層級,機轉表已逐列標註全文佐證或摘要推論。
- **部分全文檔案為結構化研究筆記而非逐字重製**：4 篇全文（Budu-AggreyEtAl2023、GriecoEtAl2025、BernaEtAl2020、KonishiEtAl2002）因避免大量重製版權期刊文字，改寫為保留關鍵數據的研究筆記，詳見 `batch6_full_text/_access_log.md`。
- **Batch 6 未腳本化**：6 個平行篩選 agent + 1 個校準稽核 agent + 補充搜尋/全文/SOTA agent 的流程未寫成可重跑腳本，與 Batch 1–5（有 fetch/build 腳本）不同，重跑此層需重新執行 agent 流程而非單純執行腳本。
- **OVOL1 是本輪最誠實的「知道但沒解決」缺口**：骨架層排名窗口外無 composite 分數，機轉層僅 1 條薄弱且有爭議的機轉宣稱（且被同一 locus 的 TWAS 分析優先排除），兩層都未能給出穩固結論。
- **`awaiting_professional_review` 狀態（本文最重要的制度性限制）**：最終融合交付物 `B_draft_AD_pathogenesis_pathway_v2.md` 明確標記 `status: wip`、`awaiting_professional_review: true`、`promotable_to_20_Knowledge: false`。本文所有領域宣稱（尤其 IL7R/FLG 的可行動結論）尚未經領域專業人士驗證正確性，在收到驗證結果前不得視為已核實的知識，亦不得 promote 進 `20_Knowledge/40-Body/`——此為專案標準規範（見 memory: feedback-professional-review-before-promotion），非本 session 特例。
- **時效性**：2026-07-14 快照；本輪已示範可在兩週內重新拉取並得到一致結果，但 AD 領域演進快，之後重跑仍可能出現真實變動。

### 4.5 未來工作（Future work）
- 將骨架 ranking 與機轉表合併為單一圖結構，讓每個節點/邊同時攜帶「六維分數」與「PMID 機轉證據等級」。
- 補齊骨架的 CELLxGENE/HCA AD 皮膚 atlas 單細胞定位 + 對頂端白地靶點（尤其 IL7R）做孟德爾隨機化。
- 針對機轉層的 5 項覆蓋缺口（OVOL1、INPP5D、IL18R1、CYP24A1、IL7R 效應端），視需要再開一輪針對性文獻搜尋（不必重跑全部 199 篇）。
- 待 The Lens API token 取得後，重新計算 D6 真實專利擁擠度，三榜排名可能變動，需重新產出本卡。
- Run B（作用機轉 MoA）完成後，與本卡交叉比對：已核准藥物的作用標的是否與本卡 red_sea/emerging 象限一致。
- **待專業審查通過後**，方可將 `B_draft_AD_pathogenesis_pathway_v2.md` promote 進 `20_Knowledge/40-Body/`；本文的發表版本應在審查結果出爐後更新，反映任何審查中發現的修正。

---

## 5. Conclusion

- 一句話重述 thesis + verbatim 重述 §1.4 五條貢獻：
  1. 一條可複現、可重跑的多庫整合靶點排序管線，本次為第二次獨立重跑，並提供明確的跨快照穩定性驗證程序。
  2. 六維加權評分卡在全新資料上的重新驗算結果：三榜排序與 2026-06-30 快照高度一致，是管線穩健性的直接證據。
  3. 新增的第二層貢獻：一張 50 列、逐列附真實 PMID 的「細胞 × 誘導者 × 細胞激素 × 疾病」致病機轉表，涵蓋四象限，另附 8 項超框架發現與 5 項誠實覆蓋缺口。
  4. 兩層證據融合後的整合洞見：IL7R 三條獨立證據鏈收斂；FLG 屏障軸成藥性鴻溝在機轉層補上分子細節但缺口本身未解決。
  5. 誠實的方法邊界宣告，包含 `awaiting_professional_review` 狀態。
- 收在：本研究提供的不只是一份重新驗證過的 AD 靶點榜單，也不只是一張機轉綜述，而是把「靶點該做哪個」與「它實際怎麼起作用」這兩個通常分開回答的問題，放進同一套可複現、可稽核的管線中互相檢核——在專業審查完成之前，這是一組待驗證的假說集合，而非定論。

---

## 附：Figures / Tables 規劃（供投稿用）

- **Fig 1**：雙層管線流程圖（Batch 0 疾病錨定 → Batch 1–5 六維骨架 → Batch 6 search→screen→export→fulltext→SOTA→機轉表 → 最終融合）。
- **Fig 2**：跨快照穩定性驗證圖（2026-06-30 vs. 2026-07-14 三榜排序散佈圖/一致性檢查）。
- **Fig 3**：四象限 × 機轉收斂矩陣（X=六維骨架排序位置，Y=機轉表證據列數，標記「雙重收斂」vs.「單層支持」標的）。
- **Fig 4**：IL7R 三證據鏈收斂示意圖（骨架白地分 + STRING degree + PMID 機轉路徑）。
- **Fig 5**：Obsidian Canvas 知識圖譜（`batch5_knowledge_graph.canvas` 骨架版 + `batch6_knowledge_graph.canvas` 機轉版）。
- **Table 1**：6 資料來源清單（來源/用途/端點/維度/狀態）。
- **Table 2**：六維評分卡定義 + 權重（沿用 20260630 版本）。
- **Table 3**：三榜 Top 15（綜合/驗證度/白地），並列 2026-06-30 對照欄。
- **Table 4**：跨區塊篩選校準稽核摘要（6 區塊納入率、校準前後對比）。
- **Table 5**：50 列 PMID 機轉表精簡版（依四象限分組，含 PMID、citation key）。
- **Table 6**：5 項機轉覆蓋缺口一覽（標的、缺口描述、對應骨架排序位置）。

## 附：目標期刊方向（供 /journal-init 參考）

- **Methods/resource 取向（強調可複現排序管線）**：*Briefings in Bioinformatics*、*Bioinformatics (Application Note)*、*Frontiers in Pharmacology / Drug Discovery Today*。
- **兼具機轉圖譜與免疫學內容（本文新增的機轉層更適合此類期刊）**：*Journal of Investigative Dermatology*、*Journal of Allergy and Clinical Immunology (JACI)*、*Allergy*、*Frontiers in Immunology*——這些期刊同時接受計算靶點排序方法論與細胞×細胞激素機轉綜述，較單純 bioinformatics 期刊更適合本文的雙層貢獻。
- **系統性文獻方法論取向（若強調 Batch 6 的篩選校準流程本身）**：*Systematic Reviews*、*Research Synthesis Methods*（若欲單獨發表跨評分者校準稽核方法）。
- 需注意：投稿前必須先完成 §4.4 所述的 `awaiting_professional_review` 審查流程，任何領域宣稱在審查通過前不應以定論語氣出現在投稿版本中。

---

## 附：References（背景文獻，2026-07-14；完整條目見 `batch6_references_apa.md` / `batch6_citation_keys.md` / `batch6_references.bib`）

> 以下引文皆來自本 session Batch 6 實際篩選、匯出、且經 PMID/DOI 驗證的 199 篇納入論文子集，對應 §1、§3.6–3.7、§4 的背景與機轉 claim。所有 citation key 均可在 `batch6_citation_keys.md` 中查得對應 PMID。資料庫/機轉表數字 claim 不列此處，其出處為 `data/*.json` 與 `batch6_mechanism_map.json`。

| citation key | 出處 | PMID | 支撐 claim |
|---|---|---|---|
| `@Bieber2021` | Bieber 2021, *Nat Rev Drug Discov* | 34417579 | AD 治療管線擴張、複雜疾病背景 |
| `@TsiogkaEtAl2022` | Tsiogka et al. 2022, *J Clin Med (JAK/STAT pathway review)* | 35956047 | JAK/STAT 匯聚機轉、single-node 阻斷多細胞激素的理據 |
| `@FacherisEtAl2023` | Facheris et al. 2023, *Cell Mol Immunol* | 36928371 | AD 治療典範轉移、單一細胞激素阻斷未能讓多數病人清除 |
| `@BernaEtAl2020` | Berna et al. 2020 | 32712161 | TSLP/IL7R 持久性變異、IL7R×TSLP 交互作用 |
| `@JariwalaEtAl2011` | Jariwala et al. 2011 | 21672057 | TSLP 經 TSLPR/IL-7Rα 驅動 Th2 主開關機轉 |
| `@ZhaoYiu2024` | Zhao & Yiu 2024 | 38801923 | IL-6R 孟德爾隨機化因果反直覺結果（OR 1.89） |
| `@MeestersEtAl2025` | Meesters et al. 2025 | 40409379 | TH2+IL-22（非單獨 TH2）重現病灶型 AD 表皮特徵 |
| `@OlivaEtAl2025` | Oliva et al. 2025 | 40164604 | 多族裔 GWAS+QTL，IL6R/IL7R/INPP5D 全 QTL 支持 |
| `@Budu-AggreyEtAl2023` | Budu-Aggrey et al. 2023 | 37794016 | 91 基因座 GWAS；MAP3K11 優先於 OVOL1 |
| `@MartinEtAl2020` | Martin et al. 2020 | 32325630 | FLG 遺傳學/表觀遺傳學系統性回顧 |
| `@VuEtAl2020` | Vu et al. 2020 | 33321923 | AHR→IL-24→STAT3 屏障修復負回饋 |
| `@DasEtAl2022` | Das et al. 2022 | 35626720 | 角質細胞警報素工廠、NLRP3 發炎體來源 |
| `@CroftEtAl2024` | Croft et al. 2024 | 38236520 | OX40/OX40L 共刺激軸機轉 |
| `@SadrolashrafiEtAl2024` | Sadrolashrafi et al. 2024 | 38607026 | TSLP 誘導 APC 表現 OX40L；S. aureus dysbiosis 驅動第二型發炎 |

> ⚠️ **誠實註（一般流行病學背景引文）**：本 session 的 Batch 6 文獻搜尋範疇聚焦於「AD 致病機轉」（沿用 `20260626` session 的 PICO），並未系統性搜尋一般流行病學/盛行率文獻，故 §1.1 中「AD 為高盛行率慢性發炎性皮膚病」此類一般背景 claim 暫以 `[CITE: 待補]` 標注，不借用他 session（如 `20260630`）搜尋範疇外的引文，避免跨 session 引文誤植。撰稿定稿時建議另行搜尋補回 epidemiology 專屬文獻（如 Tian et al. 或同類 global burden 論文）。
