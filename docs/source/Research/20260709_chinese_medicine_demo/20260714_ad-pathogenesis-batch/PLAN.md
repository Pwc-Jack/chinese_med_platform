# 異位性皮膚炎 (Atopic Dermatitis) 致病機轉 Pathway Landscape — Run A 執行計畫書

> **Session**: `20260714_ad-pathogenesis-batch`(Run A — 致病機轉 Pathogenesis)
> **建立日**: 2026-07-14
> **狀態**: 🔄 執行中 — Batch 0 完成,Batch 1 進行中
> **來源**: 2026-07-13/14 會議決議(Justin 的 To-Do List)——AD 致病機轉版本**從 Batch 0 完整重跑一遍**,不沿用 `20260713_ad-immunopathology/` 既有產出,前端定版為 **Batch 0–6 共 7 個檢查點**,每個 Batch 都是研究人員(使用者本人,非外部客戶)的確認點。
> **範本**: [痤瘡 Pathway Landscape](../20260708_acne-immunopathology/PLAN.md)(方法論基準,已訂版)
> **姊妹 session**: `20260714_ad-moa-batch/`(Run B — 作用機轉 MoA,現有核准藥物的作用機轉,同一套 Batch 0–6 命名規則,供前端用同一組 pattern 讀兩個 run)
> **定位**: 對應 [README 八步驟](../../README%202.md) 的 **Step 1 — Target Identification & Validation**。

---

## 0. 與既有 AD 資產的關係(為何是「重跑」而非「沿用」)

專案裡已經有三份 AD 相關的既有產出(`20260626_atopic-dermatitis-pathway-mapping/` 的 347 篇論文池、`20260630_atopic-dermatitis-pathway-landscape/` 的 landscape 骨架、`20260713_ad-immunopathology/` 融合版交付物,含已完成的 Body 卡)。這些**都不是本次要沿用的資料來源**——2026-07-13/14 會議明確決議:Pathogenesis 版本要**從 Batch 0 完整重跑**,所有 API 拉取與文獻篩選都重新執行,理由是要讓前端拿到的 Batch 0–6 每一步都是這次(2026-07-14)真實產生、格式一致、可獨立驗證的資料,而不是把舊 session 的產出改名搬過來。

**沿用的只有研究範疇定義本身**(disease anchors、PICO、四象限標的清單起點、6 維評分方法論)——這些是「這次要研究什麼」的定義,不是「可重跑的資料」,所以不必重新發明,但所有分數與內容都用這次新拉的資料重新算。

`20260713_ad-immunopathology/` 完整保留在原位,作為方法論比對與品質基準,不刪除、不搬移。

---

## 1. 疾病錨點(沿用已驗證的 AD anchors)

| 本體 | ID | 驗證 |
|---|---|---|
| **Open Targets / MONDO** | **MONDO:0004980**(atopic eczema;EFO_0000274 已 obsolete) | ✅ 已於 20260630 session 驗證 |
| **KEGG disease** | **H01358** | ✅ 已驗證 |
| **MeSH** | D003876 | ✅ 已驗證 |

---

## 2. 四象限標的(研究範疇起點,非最終結果)

| 象限 | 標的 | 特徵 |
|---|---|---|
| **red_sea(已確立)** | IL13, IL4R, IL31RA, JAK1, JAK2, TYK2 | 已有核准藥物(dupilumab、abrocitinib 等),Th2/JAK-STAT 主軸 |
| **emerging(新興)** | TNFSF4/OX40L, IL1RL1/ST2, INPP5D, IL22 | 臨床試驗中,alarmin/window-closing 軸 |
| **whitespace(白地)** | IL7R, IL6R, IL18R1, CYP24A1 | 高遺傳證據、零 AD 藥物 |
| **barrier(屏障)** | FLG, OVOL1 | 最強遺傳訊號,結構性、目前不可成藥 |

> ⚠️ 這張表是**上一輪(20260630)ranking 的結果**,列在這裡只作研究範疇起點參照。這次 Batch 5 會用全新拉取的資料重新計算 6 維分數——若某標的因新資料而移出/移入象限,以這次(2026-07-14)重算結果為準,並在 Batch 5 產出中明確標註與上一輪的差異。

---

## 3. 資料來源清單(沿用已驗證端點,Batch 1–4 皆重新呼叫)

| # | 來源 | 收什麼 | 存取 | 狀態 |
|---|---|---|---|---|
| **L0** | Open Targets | 疾病↔靶點↔證據 + 關聯分數 | GraphQL `api.platform.opentargets.org/api/v4/graphql` | ✅ 端點已驗證,重新拉取 |
| **L1a** | KEGG | pathway 圖 + disease H01358 藥物清單 | REST `rest.kegg.jp` | ✅ 已驗證 |
| **L1b** | Reactome | 分子反應網路 | ContentService REST | ✅ 公開 API |
| **L1c** | WikiPathways | 社群策展 pathway | REST(不穩,web API 曾失效) | ⚠️ 備援:WebFetch 半自動 |
| **L3a** | STRING | 蛋白互作網路,算 degree/betweenness | REST `string-db.org/api` | ✅ 公開 API |
| **L3b** | GWAS Catalog | 疾病-變異關聯 | REST API | ✅ 公開 API |
| **L3c** | 文獻(PubMed/Europe PMC) | 最新機轉論文補強 | E-utilities / Europe PMC REST | ✅ 公開 API |
| **L4a** | ChEMBL | 生物活性 + 開發階段 | REST `ebi.ac.uk/chembl/api` | ✅ 公開 API |
| **L4b** | 專利 — The Lens | 全球專利 | lens.org API(需 token) | ⚠️ 若卡住退 ChEMBL max_phase 代理(同上一輪策略) |
| **L4c** | 專利 — Google Patents | 備援 | WebFetch | ✅ 備援 |

---

## 4. 六維評分維度(沿用權重,重新計算分數)

| 維度 | 權重 | 資料來源 | 說明 |
|---|---|---|---|
| **D1 因果關聯** | 0.30 | OT genetic + GWAS Catalog | 主幹維度 |
| **D2 人類證據** | 0.15 | OT human-derived evidence | — |
| **D3 可成藥性** | 0.20 | OT tractability + ChEMBL | small molecule / antibody bucket |
| **D4 中心性** | 0.10 | STRING network | degree / betweenness |
| **D5 安全風險**(反向) | 0.10 | OT safety | 黑框警示扣分 |
| **D6 競品差異化**(反向) | 0.15 | ChEMBL max_phase + 專利擁擠 | 防止 D6(無藥=1.0)獨大 |

輸出三榜:**綜合分** / **驗證度排序**(fast-follow)/ **白地排序**(first-mover)。

---

## 5. Batch 0–6 命名規則與內容(定版,Run A / Run B 共用同一套 pattern)

| Batch | 內容 | 主要輸出檔 |
|---|---|---|
| **Batch 0** | Config / PICO / 研究範疇 | `batch0_config.json`, `batch0_config.md` |
| **Batch 1** | Open Targets 骨架(L0) | `batch1_opentargets.json`, `batch1_opentargets.md` |
| **Batch 2** | Pathway 庫:KEGG+Reactome+WikiPathways(L1) | `batch2_pathways.json`, `batch2_pathways.md` |
| **Batch 3** | 證據增補:STRING+GWAS+文獻(L3) | `batch3_evidence.json`, `batch3_evidence.md` |
| **Batch 4** | 競品層:ChEMBL+專利+MoA方向(L4) | `batch4_competitive.json`, `batch4_competitive.md` |
| **Batch 5** | 6 維 ranking + 知識圖譜(L5) | `batch5_ranking.json`, `batch5_ranking.md`, `batch5_knowledge_graph.canvas` |
| **Batch 6** | Research Agent:search→screen→export→fulltext→sota→機轉表 | `batch6_search_queries.md`, `batch6_raw_papers.json`, `batch6_screening_results.md`, `batch6_shortlist.json`, `batch6_references_apa.md`, `batch6_citation_keys.md`, `batch6_references.bib`, `batch6_full_text/`, `batch6_sota_review.md`, `batch6_mechanism_map.json`, `batch6_mechanism_map.md`, `batch6_knowledge_graph.canvas` |
| **Final** | 融合交付物 + 前端狀態索引 | `knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md`, `batch_manifest.json` |

**互動模型**:使用者是研究人員,不是外部客戶。前端依序呈現 Batch 0→6 的輸出,使用者逐一確認無誤後按 confirm 才進入下一個 Batch——每個 Batch 都是檢查點,不是只有選擇性的 4 個決策點。

**Batch 6 引擎**:專案目前沒有獨立的 `mechanism-mapper` skill(acne PLAN.md 提及但實際不存在於 `.claude/skills/`),Batch 6 直接串接標準 pipeline:`research-screen` → `research-export` → `research-fulltext` → `research-sota`,並在 `research-sota` 產出之上額外整理成固定欄位機轉表(`cell type | induced by | cytokine(s) | disease | PMID`),與 `20260713_ad-immunopathology/` 及 acne session 已驗證有效的格式一致。

---

## 6. Batch 6 文獻範疇

Batch 6 使用 `20260626_atopic-dermatitis-pathway-mapping/` 的 347 篇系統性搜尋論文池作為篩選輸入(該池本身是系統性 4 資料庫搜尋 + 去重的產出,重新執行同一組查詢預期只會新增近 2 週內發表的少量論文,不足以證成重新搜尋的成本)。**篩選、匯出、全文、SOTA 綜整這四步驟則完全重新執行**,不搬用 `20260713_ad-immunopathology/step3_r~step6_r` 的既有評分與產出——這是會議決議「從頭完整重跑」在 Batch 6 的具體落實。

若篩選後發現白地象限(IL7R/IL18R1/CYP24A1)覆蓋不足,比照上一輪作法補充 Q6 定向搜尋。

---

## 7. 工作量與順序

| 批次 | 內容 | 風險 |
|---|---|---|
| **Batch 0** | Config/PICO | ✅ 已完成 |
| **Batch 1** | L0 Open Targets 重新拉取 | 低,端點穩定 |
| **Batch 2** | L1 pathway 庫 | 中,WikiPathways API 可能不穩 |
| **Batch 3** | L3 STRING+GWAS+文獻 | 中 |
| **Batch 4** | L4 ChEMBL+專利 | 慢(專利 token 可能卡住) |
| **Batch 5** | L5 ranking+Canvas+gap | 中 |
| **Batch 6** | Research agent 全流程重跑(347 篇重新篩選→全文→SOTA→機轉表) | 高,工作量最大;比照先前經驗分批次以 2 個並行 background agent 處理篩選/全文抓取,避免併發連線失敗 |

---

## 8. 風險與緩解

| 風險 | 影響 | 緩解 |
|---|---|---|
| 重新拉取的即時分數與上一輪(20260630/20260713)不同 | 象限歸屬可能改變 | Batch 5 明確標註與上一輪差異,不隱藏變動 |
| WikiPathways web API 不穩 | pathway 層不完整 | KEGG+Reactome 為主力,WikiPathways 退 WebFetch |
| 專利 API token 卡住 | D6 競品缺失 | 退 Google Patents + ChEMBL max_phase 代理(同上一輪策略) |
| 347 篇重新篩選分數與上一輪不同 | 機轉表覆蓋範圍可能微調 | 若差異顯著,在 Batch 6 產出中說明原因(如評分標準理解精進) |
| Agent 高併發連線失敗(已知問題,見 20260713 session 經驗) | 篩選/全文抓取中斷 | 沿用已驗證的緩解模式:先跑 1 個前景 agent,之後降到 2 個並行背景 agent |
| Body 卡含領域宣稱 | 未經專業審查不可 promote | 沿用專案標準做法(見 memory:`feedback-professional-review-before-promotion`),完成後標記 `awaiting_professional_review: true`,不主動 promote 進 `20_Knowledge/` |

---

## 9. 下一步(2026-07-14 更新:全部完成)

- [x] Batch 0:`batch0_config.json` / `batch0_config.md` 完成
- [x] Batch 1:重新呼叫 Open Targets GraphQL,產出 `batch1_opentargets.json` / `.md`(3,207 個靶點,即時拉取)
- [x] Batch 2–5:依序重跑 pathway/evidence/competitive/ranking(KEGG+Reactome 17 條通路、STRING+GWAS 2,201 筆關聯、ChEMBL 199 個 AD 藥物、6 維 ranking + 知識圖譜)
- [x] Batch 6:347+24 篇重新篩選(6 agent 平行 + 校準稽核 + 去重複 → 199 篇納入)→ 匯出 → 全文(15 篇,80% 取得率)→ SOTA → 50 列 PMID 機轉表
- [x] 融合 Batch 5+6 為最終 Body 卡(v2),記錄待專業審查狀態 → `knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md`
- [x] 產出 `batch_manifest.json` 供前端讀取每個 Batch 的完成狀態

**狀態**:Run A 全部 Batch 0–6 已完成(2026-07-14)。Body 卡標記 `awaiting_professional_review: true`,尚未 promote 進 `20_Knowledge/`。

---

*建立於 2026-07-14,承 2026-07-13/14 會議決議(Justin 的 To-Do List)。方法論基準:[acne PLAN.md](../20260708_acne-immunopathology/PLAN.md)。*
