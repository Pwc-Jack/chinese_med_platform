# 異位性皮膚炎 Pathway Landscape — 執行計畫書

> **Session**: `20260630_atopic-dermatitis-pathway-landscape`
> **建立日**: 2026-06-30
> **狀態**: 📋 計畫書 (待 review,尚未拉資料)
> **目標**: 盡可能完整覆蓋全世界已被收錄的 AD 致病 pathway,以「pathway → 靶點」兩層結構整理,並用 6 維評分對所有靶點做 ranking。
> **定位**: 對應 [README 八步驟](../../README%202.md) 的 **Step 1 — Target Identification & Validation**(README L42–57)。

---

## 0. 先講清楚做得到什麼、做不到什麼(誠實邊界)

| 你問的 | 現實答案 |
|---|---|
| 「找到全世界**所有** AD pathway」 | ⚠️ 字面「窮盡」不可能。但能做到**領域共識認可的完整覆蓋**:KEGG + Reactome + WikiPathways 收錄的全部 AD pathway + Open Targets 列出的全部關聯靶點。這已涵蓋製藥界實際在看的範圍。真正「全新、尚未被任一資料庫收錄」的 pathway 只存在於最新論文,靠 Layer 3 文獻補。 |
| 「除了文獻能搜資料庫嗎」 | ✅ 能,而且資料庫是 pathway 研究的**主力**,文獻是輔助。見 Layer 0–3。 |
| 「能搜專利嗎」 | ✅ 能。見 Layer 4。專利反映「靶點商業熱度 + 擁擠程度」。 |
| 「能把所有 pathway 做 ranking 嗎」 | ✅ 能。用 6 維客觀分數組多維評分表。見 Layer 5。 |

**ranking 不是憑感覺**,每一維都對應一個可程式抓取的客觀來源,scoring 規則在 Layer 5 寫死、可複現。

---

## 1. 範圍決策(已與使用者確認)

- **Ranking 單位**:✅ **兩層 (pathway → 靶點)** — 先把 pathway 分類,每條 pathway 下再列並排序其中靶點。
- **評分維度**:✅ **完整 6 維**(含專利)— 對齊 README L44。
- **疾病錨點**:Atopic Dermatitis = **EFO_0000274**(Open Targets / EFO 本體);MeSH = D003876;MONDO = MONDO:0004980。

---

## 2. 資料來源清單(全部已驗證可用 / 已標註時效風險)

| #       | 來源                              | 收什麼                                   | AD 用法                                                            | 存取方式                                                                            | 驗證狀態         |
| ------- | ------------------------------- | ------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------ |
| **L0**  | **Open Targets**                | 疾病↔靶點↔證據(整合 GWAS/文獻/通路/藥物),**自帶關聯分數** | EFO_0000274 → 全部關聯靶點 + overallScore + 各 datatype 分數              | GraphQL `https://api.platform.opentargets.org/api/v4/graphql`                   | ✅ 端點確認       |
| **L1a** | **KEGG Pathway**                | 經典訊號/代謝 pathway 圖                     | `find/pathway/atopic dermatitis` → hsa pathway IDs;再 `get` 拿基因清單 | REST `https://rest.kegg.jp/`                                                    | ✅ REST 可用    |
| **L1b** | **Reactome**                    | 人類分子反應網路(細到反應層)                       | AD cytokine signaling 拆到反應                                       | ContentService REST + AnalysisService                                           | ✅ 公開 API     |
| **L1c** | **WikiPathways**                | 社群策展 pathway(有 AD 專屬條目)               | 搜 AD pathway、抓 GPML/基因                                           | REST API                                                                        | ✅ 公開 API     |
| **L2**  | (由 L1 + L0 交叉)                  | pathway 內的基因/靶點                       | 每條 pathway 的基因 → 對回 L0 證據分數                                      | 本地 join                                                                         | —            |
| **L3a** | **STRING**                      | 蛋白互作網路                                | 把靶點連成網路,算 degree / betweenness(通路中心性)                            | REST `https://string-db.org/api/`                                               | ✅ 公開 API     |
| **L3b** | **GWAS Catalog**                | 疾病-變異關聯                               | AD 的 genome-wide 顯著關聯基因                                          | REST API                                                                        | ✅ 公開 API     |
| **L3c** | **文獻 (PubMed/Europe PMC)**      | 最新機轉論文                                | 補資料庫尚未收錄的新 pathway                                               | E-utilities / Europe PMC REST                                                   | ✅ 公開 API     |
| **L4a** | **ChEMBL**                      | 生物活性 + 藥物開發階段                         | 每靶點的已知藥物 / max_phase(臨床階段)                                       | REST `https://www.ebi.ac.uk/chembl/api/`                                        | ✅ 公開 API     |
| **L4b** | **專利 — The Lens**               | 全球專利(學術免費)                            | 每靶點專利數、近年趨勢、主要 assignee                                          | lens.org API(需免費 token)                                                         | ⚠️ 需申請 token |
| **L4c** | **專利 — USPTO Open Data Portal** | 美國專利                                  | 同上(美國範圍)                                                         | `https://data.uspto.gov/` ⚠️ **PatentsView legacy hub 已於 2026-06-05 下線**,改用 ODP | ⚠️ 端點遷移中     |
| **L4d** | **專利 — Google Patents**         | 全球專利(human-readable 備援)               | 手動/半自動查擁擠度                                                       | WebFetch / scholar.google                                                       | ✅ 備援         |

> **專利策略**:優先 The Lens(全球 + 有結構化 API);若 token 申請卡住,退到 Google Patents 半自動 + USPTO ODP。專利這層**最可能成為瓶頸**,Layer 5 的 ranking 會設計成「專利維度缺失時仍可出 partial ranking」。

---

## 3. 六層執行架構

```
Layer 0  疾病錨定      Open Targets EFO_0000274 → 全部關聯靶點 + 證據分數(骨架)
Layer 1  Pathway 層    KEGG + Reactome + WikiPathways → 所有 AD pathway + 各自基因清單
Layer 2  靶點層        pathway 基因 ∪ Open Targets 靶點 → 對應證據(兩層結構成形)
Layer 3  證據增補      STRING(中心性) + GWAS(遺傳) + 文獻(最新機轉)
Layer 4  競品/專利     ChEMBL(已上市藥+臨床階段) + Lens/USPTO(專利擁擠度)
Layer 5  Ranking       6 維加權評分 + Obsidian Canvas 知識圖譜
```

對應 `/research` pipeline:**L0–L1 = step2 search 的擴充**(從只搜文獻 → 資料庫+專利+文獻三源)、L5 = step6 SOTA + knowledge_graph.canvas。

---

## 4. 六維評分維度(對齊 README L44)

| 維度                           | README 對應        | 資料來源                                          | scoring 規則(0–1 normalize)                     |
| ---------------------------- | ---------------- | --------------------------------------------- | --------------------------------------------- |
| **D1 因果關聯** Causal relevance | causal relevance | Open Targets genetic + GWAS Catalog           | genetic association score;有 GWAS hit 加權       |
| **D2 人類證據** Human relevance  | human relevance  | Open Targets(human genetic / expression / 文獻) | overallScore 的 human-derived 部分               |
| **D3 可成藥性** Druggability     | druggability     | Open Targets tractability bucket + ChEMBL     | small molecule / antibody tractability bucket |
| **D4 可檢測性** Assay ability    | assay ability    | ChEMBL assay 數 + STRING(是否有已知 readout)        | 已知 bioassay 數量分級                              |
| **D5 安全風險** Safety liability | safety liability | Open Targets safety + 必要表現組織                  | 反向計分(風險越高扣越多);黑框警示標記                          |
| **D6 競品差異化** Competitive     | 競品差異化            | ChEMBL max_phase + 專利擁擠度                      | 反向:已上市/擁擠 = 紅海扣分,白地加分                         |

**綜合分** = 加權和(預設等權,Layer 5 提供可調權重)。輸出兩種 ranking:
- **「驗證度排序」**(D1+D2+D3 高 = 最穩,適合 fast-follow)
- **「白地排序」**(D1+D2 高 但 D6 低 = 有證據但競爭少,適合 first-mover)

---

## 5. 預期產出檔案

```
10_Research/20260630_atopic-dermatitis-pathway-landscape/
├── PLAN.md                          ← 本檔
├── step0_session_config.json        ← PICO + 來源清單(餵 pipeline)
├── data/
│   ├── opentargets_targets.json     ← L0 raw
│   ├── kegg_pathways.json           ← L1a raw
│   ├── reactome_pathways.json       ← L1b raw
│   ├── wikipathways.json            ← L1c raw
│   ├── string_network.json          ← L3a raw
│   ├── gwas_catalog.json            ← L3b raw
│   ├── chembl_drugs.json            ← L4a raw
│   └── patents_<source>.json        ← L4 raw
├── scripts/
│   ├── fetch_opentargets.py         ← 可重跑的拉資料腳本
│   ├── fetch_pathways.py
│   ├── fetch_patents.py
│   └── build_ranking.py             ← 6 維 normalize + 加權
├── step6_pathway_ranking.md         ← 兩層 ranking 表(主交付物)
├── step6_knowledge_graph.canvas     ← Obsidian Canvas:pathway→靶點→藥物
└── step7_gap_analysis.md            ← 白地靶點 / 未開發 pathway
```

---

## 6. 工作量與順序(建議分批執行)

| 批次          | 內容                        | 產出                          | 預估        |
| ----------- | ------------------------- | --------------------------- | --------- |
| **Batch 1** | L0 Open Targets 拉骨架       | 全部 AD 靶點 + 證據分數表            | 最快,先看到真資料 |
| **Batch 2** | L1 三個 pathway 庫           | 所有 AD pathway + 基因清單,兩層結構成形 | 中         |
| **Batch 3** | L3 證據增補(STRING+GWAS+文獻)   | 補齊 D1/D2/D4                 | 中         |
| **Batch 4** | L4 ChEMBL + 專利            | 補齊 D3/D5/D6(專利可能卡 token)    | 慢,有風險     |
| **Batch 5** | L5 ranking + Canvas + gap | 主交付物                        | 中         |

> **建議**:先批准 Batch 1,看到 Open Targets 真實 top-N 靶點表後,再決定要不要全跑。這樣你能用真資料校準範圍,而不是一次 commit 整個工程。

---

## 7. 風險與緩解

| 風險                                               | 影響           | 緩解                                                |
| ------------------------------------------------ | ------------ | ------------------------------------------------- |
| 專利 API token 申請卡住                                | D6 競品維度缺失    | ranking 設計成 partial-friendly;退 Google Patents 半自動 |
| USPTO PatentsView 端點 2026-06 遷移未穩                | 美國專利抓不到      | 改用 The Lens(全球涵蓋更廣)                               |
| pathway 庫之間基因 ID 不一致(KEGG vs Ensembl vs UniProt) | 兩層 join 出錯   | 統一映射到 Ensembl gene ID(Open Targets 原生)            |
| 「全世界所有」過度承諾                                      | 期待落空         | 已在 §0 劃界;最新 pathway 靠 L3 文獻補但不保證窮盡                |
| Open Targets 關聯靶點數百個                             | ranking 過長失焦 | 設 overallScore 閾值(如 top 50)+ 全表存 JSON 備查          |

---

## 8. 下一步(等你決定)

- [ ] **review 本計畫書** — 維度、來源、範圍有沒有要改?
- [ ] 批准後我先跑 **Batch 1 (Open Targets)**,產出真實靶點表給你看
- [ ] 看完真資料再決定是否續跑 Batch 2–5

---

*來源驗證紀錄(2026-06-30):Open Targets GraphQL 端點 `api.platform.opentargets.org/api/v4/graphql` 確認;KEGG REST `rest.kegg.jp` 確認;PatentsView legacy hub 已於 2026-06-05 下線,改 USPTO ODP `data.uspto.gov`。*
