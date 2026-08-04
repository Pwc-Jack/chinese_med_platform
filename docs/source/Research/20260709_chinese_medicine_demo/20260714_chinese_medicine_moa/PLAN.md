# Task B 六味藥完整化 — 執行計畫書

> **Session**: `20260714_taskB_herbs_moa`
> **建立日**: 2026-07-14
> **狀態**: ✅ 已完成(見 `FINAL_taskB_v2_report.md`)
> **補記說明**: 本計畫書為事後補寫(2026-07-15),session 本身已於 2026-07-14 執行完畢。內容依 `batch0_session_config.json/.md`、`batch6_recall_comparison.md`、`batch6_mechanism_map.md`、`FINAL_taskB_v2_report.md` 等實際產出回填,如實反映當時的範疇界定與決策,不追加執行後才知道的「事後諸葛」判斷。
> **命名承接**: 檔名格式已由原本沿用 [20260708_baizhi-phellopterin-moa](../20260708_baizhi-phellopterin-moa/) 的 step0–step7,統一改為與同日另兩份 session(`20260714_ad-pathogenesis-batch`、`20260714_ad-moa-batch`)一致的 batch0–batch7 格式(2026-07-15 補記時同步更名)。內容仍是獨立的六味藥文獻回顧管線(標準 `/research` 9 步 pipeline 子集),與該二 session 給前端 pathway-landscape human-in-the-loop 用的交付物性質不同、彼此無關,僅檔名前綴一致。

---

## 0. 這個 Session 為什麼存在

承接 [PLAN_taskAB_execution.md](../PLAN_taskAB_execution.md) 「階段三:B 全五味」與 [TASK_B_remaining4_moa_and_recall.md](../TASK_B_remaining4_moa_and_recall.md)(2026-07-08 產出)。

2026-07-08 當天 Task B 五味藥的完成度並不一致:

| 藥材 | 2026-07-08 深度 | 問題 |
|---|---|---|
| 白芷 | ✅ 完整 pipeline(search→screen→export→fulltext→sota) | 已是 POC 規格,但 fulltext 因 Bash/WebFetch 網路層暫時受限,實際只做到**摘要深度**,非真全文 |
| 白朮/白芨/白蘞/白茯苓 | 🟡 僅摘要層(PubMed search + 摘要萃取機制句) | 未做 screen/export/fulltext,深度不足以支撐「更優解」與「引用是否真的對題」的查核 |
| 白附子/細辛 | ❌ 未跑 | 依 Word 文件私有配方決策判定「純賦形劑,無藥理活性」,直接排除 |

本 session 的任務是**把這個不一致的完成度拉平**,同時處理一個新發現的疑點:白附子/細辛「純賦形劑」的判定從未被真正查證過,只是沿用文件既有說法。

---

## 1. 研究範疇(六味藥清單 + 目標深度)

| 藥材 | 化合物(PICO Intervention) | 前次深度 | 本次目標 | GT 來源 |
|---|---|---|---|---|
| 白朮 | Atractylenolide III | 摘要層 | 升級→完整 pipeline | Word §2 有列 |
| 白芨 | coelonin / militarine | 摘要層 | 升級→完整 pipeline | Word §2 有列 |
| 白蘞 | gallic acid / catechin / Ampelopsis 萃取(EEAJ) | 摘要層 | 升級→完整 pipeline | Word §2 有列 |
| 白茯苓 | Pachymic acid | 摘要層 | 升級→完整 pipeline | Word §2 有列 |
| 白附子 | 待查(禹白附/关白附兩品種皆查) | 未跑(判定賦形劑) | 重新查證 + 補跑完整 pipeline | Word §2 未列,➕新增探索 |
| 細辛 | 待查(methyleugenol 等已知成分) | 未跑(判定賦形劑) | 重新查證 + 補跑完整 pipeline | Word §2 未列,➕新增探索 |

**白芷不在本次範疇內**——已是完整 pipeline 規格(POC 本身),不重跑;僅在 §5 STAT 收斂假說與 recall 對照中作橫向引用。

## 2. PICO 模板(六味藥共用結構)

| PICO | 填法 |
|---|---|
| Population | Keratinocytes, mast cells, murine AD/inflammatory skin models |
| Intervention | 各藥材的**化合物名**(非藥材名本身)——用藥材名會搜到藥典綜述而非分子機制論文,是 Task B 最容易翻車的點 |
| Comparison | Vehicle / untreated control |
| Outcome | 分子標的 + 方向(抑制/活化)+ 下游路徑 + 影響的 cytokine |
| Setting | In-vitro + in-vivo(mouse) |
| Timeframe | 2010–2026 |

## 3. 三層 MoA 驗證設計(承 PLAN_taskAB_execution.md)

| 層 | 內容 | 本 session 執行範圍 |
|---|---|---|
| 第 1 層 文獻 | search→screen→export→fulltext→sota,機制句逐句從 Results 萃取 | ✅ 六味藥全數執行,52 篇搜到、38 篇機制論文納入、18 篇全文精讀 |
| 第 2 層 資料庫(ChEMBL) | 化合物-靶點結構化活性交叉核對 | ⚠️ **僅對 4 個原有核心化合物**(Atractylenolide III、coelonin、Pachymic acid、gallic acid)執行;白附子/細辛的化合物未納入這一層查核 |
| 第 3 層 docking | 化合物 3D × 靶點蛋白 3D 分子對接 | ❌ 不執行(見 [REPORT_layer3_docking.md](../REPORT_layer3_docking.md),全案唯一狀態是「設計文件,POC 階段不實作」,六味藥與白芷皆未做) |

## 4. Recall 驗證設計

- **Ground truth**:`Mechanism of chronic inflammatory skin diseases.docx §2`,僅涵蓋白朮/白芨/白蘞/白茯苓(共 8 條原子化 claim)。
- **白附子/細辛不適用 recall**:兩者不在 Word §2 原始範圍內,改採「是否應納入配方 documented MoA」的質性立場評估(機制證據 × 毒性證據並陳),而非量化 recall。
- **判定量尺**:✅ 完整命中 / ⚠️ 部分命中(含全文才揭露的跨組織外推等「誠實下修」情形)/ ❌ 未命中。
- **前次基準**:2026-07-08 摘要層 = 75% 嚴格 / 100% 寬鬆(4 味合計)。

## 5. 預期產出

1. `batch0`–`batch6`:六味藥合併的 search→screen→export→fulltext→sota→recall 標準管線產物。
2. `batch6_mechanism_map.md`:含 Layer-2 ChEMBL 交叉核對表。
3. `batch6_sota_review.md`:主題式綜述,含「STAT 家族跨藥材收斂假說」(白芷起點,本次驗證是否擴展到第 3 味)。
4. `paper_outline.md`:六味合一版論文大綱。
5. `batch7_per_herb_outlines/`:七篇單味藥論文大綱(六味新跑 + 白芷一篇,白芷該篇明確排除引用 `20260708_baizhi-phellopterin-moa/` 內部原始檔案,定位為引用稽核而非重跑)。
6. `FINAL_taskB_v2_report.md`:結案報告,取代/補充 `../TASK_B_remaining4_moa_and_recall.md` 的摘要層版本。

## 6. 風險與緩解

| 風險 | 影響 | 緩解 |
|---|---|---|
| WebFetch 對長全文做「摘要化」(這正是白芷 POC 當時受限的原因) | 機制表細節(如 GT-white茯苓的心肌 vs. 皮膚模型差異)會被摘要層蓋掉 | 高分文獻務必確認走 PDF fallback,拿到真全文 Results;18 篇全文皆存檔於 `batch5_full_text/` 可回查 |
| 白附子/細辛的「純賦形劑」判定若真的重新查證後仍找不到文獻 | 白做工 | 先花小成本重新查證(WebSearch),確認兩者皆有真實文獻後才啟動完整 pipeline,避免對真正的賦形劑做無意義的深度萃取 |
| 中藥天然物在 ChEMBL 覆蓋率低,Layer-2 可能查無結果 | 誤以為 pipeline 失敗 | 誠實回報 0/4 curated mechanism 紀錄為「資料庫覆蓋稀疏」而非「機制不成立」,不強行湊配佐證(見 `batch6_mechanism_map.md` Layer-2 誠實結論) |
| 白附子/细辛涉及真實毒性(烏頭鹼、safrole、馬兜鈴酸類似物) | 若只呈現正面機制,報告會誤導安全性判斷 | 毒性證據與機制證據並陳,明確標註「納入判斷需專業(藥師/毒理)複核」,非僅憑 pipeline 產出下定論 |

## 7. 完成狀態(2026-07-14 結案)

- [x] 白朮/白芨/白蘞/白茯苓 升級為完整 pipeline;嚴格 recall 75%→87.5%(8 條中 1 條由 ⚠️→✅、1 條 ⚠️→✅、1 條誠實下修 ✅→⚠️,淨 +1)
- [x] 白附子/細辛 重新查證,推翻「純賦形劑」判定;白附子**不建議**列入 documented MoA(品種身分問題 + 促發炎方向 + 心臟毒性),細辛**有條件納入**(唯一直接 AD 動物模型證據,但需毒性揭露)
- [x] Layer-2 ChEMBL 交叉核對(僅原 4 化合物,2 條有效佐證)
- [x] STAT 家族跨藥材收斂假說由白芷+白朮兩味擴展到白蘞第 3 味(Ampelopsis 萃取抑 STAT3 + gallic acid 上調 SOCS3)
- [ ] Layer-3 docking:未執行,設計文件保留供未來啟用
- [ ] 白芷原始 GT 種子論文(ChenEtAl2022、LeeEtAl2012)補真全文:仍停留在摘要深度,本 session 未觸碰(明確排除範圍)
- [ ] 白附子/細辛的化合物 Layer-2 ChEMBL 交叉核對:未執行

---
Files: `PLAN.md`(本檔)| 上游:`../PLAN_taskAB_execution.md`、`../TASK_B_remaining4_moa_and_recall.md` | 下游:`batch0_session_config.md/.json`、`FINAL_taskB_v2_report.md`
