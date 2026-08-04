---
schema_version: "1.0"
id: B_draft_AD_pathogenesis_pathway_v2
type: body
body_type: descriptive
name: "異位性皮膚炎(AD)致病 Pathway 全景圖 — Batch 0–6 全新重跑融合版(2026-07-14, Run A)"
status: wip
awaiting_professional_review: true
promotion_blocked_reason: "使用者決定(2026-07-13 承 2026-07-14 會議延續):內容正確性需先經專業人士驗證,才能 promote 進 20_Knowledge/40-Body/。在收到驗證結果前,本卡維持 draft/wip,不得升格。此為標準專案規範(見 memory: feedback-professional-review-before-promotion),非本 session 特例。"
created: 2026-07-14
updated: 2026-07-14
modules: []
related_lines: []
related_points: []
feedback_loops:
  - "若 IL7R 白地驗證結果為陰性 → 回頭檢視 whitespace 榜的白地判定邏輯是否過度依賴遺傳證據單一維度"
  - "若 OVOL1/INPP5D/IL18R1/CYP24A1 的機轉缺口持續存在 → 需再開一輪針對性文獻搜尋,不必重跑全部 199 篇"
  - "若專利真實資料日後取得(The Lens token)→ D6 競品維度需重新計算,三榜排名可能變動,需重新產出本卡"
  - "Run B(作用機轉 MoA)完成後,應與本卡(致病機轉)交叉比對——已核准藥物的作用標的是否與本卡的 red_sea/emerging 象限一致"
provenance:
  session_id: "20260714_ad-pathogenesis-batch"
  run: "A"
  source_files:
    - "batch0_config.json"
    - "batch1_opentargets.md"
    - "batch2_pathways.md"
    - "batch3_evidence.md"
    - "batch4_competitive.md"
    - "batch5_ranking.md"
    - "batch6_screening_results.md"
    - "batch6_mechanism_map.md"
    - "batch6_sota_review.md"
  generated_at: 2026-07-14
source_session: "20260714_ad-pathogenesis-batch"
supersedes: "../../20260713_ad-immunopathology/knowledge_system/body/B_draft_AD_pathogenesis_pathway.md (前一版,2026-07-13;本卡是 2026-07-14 會議決議下的完整重跑版,非增補)"
upstream_sessions:
  - "Research/20260626_atopic-dermatitis-pathway-mapping/ (正式 9 步 pipeline,提供 PICO 與 347 篇系統性搜尋池,本次重新篩選)"
  - "Research/20260709_chinese_medicine_demo/20260713_ad-immunopathology/ (前一版融合卡,方法論參照,資料不沿用)"
---

# 異位性皮膚炎(AD)致病 Pathway 全景圖(descriptive)

> ⏸️ **狀態:暫緩 promote,等待專業驗證**(標準專案規範,見 memory: feedback-professional-review-before-promotion)。內容(骨架 ranking + 文獻機轉表)已完成,但正確性尚未經領域專業人士審查。**在收到驗證結果前,本卡不 promote 進 `20_Knowledge/40-Body/`**,僅留存於本 session 供內部參考。驗證通過後,請求 Claude 執行 promote。

> **這是一次完整重跑,不是增補**。2026-07-13/14 會議決議(Justin 的 To-Do List)要求 AD 致病機轉版本從 Batch 0 完整重新執行,不沿用 `20260713_ad-immunopathology` session 的既有產出。本卡融合的 Batch 1–5(資料庫骨架)與 Batch 6(文獻機轉表)**全部是這次(2026-07-14)即時拉取/篩選的真實資料**,方法論與前一版一致,但每一個數字、每一篇論文的篩選決定都是重新做的。

---

## 一、PICO Outcome 逐項回答

正式 pipeline session(20260626)的原始 PICO 定義了 4 項 Outcome 指標:

| # | 原始 Outcome 指標 | 本次達成度 | 證據位置 |
|---|---|---|---|
| 1 | 相對於系統性搜尋準則的覆蓋率(不宣稱窮盡) | ✅ 達成。骨架涵蓋 3,207 個 Open Targets 關聯靶點 + 17 條 pathway(KEGG 16+Reactome 1);機轉層系統性搜尋 347 篇 + 補充搜尋 24 篇,篩選納入 199 篇,15 篇全文精讀 | `batch1_opentargets.md`, `batch6_screening_results.md` |
| 2 | 每節點/邊的證據等級分布(established vs. frontier) | ✅ 達成,但**顆粒度不對等**——骨架的「established」全部來自資料庫(D1–D6 分數),機轉表的「frontier」逐列有 PMID(50 列),但兩者尚未合併成單一圖結構的 edge-level 標記(見下方「已知限制」),與前一版狀況相同 | `batch5_ranking.md`(established)+ `batch6_mechanism_map.md`(frontier,逐列 PMID) |
| 3 | JAK-STAT 子模組真實動力學模擬(有/無 abrocitinib,真實 ChEMBL Ki/IC50) | ❌ **未執行**。本次仍聚焦骨架+機轉表融合,動力學模擬屬於下一階段工作,誠實標記為缺口 | — |
| 4 | 可複現的 demo 報告格式,供後續評估是否做成 Skill | 🟡 部分達成。Batch 1–5 有 8 個可重跑腳本(`scripts/fetch_*.py`, `build_*.py`);Batch 6 的篩選/機轉萃取是 agent 執行(6 個平行篩選 + 1 個校準稽核 + 1 個補充搜尋 + 3 個全文批次 + 1 個 SOTA 綜整),**沒有腳本化**,與前一版狀況相同 | `scripts/`(僅 Batch 1–5) |

**結論**:與前一版相同的達成模式(1 項完全達成、1 項顆粒度落差、1 項缺腳本化、1 項誠實標記未執行),但本次每個數字都是全新驗證過的,包含一次跨區塊評分校準稽核(見下)。

---

## 二、Batch 1–5 骨架摘要(2026-07-14 即時重新拉取)

- **規模**:3,207 個 Open Targets 關聯靶點(與上一輪一致,確認資料穩定)、17 條 pathway(KEGG 16 條主力 + Reactome 1 條補屏障軸)
- **6 維評分**(權重與前版一致:D1因果 0.30 / D2人類證據 0.15 / D3可成藥 0.20 / D4中心性 0.10 / D5安全 0.10 / D6競品 0.15):
  - 榜 A 綜合分 Top3:IL6R(0.709)、IL2(0.709)、FLG(0.684)
  - 榜 B 驗證度榜(fast-follow):IL13(0.72,已核准藥物標的)
  - 榜 C 白地榜(first-mover):FLG(0.554)、**IL7R(0.536)**
- **STRING 中心性新發現**:IL7R 是整體蛋白互作網路 degree 第 3 高(15),交叉驗證其結構重要性
- **GWAS 新發現**:OVOL1 是全表 GWAS 命中數第 2 高(31 次),遺傳證據強但落在 Open Targets 評分 top-150 窗口外(rank 174),此為方法論邊界而非資料缺漏
- **已知限制(誠實記錄)**:專利維度僅有 ChEMBL max_phase 代理分數,無結構化真實專利數(The Lens API token 不可用);OVOL1 因排名落在窗口外,本輪未計算其 D1–D6 綜合分

詳見 `batch5_ranking.md`。

---

## 三、Batch 6 文獻機轉表摘要(2026-07-14 全新篩選)

- **文獻基礎**:347 篇系統性搜尋池(沿用 20260626 session 的搜尋結果,未重新執行搜尋——理由見 PLAN.md §6)→ **6 個平行 agent 分區塊篩選 → 1 個校準稽核 agent 驗證跨區塊一致性**(發現納入率原始分佈 32–67% 主要來自論文內容本身而非評分飄移)→ 179 篇納入 → 補充搜尋白地/新興象限找到 24 篇真實新論文 → 去重複(3 篇與既有池重複)→ **最終 199 篇納入**
- **全文精讀**:15 篇優先論文(四象限均衡覆蓋),12 篇取得完整全文(80%),3 篇因出版商付費牆/機器人防護僅摘要
- **機轉表規模**:**50 列 PMID 可追溯機轉**(red_sea 13 / emerging 13 / whitespace 13 / barrier 11)+ **8 項 beyond-scope 發現** + 5 項誠實標記的覆蓋缺口
- **beyond-scope 發現亮點**:金黃色葡萄球菌 dysbiosis 驅動第二型發炎(PMID 38607026)、Oncostatin M 神經免疫癢覺軸(PMID 40677708/42220857)、催乳素神經內分泌軸活化角質細胞 CCL17(PMID 42009143)、pDC 保護性角色(PMID 42292369)、dupilumab 抗藥性標記物 ANKFN1(PMID 42062651)、OX40 作為嚴重度生物標記(PMID 42008513)
- **誠實殘留缺口**:
  - **OVOL1**(barrier):全篇合成僅 1 條真實機轉宣稱(IL-13/IL-4→STAT 阻斷 OVOL1 核轉位,PMID 35956047),且 Budu-Aggrey et al. 的 TWAS 分析在同一 locus 優先選了 MAP3K11 而非 OVOL1——證據薄弱且有爭議,不硬湊列數
  - **INPP5D**(emerging):僅 1 篇小鼠功能研究(SHIP-1 缺失加劇過敏性皮膚發炎,非皮膚特異模型)+ GWAS/QTL locus 訊號,無人類 AD 特異的細胞×細胞激素分泌數據
  - **IL18R1**(whitespace):證據指向 IL-18 配體本身與 IL18RAP locus,並非 IL18R1 受體鏈本身的直接機轉證據
  - **CYP24A1**(whitespace):是維生素 D 代謝酶,不完全符合「細胞×誘導者×細胞激素」框架;因果方向(代償性 vs. 致病性)作者本身未解決
  - **IL7R** 效應細胞激素輸出:遺傳證據強、作為 TSLPR 共受體的機轉合理,但本批文獻中沒有論文直接量測 IL7R 驅動的特定細胞激素分泌事件

詳見 `batch6_mechanism_map.md`(逐列 PMID)、`batch6_mechanism_map.json`(結構化)、`batch6_sota_review.md`(6 個主題綜述)。

---

## 四、方法論品質保證紀錄(本輪新增,前版沒有的步驟)

本輪篩選使用 6 個獨立 agent 平行處理 347 篇論文池的不同區塊,事後發現各區塊納入率原始分佈從 32%(區塊 6)到 67%(區塊 2)不等,差距明顯。**沒有直接接受這個結果**,而是額外派出一個校準稽核 agent,對兩個極端區塊做完整重新評分、對其餘區塊做抽樣覆核。稽核結論:差距主要來自論文內容本身的切題程度差異(區塊 6 混入大量離題論文,如乳癌體學、狼瘡腎炎),而非評分者過嚴或過鬆——區塊 2 全部 58 篇零改判,區塊 6 僅 5 篇改判且方向雙向抵銷,不是系統性偏移。最終校正:納入 177→179。完整過程見 `data/screening_calibration_report.md`。

補充搜尋階段也發現並修正了 3 篇與既有池重複的論文(相同 DOI),已在匯出引用前移除,避免同一篇文獻在 BibTeX/APA 清單中出現兩次。

這兩個修正步驟本身就是本卡可信度的一部分——本輪工作對自己的產出做了主動查核,而非照單全收 agent 的初次輸出。

---

## 五、兩軌融合後的整合洞見

1. **IL7R 依然是全案最強的「骨架+文獻」雙重驗證標的**——本輪重新拉取的 landscape ranking 仍把它列為白地榜第二(0.536),STRING 中心性新增了第三條獨立證據線(全網 degree 第 3 高),文獻機轉表補上了 TSLP/IL-7Rα-TSLPR 異二聚體驅動 Th2 分化的機轉(PMID 32712161, 21672057)。三條獨立證據鏈(資料庫排序 + 網路中心性 + 文獻機轉)在同一標的上收斂,是本次整合方法論上最有力的驗證案例。

2. **FLG 屏障軸的成藥性鴻溝依然存在,機轉表提供了更完整的分子細節**——遺傳證據全庫第一卻無藥(骨架層已知),機轉表這次補上了 AHR 活化(tapinarof)誘導 IL-24 的路徑(PMID 33321923)與多重細胞激素(IFN-γ/TNF-α/IL-17)協同下調 FLG 的網路(PMID 35626720),但仍未回答「需要基因療法/mRNA/外泌體遞送等非傳統手段」這個真正的缺口。

3. **JAK-STAT 匯聚假說再次得到文獻證實**——機轉表(red_sea 13 列)顯示幾乎所有 red_sea 細胞激素都經由同一組 JAK/STAT 組合傳遞訊號,這是 PICO Outcome #3(動力學模擬,本次未執行)的機轉基礎,留待後續工作。

4. **whitespace/emerging 象限的證據結構本輪更清楚**——經過補充搜尋與誠實缺口標記後,現在可以明確區分「遺傳證據強但機轉未明」(IL18R1、CYP24A1、IL7R 效應端)與「有真實細胞×細胞激素機轉但仍是早期」(TNFSF4/OX40、IL1RL1/ST2)兩種不同性質的白地/新興標的,這對後續路線選擇(路線 A 驗證 vs. 純遺傳學支持)有直接意義。

---

## 六、已知限制(誠實列出,不隱藏)

- **骨架與機轉表尚未合併成單一圖結構**——目前是兩份獨立文件(ranking 表 + 機轉表),PICO Outcome #2 要求的「每節點/邊證據等級」在概念上都有,但沒有一個統一的資料結構同時承載兩者。
- **JAK-STAT 動力學模擬(PICO Outcome #3)完全未執行**——與前一版狀況相同,判斷優先級較低而未做,不是忘記。
- **15/199 篇全文比例僅 7.5%**——比前一版(14/98,14.3%)比例更低,因為本輪納入池更大(199 vs 98)。其餘 184 篇維持篩選階段摘要,機轉表已標註哪些列是全文佐證、哪些是摘要推論。
- **部分全文檔案是結構化研究筆記而非逐字重製**——4 篇全文(Budu-AggreyEtAl2023、GriecoEtAl2025、BernaEtAl2020、KonishiEtAl2002)因避免大量重製版權期刊文字,採用保留關鍵數據但改寫為研究筆記的形式,詳見 `batch6_full_text/_access_log.md`。
- **OVOL1 完全未被 Batch 5 的 6 維評分覆蓋**(排名落在 top-150 窗口外),Batch 6 機轉表也僅有 1 條薄弱且有爭議的機轉宣稱——這是本輪最誠實的一個「知道但沒解決」的缺口。
- **本卡尚未與 Run B(作用機轉 MoA)交叉比對**——Run B 完成後應檢查已核准藥物標的與本卡 red_sea/emerging 象限的一致性,見上方 feedback_loops。

---

Files / 檔案:本卡(`B_draft_AD_pathogenesis_pathway_v2.md`)整合自 Batch 0–5(`batch0_config.*` ~ `batch5_ranking.*`)+ Batch 6(`batch6_screening_results.md` ~ `batch6_mechanism_map.*`)全部產出。
