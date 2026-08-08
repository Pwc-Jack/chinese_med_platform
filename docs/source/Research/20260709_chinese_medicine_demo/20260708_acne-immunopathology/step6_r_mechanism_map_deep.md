---
session_id: "20260708c"
track: "_r_ (research/mechanism 半)"
step: "6-10 深化 (mechanism-mapper pathogenesis mode)"
date: "2026-07-10"
basis: "既有 step6_mechanism_table_and_recall.md (recall 75%) + landscape 第5步選出的深挖軸"
ground_truth: "Mechanism of chronic inflammatory skin diseases.docx §1 Acne"
---

# 第 6–10 步 — 痤瘡細胞×cytokine 深化機轉表(mechanism-mapper pathogenesis mode)

> **這不是重跑,是深化**。既有 [`step6_mechanism_table_and_recall.md`](step6_mechanism_table_and_recall.md) 已建痤瘡免疫軸機轉表(recall 嚴格75%/寬鬆100%、零漏)。本次針對 landscape(第 1–5 步)選出的深挖對象(免疫軸 ④ + NLRP3 + whitespace)做三件事:
> 1. **補全 2 條 abstract-only 缺口**(GT-C1 CD8+/CD4+ 分布、GT-C8 mast cell/macrophage 細節)— 抓 Jin2023 PMC 全文
> 2. **升級 beyond-scope C+1**(NLRP3 inflammasome)從 abstract-only → **全文確認 + 原始機轉論文**
> 3. **新增 whitespace search 的機轉論文**(TREM2 macrophage、TRPV3-TLR2、IL-17/FOXP3)

---

## 第 6 步 — PICO(沿用既有 step0,Outcome 鎖細胞×cytokine)

- **Population** = 病灶皮膚 pilosebaceous unit 細胞:sebocyte、keratinocyte、CD4+ Th1/Th17、CD8+ T、monocyte/macrophage、mast cell(細胞,非病人 ✓)
- **Intervention** = C. acnes 觸發的先天(TLR-2/4)+ 適應(Th1/Th17)發炎訊號
- **Comparison** = non-lesional / early vs late lesion
- **Outcome** = 哪種細胞、被誰誘導、分泌哪些 cytokine ✓ 讀起來就是表格四欄

## 第 7–8 步 — search + screen

- whitespace Boolean 查詢(5 軸)→ 45 唯一 PMID → 26 篇痤瘡直接相關 → screen 保留 **8 篇報告 cell-level 機轉**的。
- ⚠️ **screen 剔除**:PMID 38994066(Infliximab-NLRP3)是 **acne inversa (HS/化膿性汗腺炎)**,非 acne vulgaris → 標「跨病外推,不列入痤瘡直接證據」。

---

## 第 9 步 — fulltext:Jin2023 (PMC10773853) 全文萃取

抓到既有機轉表引用的 GT 綜述全文,直接補 2 條 abstract-only 缺口 + 升級 NLRP3:

| 缺口                      | 全文原句(verbatim)                                                                                                                                                            | 判定                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **GT-C1**(CD4+/CD8+ 分布) | *"Th1 and Th17...are the predominant immune cell populations infiltrating the dermal papilla and around the perifollicular regions in early-stage acne."*                 | ⚠️→✅ CD4+ 分布補上;CD8+ basal/spinous 細節全文仍未細列 → 仍標部分 |
| **GT-C8**(mast cell)    | *"CGRP secreted by skin sensory nerve fibers stimulate...release of proinflammatory mediators, such as TNF-α and IL-8, from mast cells."*                                 | ✅ mast cell→TNF-α/IL-8 補上(且揭露 neuro-immune 上游)    |
| **GT-C8**(macrophage)   | *"absorbed squalene inhibits the oxidative killing of C. acnes"*(TREM2+ macrophage 吞噬脂質後)                                                                                 | ✅ macrophage 吞噬氧化脂質補上                             |
| **C+1 升級**(NLRP3)       | *"NLRP3 contributes to the recognition of C. acnes in human monocytes...active caspase-1 and subsequent proteolysis of pro-IL-1β into mature and secreted active IL-1β."* | ✅ **abstract-only → 全文確認**                        |

---

## 第 10 步 — 深化機轉表(細胞 × 誘導者 × cytokine × PMID)

> 相對既有表新增/升級的列標 🆕/⬆;既有已確認的保留。

| 細胞類型                         | 誘導者                               | cytokine / 機轉                                        | 疾病  | PMID                      | 狀態          |
| ---------------------------- | --------------------------------- | ---------------------------------------------------- | --- | ------------------------- | ----------- |
| monocyte                     | C. acnes → TLR-2                  | 產 IL-12 → STAT4 → Th1 IFN-γ                          | 痤瘡  | 38193084                  | 既有          |
| Th1                          | IL-12/STAT4                       | 分泌 IFN-γ                                             | 痤瘡  | 38193084                  | 既有          |
| keratinocyte                 | C. acnes → TLR-2/4                | IL-8, IL-6, IL-1α, TNF-α, GM-CSF, MMP-9              | 痤瘡  | 38193084, 32373312        | 既有          |
| sebocyte                     | (驅動 Th17)                         | 產 IL-6, TGF-β, IL-1β                                 | 痤瘡  | 38193084, 34650562        | 既有          |
| IL-17+ 淋巴細胞 (near PSU)       | sebocyte cytokines                | IL-17(旁分泌)                                           | 痤瘡  | 34650562, 38193084        | 既有          |
| **monocyte/巨噬細胞**            | **C. acnes → NLRP3 inflammasome** | **caspase-1 活化 → pro-IL-1β 切割成熟 → 分泌 IL-1β**         | 痤瘡  | **23884315**, 38193084    | ⬆ 全文確認+原始論文 |
| **CD4+ Th1/Th17**            | —                                 | **浸潤 dermal papilla + perifollicular(early lesion)** | 痤瘡  | 38193084(全文)              | ⬆ GT-C1 補   |
| **mast cell** 🆕             | **CGRP(sensory nerve)**           | **釋放 TNF-α, IL-8**(neuro-immune 上游)                  | 痤瘡  | 38193084(全文)              | 🆕 GT-C8    |
| **TREM2+ macrophage** 🆕     | **human lipids(squalene)**        | 吞噬氧化脂質 → 驅動發炎;squalene 抑制 oxidative killing          | 痤瘡  | **35867799**(Sci Immunol) | 🆕          |
| **keratinocyte/sebocyte** 🆕 | **TRPV3 → 轉錄上調 TLR2**             | 放大 C. acnes 先天發炎                                     | 痤瘡  | **38648901**              | 🆕 上游放大環    |
| **CD4+ T (Th17/Treg)** 🆕    | —                                 | 病灶 **IL-17A↑ 而 FOXP3(Treg)↓**(組織表現失衡)                | 痤瘡  | **32413182**              | 🆕 GT-C5 佐證 |

---

## 更優解 / beyond-scope 發現(升級版)

| #          | 發現                                                                       | 類型            | 證據                                         | 相對 Word §1                                           |
| ---------- | ------------------------------------------------------------------------ | ------------- | ------------------------------------------ | ---------------------------------------------------- |
| **C+1 ⬆**  | **P. acnes → NLRP3 inflammasome → caspase-1 → 成熟 IL-1β**(human monocyte) | 全文確認 + 原始論文   | 23884315 (J Invest Dermatol) + 38193084 全文 | Word 提 IL-1β 但未提 NLRP3/caspase-1 成熟機轉 —— **這條鏈現在完整** |
| **C+5 🆕** | **TREM2+ macrophage 被脂質誘導驅動發炎;squalene 抑制殺菌**                            | 範式級(2022 單細胞) | 35867799 (Sci Immunol)                     | Word 未提 macrophage 亞型;連結①脂質軸↔④發炎軸                    |
| **C+6 🆕** | **neuro-immune 軸:CGRP → mast cell → TNF-α/IL-8**                         | 新軸            | 38193084 全文                                | Word 未提神經-發炎軸,是痤瘡「壓力惡化」的機制候選                         |
| **C+7 🆕** | **TRPV3 → 轉錄上調 TLR2 → 放大先天發炎**                                           | 上游放大環         | 38648901 (2024)                            | Word 講 TLR2 但未講其上游放大子                                |
| C+2        | MMP1/13/8 家族(Word 僅 MMP-9)                                               | 更完整           | landscape Batch 1                          | 既有                                                   |
| C+3        | TYK2 抑制(連 JAK-STAT 到痤瘡)                                                  | 更新            | 34719635                                   | 既有                                                   |
| C+4        | 生物製劑在痤瘡定位                                                                | 更新            | 40474034                                   | 既有                                                   |

> **最有價值 = C+5 TREM2 macrophage**:2022 Sci Immunol 單細胞研究,把①脂質軸(squalene)與④發炎軸用一個 macrophage 亞型接起來 —— 這正是 landscape Batch 3-4 指出的「①↔④軸如何連動」的機制答案,且是 Word §1 完全沒有的範式級發現。

---

## 更新後 Recall(對 Word §1 GT)

| GT# | Claim | 原判定 | 深化後 | 補強來源 |
|---|---|---|---|---|
| GT-C1 | 表皮 CD8+/CD4+ 分布 | ⚠️ 部分 | ⚠️→🟡 部分(CD4+ perifollicular 補;CD8+ basal 仍缺) | 38193084 全文 |
| GT-C2 | Th1/IFN-γ/IL-12 | ✅ | ✅ | — |
| GT-C3 | TLR-2→IL-12→STAT4→IFN-γ | ✅ | ✅ | — |
| GT-C4 | TLR-2 升 IL-8/IL-12 | ✅ | ✅(+TRPV3 放大子) | 38648901 |
| GT-C5 | IL-17+ 近 PSU | ✅ | ✅(+IL-17A/FOXP3 失衡佐證) | 32413182 |
| GT-C6 | 皮脂細胞 IL-6/TGF-β/IL-1β→Th17 | ✅ | ✅ | — |
| GT-C7 | keratinocyte TLR→發炎介質 | ✅ | ✅ | — |
| GT-C8 | APC/mast/macrophage 細節 | ⚠️ 部分 | ⚠️→✅ 完整(mast→TNF/IL-8;TREM2 macrophage) | 38193084 全文 + 35867799 |

**深化後 Recall(嚴格)= 7/8 = 87.5%**(GT-C8 由部分→完整;僅 GT-C1 CD8+ 空間分布仍部分)| **寬鬆 = 8/8 = 100%,零漏**
> 相比既有 75%,補全文後升到 87.5%。唯一未完全命中的 GT-C1(CD8+ 在 basal/spinous 的精確定位)需原始 IHC 論文,綜述全文未細列 → 誠實標 ⚠。

---

## 第 6–10 步小結

| 項目 | 結果 |
|---|---|
| landscape → mechanism 交接 | ✅ 免疫軸(④)+ NLRP3 深挖對象由 landscape 第5步選出,本步深化 |
| abstract-only 缺口 | ✅ GT-C8 補全(mast/macrophage);GT-C1 部分補(CD4+) |
| NLRP3 軸 | ⬆ abstract-only → 全文確認 + 原始論文 23884315 |
| 新機轉(whitespace) | 🆕 TREM2 macrophage、CGRP-mast、TRPV3-TLR2、IL-17/FOXP3 |
| Recall | 75% → **87.5%**(嚴格),寬鬆 100% 零漏 |
| 範式級發現 | ⭐ TREM2 macrophage(①脂質↔④發炎 連動,35867799) |

## 全流程收尾 — 10 步驟完成

| 半 | 步驟 | 狀態 | 主交付 |
|---|---|---|---|
| **_p_ landscape** | 1–5 | ✅ | 六維 ranking 三榜 + Canvas + gap(免疫軸 modality gap) |
| **_r_ mechanism** | 6–10 | ✅ | 深化細胞×cytokine 機轉表(recall 87.5%)+ 4 條新機轉 |

**兩半互證**:landscape(資料庫)證明痤瘡免疫軸「機制核心但遺傳/藥物弱」→ 只能文獻承擔;mechanism(文獻)兌現了這條軸的 PMID 機轉圖,並補上 landscape 無法給的細胞級細節(NLRP3、TREM2、neuro-immune)。這正是 mechanism-mapper「pathogenesis 先於 MoA、資料庫選深度、文獻建機制」設計的完整落地。

*來源:PubMed E-utilities(whitespace search 45 PMID)+ Jin2023 PMC10773853 全文 + 原始機轉論文 23884315/35867799/38648901/32413182。全存 data/。*
