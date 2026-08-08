---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 5 — Gap 分析"
date: "2026-07-10"
step: "5_p (gap analysis)"
基礎: "Batch 1-5 整合 + 既有 step6 文獻機轉表"
---

# Batch 5 — 痤瘡 Gap 分析(landscape 前半收尾)

> **執行日**: 2026-07-10
> **定位**: 對應 README Step 1 Go/No-Go — 靶點是否與疾病相關、可調控、有合理安全窗 + 競品差異化
> **輸入**: 六維 ranking 三榜(`step5_p_pathway_ranking.md`)+ 既有文獻機轉表(`step6_mechanism_table_and_recall.md`)

---

## 一、最終答覆原始問題

| 問題 | 結論 |
|---|---|
| 痤瘡有哪些 pathway? | ✅ 四軸覆蓋:①皮脂/雄激素+脂質、②角化、③微生物、④發炎。10 條 KEGG 通路 + Reactome 角化 129 基因 + 1593 OT 靶點。 |
| 能搜資料庫? | ✅ 6 個:Open Targets, KEGG, Reactome, STRING, GWAS Catalog, ChEMBL。全部 data/ 可重跑。 |
| 能搜專利? | 🟡 ChEMBL 藥物數作擁擠度代理;真專利數需 The Lens token(未申請)。 |
| 能 ranking? | ✅ 六維 + 三榜。D1 用 genetic 分項(本病關鍵)。 |

---

## 二、四種 GAP(按可行動性排序)

### GAP_001 — 🟢 遺傳白地三冠王:TGFB2 / FST(first-mover)

三榜(綜合/驗證/白地)皆 top3,三個獨立來源(OT genetic + GWAS + STRING)反覆指向:

| 靶點 | D1因果 | GWAS | 為何是 gap | 風險 |
|---|---|---|---|---|
| **FST** (follistatin) | 0.86 | p=2e-15(全庫最強) | 遺傳最硬 + 零痤瘡藥 + 調控 TGF-β/activin 連結皮脂↔Th17 | 機制間接,需驗證因果方向 |
| **TGFB2** | 0.76 | p=1e-11 | 遺傳強 + 零藥 + Word 只提 TGF-β 未指亞型 | TGF-β 多效性,調控難 |
| **SEMA4B** | 0.92 | p=6e-15 | 遺傳最強但機制未描述 | 純 whitespace,機制風險最高 |
| **WNT10A / OVOL1** | 0.84 | p=2e-12 | 角化軸 + GWAS + Reactome 交集 | 角化調控,成藥性未知 |

> **最強單一機會 = FST**:遺傳全庫最強 + 零藥 + 橋接皮脂/免疫兩軸。建議:先做 target validation(孟德爾隨機化 + 痤瘡病灶皮脂腺單細胞表現),對應既有 [target-validation-efficacy session](../../20260624_target-validation-efficacy/)。

### GAP_002 — 🟠 機制白地:免疫軸網路核心但零藥(需新 modality)

| 靶點 | 白地分 | STRING | 判斷 |
|---|---|---|---|
| **RELA (NF-κB)** | 0.606 | deg17 | ⭐ 唯一 GWAS↔免疫橋接 + 零藥;上游發炎總開關 |
| **STAT3** | 0.585 | deg25 | Th17 樞紐 + 零藥;連 IL-6→Th17,呼應既有 TYK2 beyond-scope |
| **TNF** | 0.593 | deg26 | 網路核心 + 痤瘡零藥(他病生物製劑可 repurpose) |
| **NLRP3** | 0.422 | deg14 | inflammasome→IL-1β;既有 C+1 最有價值 beyond-scope |

> 這批機制硬(既有機轉表全命中)、競爭少,但 **D3=0.2 難用傳統小分子/抗體打** → 這是下一個 gap 的根源。

### GAP_003 — ⚪ 免疫軸的「modality 鴻溝」(最根源,對接專案資產)

- **痤瘡未滿足需求不是「找靶」,是「找 modality」**:免疫軸(IL-1β/NLRP3/STAT3/RELA)機制上是網路核心(Batch 3 STRING 證),競品上是白地(Batch 4 證,④發炎軸無標靶藥),但**可成藥性 D3=0.2** —— 傳統 modality 打不動細胞內轉錄因子(STAT3/RELA)或需精準局部抑制(NLRP3/IL-1β)。
- **D3↔D6 反相關**(Batch 4 核心發現):可成藥的都擁擠,白地的都難成藥。
- ⭐ **與專案外泌體/局部遞送資產最契合**:免疫軸靶點多為**局部發炎、D5 安全佳(OT safety=0)**,特別適合:
  - **外泌體遞送 siRNA/ASO** 打細胞內 STAT3/RELA(繞過「不可成藥」)
  - **局部 NLRP3/IL-1β 抑制** 避開全身免疫抑制風險
  - 別人卡在「免疫軸無傳統藥」,非傳統 modality 是繞過鴻溝的路(與 AD FLG 屏障軸 gap 同構)。

### GAP_004 — 方法/資料 gap(本次分析限制)

| 缺口 | 影響 | 補法 |
|---|---|---|
| 真專利數未抓 | D6 只有 ChEMBL 代理 | The Lens token |
| ChEMBL 藥物數為全適應症 | D6 對痤瘡是保守上界 | 交叉 KEGG 官方痤瘡藥清單(已做) |
| 單細胞表現未納入 | 不知靶點在痤瘡病灶哪種細胞 | CELLxGENE / 痤瘡皮脂腺 atlas |
| ②角化軸成藥性未評 | OVOL1/WNT10A 的 D3 未知 | 補 tractability 查詢 |
| WikiPathways 失效 | pathway 來源少一 | GMP 離線檔補 |

---

## 三、若繼續做研究,三條路線(對接 pipeline)

| 路線 | 起手 | 適合 |
|---|---|---|
| **A. 驗證遺傳白地 FST/TGFB2** | 開 `/research`:FST in acne pathogenesis | 想找 novel 但有遺傳背書的靶點 |
| **B. 免疫軸 × 外泌體遞送**(最推薦) | 接專案外泌體模組 + STAT3/NLRP3 局部抑制 | 發揮專案差異化資產,吃 D6 白地+D5 安全 |
| **C. 免疫軸機制深化**(第 6–10 步) | 深化既有機轉表:抓全文補 GT-C1/C8 + NLRP3 軸 | 把 landscape 選出的軸變成 PMID 機轉圖 |

> **與整體 10 步驟的接口**:landscape(第 1–5 步)已完成,選出**免疫軸(④)+ 遺傳白地(FST/TGFB2)** 為深挖對象。**第 6–10 步(_r_ 軌)** 即針對此:既有 `step6_mechanism_table_and_recall.md` 已建免疫軸機轉表(recall 75%),下一步抓全文補足 + 深化 NLRP3。

---

## 四、landscape 前半交付物清單(_p_ 軌)

| 檔案 | 內容 |
|---|---|
| `PLAN.md` | 執行計畫書(10 步驟對齊) |
| `step1_p_opentargets_skeleton.md` | 1593 靶點 top40 + 四軸分類 + §2 荷爾蒙軸驗證 |
| `step2_p_pathway_layer.md` | 10 pathway 兩層 + 雙軌排序 + 免疫軸 genetic=0 發現 |
| `step3_p_evidence.md` | Reactome 角化 + STRING 中心性 + GWAS;三來源收斂 |
| `step4_p_competitive.md` | D3/D5/D6 + D3↔D6 反相關(modality gap) |
| `step5_p_pathway_ranking.md` | **六維 ranking 三榜** ⭐ |
| `step5_p_knowledge_graph.canvas` | **Obsidian Canvas 知識圖譜** ⭐ |
| `step5_p_gap_analysis.md` | 本檔 |
| `data/*.json` | 全部原始資料(可重跑) |

> **可複現**:依序 OT GraphQL → KEGG/Reactome REST → STRING/GWAS → ChEMBL → ranking_final.json 權重重算,可完整重建。

---

## 五、一句話總結
**痤瘡 landscape 揭露:最佳新藥機會不在可成藥的荷爾蒙紅海,而在兩處 gap —— 遺傳白地(FST/TGFB2,三榜三冠,可直接 target validation)與免疫軸 modality gap(STAT3/RELA/NLRP3 機制核心、零藥、難成藥,正是外泌體/局部遞送的用武之地)。** 這與痤瘡「荷爾蒙驅動疾病、免疫軸靠文獻承擔」的本質完全一致,也是本病與乾癬(免疫驅動、OT 直接吐靶)最大的策略差異。
