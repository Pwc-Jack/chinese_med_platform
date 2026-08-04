# 痤瘡 (Acne vulgaris) Pathway Landscape — 執行計畫書

> **Session**: `20260708_acne-immunopathology`(延續 7/8 A-Acne,擴充為完整 landscape)
> **建立日**: 2026-07-10(承 7/8 既有產出)
> **狀態**: 🔄 延續擴充中(既有 step0→6 保留;Batch 1 進行中)
> **目標**: 盡可能完整覆蓋 Acne vulgaris 已被收錄的致病 pathway,以「pathway → 靶點」兩層結構整理、6 維評分做 ranking(前半);再用 `mechanism-mapper` pathogenesis mode 把選出的靶點升級成 **PMID-可追溯的細胞×cytokine 致病機轉表**(後半)。
> **範本**: [異位性皮膚炎 Pathway Landscape](../20260709_chinese_medicine_demo/20260630_atopic-dermatitis-pathway-landscape/PLAN.md)(架構直接沿用,換標的)
> **引擎**: [mechanism-mapper skill](../../.claude/skills/mechanism-mapper/SKILL.md) → [pathogenesis reference](../../.claude/skills/mechanism-mapper/references/pathogenesis.md)
> **定位**: 對應 [README 八步驟](../../README%202.md) 的 **Step 1 — Target Identification & Validation**。

---

## 0. 你的 10 步驟 ↔ 兩套資產的對齊

你定的 10 步驟正好是一條龍:**第 1–5 步用資料庫做 landscape+ranking(選深挖對象),第 6–10 步用 research agent + mechanism-mapper 把靶點變成真正的致病機轉表**。這完全吻合 mechanism-mapper 的設計哲學——「breadth scan 選 *what to go deep on*,literature 建 *actual mechanism*」。

| 你的步驟                                       | 對應資產                                        | 產出                                                            |
| ------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------- |
| **致病機轉 (Pathogenesis) 前半 — 資料庫 landscape** |                                             |                                                               |
| 1. Open Targets 拉骨架                        | AD 範本 Layer 0 / `fetch_opentargets.py`      | 全部 acne 關聯靶點 + 證據分數                                           |
| 2. 三個 pathway 庫                            | AD 範本 Layer 1(KEGG+Reactome+WikiPathways)   | 所有 acne pathway + 基因清單,兩層結構成形                                 |
| 3. 證據增補 (STRING+GWAS+文獻)                   | AD 範本 Layer 3                               | 補中心性 / 遺傳 / 最新機轉                                              |
| 4. ChEMBL + 專利                             | AD 範本 Layer 4                               | 競品 + 臨床階段 + 專利擁擠度                                             |
| 5. ranking                                 | AD 範本 Layer 5 / `build_ranking.py`          | 6 維評分 + 三榜 + 兩層                                               |
| **--- (start research agent) ---**         |                                             | ⬇ landscape 選出的深挖靶點/軸 餵進 mechanism-mapper                     |
| 6. ---                                     | mechanism-mapper pathogenesis mode 啟動       | PICO 框定(細胞×cytokine)                                          |
| 7. search (PICO)                           | `/research` step1–2 + pathogenesis Step 1–2 | ~5 條查詢,reviews 加權                                             |
| 8. screen                                  | `/research` step3 + pathogenesis Step 3     | 保留報告 cell-level 機轉的論文                                         |
| 9. fulltext                                | `/research` step5 + pathogenesis Step 4     | 1–3 篇最佳綜述抓 PMC 全文                                             |
| 10. 機轉 sota                                | `/research` step6 + pathogenesis Step 5–6   | **`細胞×inducer×cytokine×acne` 機轉表**(每列一 PMID)+ beyond-scope 發現 |

> **兩半的交接點在第 5→6 步**:landscape 產出的 ranking 不是終點,是「選哪些靶點/軸值得深挖」的依據。第 6–10 步才是把「一張靶點清單」變成「who induces whom, secretes what」的可信機轉圖。

---

## 1. 疾病錨點(已驗證 2026-07-10)

| 本體                       | ID                                             | 驗證                                 |
| ------------------------ | ---------------------------------------------- | ---------------------------------- |
| **Open Targets / MONDO** | **MONDO:0011438**(acne;synonym: acne vulgaris) | ✅ EBI OLS4 確認                      |
| **KEGG disease**         | **H01445**(Acne vulgaris)                      | ✅ KEGG REST `find/disease/acne` 確認 |
| **MeSH**                 | D000152(Acne Vulgaris)                         | 待 Batch 執行時二次確認                    |

> ⚠️ **KEGG 沒有單一 "acne" pathway**(和 AD 一樣,acne 在 KEGG 是 disease 條目 H01445,不是 pathway)。Batch 2 需補公認核心通路,見 §3。

---

## 2. ⚠️ Acne 特有的最大陷阱 — 荷爾蒙驅動疾病,Open Targets 給你的是「錯的軸」

這是本 session **最重要的方法論警告**,直接引自 [pathogenesis reference](../../.claude/skills/mechanism-mapper/references/pathogenesis.md) Step 0,而且它**點名 acne 當反例**:

> *"Hormone-/small-molecule-driven disease (e.g. **acne → retinoid/anti-androgen drugs**): the top hits are hormone receptors and matrix enzymes; the **immune mechanism is NOT on the list**. Here the breadth scan only supplies whitespace candidates — the core mechanism axis must be defined from disease-immunology consensus + literature, not from the target ranking."*

**這對本 session 的具體意義**:
- Open Targets(第 1 步)會把 **雄激素受體 (AR)、皮脂/脂質酶、基質金屬蛋白酶** 推到頂——因為 acne 的藥(retinoid、抗雄激素、抗生素)打的是這些。
- 但 acne 真正的**發炎/免疫軸**(TLR2→C. acnes、IL-1β/發炎小體、Th17/IL-17)**不會**排在靶點清單頂端。
- 所以第 1–5 步的 ranking **只能拿來選 whitespace 深挖對象**;**核心致病軸必須由第 6–10 步的文獻(免疫學共識)建立**,不能信 ranking 頂端就當機轉。

**→ 對比 AD(mixed)**:AD 免疫軸雖非最頂但仍在榜上;acne 免疫軸幾乎不在榜上。這個差異決定了 acne 的第 6–10 步比 AD 更吃重、更不可省。

---

## 3. Acne 的四大致病軸(核心軸由文獻定義,非由 ranking)

acne 是四因子多軸疾病(公認 pathogenesis:Zaenglein/Williams 共識)。Batch 2 補通路時對照這四軸:

| 軸                     | 機制                                          | 預期 KEGG/Reactome 通路                                         | 預期靶點                                   |
| --------------------- | ------------------------------------------- | ----------------------------------------------------------- | -------------------------------------- |
| **① 皮脂/雄激素軸**         | 雄激素刺激皮脂腺 → 皮脂過度分泌 + 脂質組成改變                  | Steroid hormone biosynthesis、Androgen signaling、脂質代謝(SREBP) | AR, SRD5A1, SREBF1, IGF1, PPARG        |
| **② 角化異常軸**           | 毛囊漏斗部角質細胞過度增生/黏附 → 微粉刺                      | Keratinization、Cornified envelope (Reactome R-HSA-6809371)  | KRT, FLG, retinoid pathway (RARA/RXRA) |
| **③ 微生物軸 (C. acnes)** | *Cutibacterium acnes* 增殖 → TLR2/TLR4 觸發先天免疫 | Toll-like receptor signaling、NOD-like receptor              | TLR2, TLR4, NLRP3                      |
| **④ 發炎軸**             | 發炎小體 → IL-1β;Th17 → IL-17;嗜中性球              | IL-17 signaling、Inflammasome、Cytokine-cytokine receptor     | IL1B, NLRP3, IL17A, TNF, IL8/CXCL8     |

> **這張表是第 6–10 步 mechanism-mapper 的 PICO 骨架**:Population = 病灶皮膚的皮脂腺細胞/角質細胞/巨噬細胞/Th17,不是「痤瘡病人」。

---

## 4. 資料來源清單(沿用 AD 範本,端點已驗證)

| # | 來源 | 收什麼 | Acne 用法 | 存取 | 狀態 |
|---|---|---|---|---|---|
| **L0** | Open Targets | 疾病↔靶點↔證據 + 關聯分數 | MONDO:0011438 → 全部靶點 + overallScore | GraphQL `api.platform.opentargets.org/api/v4/graphql` | ✅ 端點沿用 |
| **L1a** | KEGG | pathway 圖 + disease H01445 藥物清單 | `get H01445` 拿關聯 pathway/藥;各軸 pathway 補齊 | REST `rest.kegg.jp` | ✅ 已驗證 |
| **L1b** | Reactome | 分子反應網路(細到反應層) | 補角化軸 cornified envelope、脂質代謝 | ContentService REST | ✅ 公開 API |
| **L1c** | WikiPathways | 社群策展 pathway | ⚠️ AD 那次 web API 已失效 → 退 WebFetch 半自動 | REST(不穩) | ⚠️ 備援 |
| **L3a** | STRING | 蛋白互作網路 | 靶點連網,算 degree/betweenness 找 hub | REST `string-db.org/api` | ✅ 公開 API |
| **L3b** | GWAS Catalog | 疾病-變異關聯 | acne genome-wide 顯著基因(強化 D1) | REST API | ✅ 公開 API |
| **L3c** | 文獻 (PubMed/Europe PMC) | 最新機轉論文 | 補資料庫未收的新 pathway | E-utilities / Europe PMC REST | ✅ 公開 API |
| **L4a** | ChEMBL | 生物活性 + 開發階段 | 每靶點藥物 / max_phase | REST `ebi.ac.uk/chembl/api` | ✅ 公開 API |
| **L4b** | 專利 — The Lens | 全球專利 | 靶點專利數 / 趨勢 / assignee | lens.org API(需 token) | ⚠️ 需申請 |
| **L4c** | 專利 — Google Patents | 備援 | 手動/半自動查擁擠度 | WebFetch | ✅ 備援 |

> **專利策略同 AD**:優先 The Lens;token 卡住退 Google Patents 半自動 + ChEMBL 藥物數當擁擠度代理。ranking 設計成「專利維度缺失時仍出 partial ranking」。

---

## 5. 六維評分維度(對齊 README + AD 範本;acne 權重微調)

| 維度 | 資料來源 | scoring(0–1) | Acne 備註 |
|---|---|---|---|
| **D1 因果關聯** | OT genetic + GWAS Catalog | genetic association score;有 GWAS hit 加權 | acne GWAS 命中數少於 AD,D1 分佈會更集中 |
| **D2 人類證據** | OT(human genetic/expression/文獻) | overallScore 的 human-derived 部分 | 皮脂腺表現組織加權 |
| **D3 可成藥性** | OT tractability + ChEMBL | small molecule / antibody bucket | acne 多小分子(retinoid/抗生素),bucket 偏 SM |
| **D4 可檢測性** | ChEMBL assay 數 + STRING | 已知 bioassay 分級 | — |
| **D5 安全風險** | OT safety + 表現組織 | 反向計分;黑框警示標記 | retinoid 致畸(isotretinoin)→ 安全軸敏感 |
| **D6 競品差異化** | ChEMBL max_phase + 專利擁擠 | 反向:已上市/擁擠扣分,白地加分 | 抗生素/retinoid = 老紅海;生物製劑 acne = 相對白地 |

**權重**(沿用 AD,證據為主幹):D1 0.30 / D2 0.15 / D3 0.20 / D4 0.10 / D5 0.10 / D6 0.15
輸出三榜:**綜合分** / **驗證度排序**(D1+D2+D3 高,fast-follow) / **白地排序**(D1+D2 高但 D6 低,first-mover)。

---

## 6. 第 6–10 步 — mechanism-mapper pathogenesis mode(PICO / search / screen / fulltext / 機轉 sota)

前半 landscape 選出深挖對象後,啟動 research agent。**這半段照 [pathogenesis reference](../../.claude/skills/mechanism-mapper/references/pathogenesis.md) 逐步走**:

### 第 6–7 步 — PICO 框定 + search(make-or-break)
- **Population = 細胞,不是病人**:病灶皮膚的皮脂腺細胞 (sebocyte)、毛囊角質細胞、巨噬細胞/樹突細胞、Th17 —— 不是「痤瘡成人」。(框在病人會把搜尋拖向臨床療效論文,離開機轉。)
- **Intervention = 發炎訊號軸**(如 "C. acnes–TLR2–IL-1β/inflammasome axis"、"Th17/IL-17 axis"),不是治療。
- **Comparison = 正常皮膚 / 其他發炎性皮膚病**(這才讓 acne-*特有*機制浮現)。
- **Outcome = 「哪種細胞、被誰誘導、分泌哪些 cytokine」** = 機轉表四欄。若 Outcome 讀起來不像表格欄位 → 重框。
- **~5 條查詢**:Q1 核心軸+細胞;Q2 免疫病理 **reviews**(綜述帶結構化細胞-cytokine 知識,本 mode 最高產);Q3 **cellular source** 機制查詢(`acne cellular source IL-1β sebocyte keratinocyte macrophage`);Q4 single-cell / lesional;Q5 whitespace 軸(第 1–5 步 ranking 選出的冷門靶點)。
- **🚦 Human checkpoint**:search 前把 PICO + 5 條查詢給使用者確認 Outcome 鎖在 cells×cytokines,沒漂向療效/藥物。

### 第 8 步 — screen
保留報告 cell-level 機轉(細胞 + cytokine + 誰誘導)的論文;好的免疫學綜述 > 小型臨床研究(綜述按完整度評分,不按試驗設計)。丟掉 acne/cytokine 詞出現但在別的器官/情境的論文。

### 第 9 步 — fulltext
好綜述的 abstract 已給**核心軸**(如 "C. acnes 經 TLR2 活化 → NLRP3 發炎小體 → IL-1β")。但**回饋環與細節在全文**(如 sebocyte 放大環、IL-17 分化開關 IL-1β+IL-6+TGF-β→RORγt)。**抓 1–3 篇最佳綜述的 PMC 全文**——beyond-scope 發現多從這裡來。抓不到(paywall/rate limit)退 abstract 並標 `⚠ abstract-only`。

### 第 10 步 — 機轉 sota(主交付物)
固定欄位:**`cell type | induced by | cytokine(s) | disease | PMID`**,一列一 PMID。
外加 **beyond-scope 發現**:超出四軸起始圖的新機制(如 tissue-resident memory T cell 驅動復發、IL-36 亞型、neuro-inflammation 皮脂軸),各附 PMID + 一句「為何是增益(較新/較完整/來源較佳)」。

---

## 7. 預期產出檔案(⚠️ 延續既有 A-Acne session,雙軌 `_p_`/`_r_` 命名)

> **重要**:本資料夾**不是新 session**,是 7/8 BHLA-18 重建的「階段二 Task A 第三病 A-Acne」既有產出(`session_id: 20260708c`,已跑通 step0→6)。本次是**在其上往前擴充**。命名採**雙軌**:`_p_` = pathway/landscape 半(第 1–5 步,本次新增),`_r_` = research 半(第 6–10 步,既有機轉表就屬此軌)。既有 `step0_*`、`step2_raw_papers.json`、`step6_mechanism_table_and_recall.md` **全部保留不動**。

```
20260708_acne-immunopathology/
│  —— 既有 A-Acne 產出(_r_ 軌雛形,7/8,全部保留不動)——
├── step0_session_config.json           ← 既有 research PICO(20260708c)【保留】
├── step0_opentargets_landscape.md      ← 既有 Open Targets 廣度掃描(1593靶點,top35)【保留,Batch 1 復用】
├── step0_targets_raw.json              ← 既有 top35 靶點 raw【保留,Batch 1 復用,不重拉】
├── step2_raw_papers.json               ← 既有 search 產出【保留,第7步併入】
├── step6_mechanism_table_and_recall.md ← 既有機轉表 + Word §1 recall 75%【保留,第10步深化基礎】
│
│  —— _p_ 軌:pathway/landscape 半(第 1–5 步,本次新增)——
├── PLAN.md                             ← 本檔
├── data/
│   ├── kegg_pathways.json             ← L1a raw
│   ├── reactome_pathways.json         ← L1b raw
│   ├── string_network.json           ← L3a raw
│   ├── gwas_catalog.json             ← L3b raw
│   └── chembl_drugs.json             ← L4a raw
├── scripts/
│   ├── fetch_pathways.py             ← 可重跑(Open Targets 已有 raw,免重寫 fetch)
│   ├── fetch_evidence.py
│   ├── fetch_competitive.py
│   └── build_ranking.py             ← 6 維 normalize + 加權
├── step1_p_opentargets_skeleton.md  ← Batch 1:整理既有 step0_targets_raw.json 成 skeleton 表(不重拉)
├── step2_p_pathway_layer.md         ← Batch 2:pathway 兩層歸類(對照四軸)
├── step3_p_evidence.md              ← Batch 3:STRING + GWAS + 文獻
├── step4_p_competitive.md           ← Batch 4:ChEMBL + 專利 + 安全
├── step5_p_pathway_ranking.md       ← Batch 5:6 維 ranking 三榜(前半主交付)⭐
├── step5_p_knowledge_graph.canvas   ← Obsidian Canvas:pathway→靶點→藥物
├── step5_p_gap_analysis.md          ← 白地靶點 / 未開發 pathway
│
│  —— _r_ 軌:第 6–10 步深化(擴充既有機轉表,不重跑)——
├── step1_r_search_queries.md        ← 補 whitespace 軸查詢(既有已有 Q1–Q5)
├── step5_r_full_text/*.md           ← 1–3 篇綜述全文 + 雙語筆記(補既有 abstract-only)
└── step6_r_mechanism_map_deep.md    ← 在既有 recall 75% 上補全文,升級細胞×cytokine 機轉表 ⭐⭐
```

> **與既有 `step6_mechanism_table_and_recall.md` 的關係**:既有檔已是零漏機轉表(recall 嚴格75%/寬鬆100%)。第 6–10 步**不是重跑**,是抓全文補足 2 條 abstract-only 的 GT-C1/GT-C8(既有檔已標「全文補強待 NCBI 恢復」)+ 深化 beyond-scope(NLRP3 inflammasome 已找到)。

---

## 8. 工作量與順序(建議分批,先看真資料再續跑)

| 批次          | 內容                           | 產出                              | 風險                          |
| ----------- | ---------------------------- | ------------------------------- | --------------------------- |
| **Batch 1** | L0 Open Targets **復用既有 raw** | 整理既有 1593 靶點 top35 成 skeleton 表 | 最快,資料已在手,不重拉                |
| **Batch 2** | L1 pathway 庫 + 對照四軸          | acne pathway 兩層結構               | 中(KEGG 無單一 acne pathway,需補) |
| **Batch 3** | L3 STRING+GWAS+文獻            | 補 D1/D2/D4                      | 中                           |
| **Batch 4** | L4 ChEMBL + 專利               | 補 D3/D5/D6                      | 慢(專利 token)                 |
| **Batch 5** | L5 ranking + Canvas + gap    | 前半主交付物                          | 中                           |
| **🚦 交接**   | 選深挖靶點/軸 → 啟動 research agent  | —                               | —                           |
| **Batch 6** | mechanism-mapper 第 6–10 步    | **細胞×cytokine 機轉表**             | 中(fulltext 可能 paywall)      |

> **建議**:先批准 **Batch 1**,看到 Open Targets acne 真實 top-N 靶點表——**特別驗證 §2 的預測**(荷爾蒙/基質酶在頂、免疫軸不在)——再決定續跑。這跟 AD 那次「先看真資料再校準範圍」一致。

---

## 9. 風險與緩解

| 風險 | 影響 | 緩解 |
|---|---|---|
| **Open Targets 頂端是荷爾蒙軸,免疫軸缺席**(§2) | 若信 ranking 當機轉 → 漏掉 acne 核心發炎軸 | ranking 只選 whitespace;核心軸由第 6–10 步文獻建。**已在 §2 劃死** |
| KEGG 無單一 acne pathway | pathway 層不完整 | 補四軸公認通路(§3)+ Reactome 角化/脂質 |
| WikiPathways web API 失效 | pathway 來源少一 | KEGG 為主力,WikiPathways 退 WebFetch/GMP 離線 |
| 專利 API token 卡住 | D6 競品缺失 | partial-friendly ranking;退 Google Patents + ChEMBL 代理 |
| acne GWAS 命中少 | D1 分佈集中,區分力弱 | 補 Europe PMC 全文計量強化 D2 |
| fulltext paywall | 機轉表細節退化 | 標 `⚠ abstract-only`,不假裝已驗證 |
| pathway 庫基因 ID 不一致 | 兩層 join 出錯 | 統一映射 Ensembl gene ID(OT 原生) |

---

## 10. 下一步

- [x] review 本計畫書 — 已確認:延續既有 A-Acne、復用 1593 靶點 raw、雙軌 `_p_`/`_r_` 命名
- [ ] **Batch 1(進行中)**:整理既有 `step0_targets_raw.json` 成 `step1_p_opentargets_skeleton.md`,並驗證 §2 荷爾蒙軸預測
- [ ] 看完 skeleton 表再決定續跑 Batch 2–5(pathway → 證據 → 競品 → ranking)

---

*來源驗證(2026-07-10):Open Targets GraphQL 端點 `api.platform.opentargets.org/api/v4/graphql`(架構沿用 AD,MONDO:0011438 待執行時 POST 確認靶點數);KEGG REST `rest.kegg.jp/find/disease/acne` → H01445 確認;EBI OLS4 → MONDO:0011438 確認;WikiPathways web API 2026 已失效(沿用 AD 發現)。*
