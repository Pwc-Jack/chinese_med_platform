---
session_id: "20260708c"
topic: "Immunopathology of acne — Task A A-Acne"
disease_id: "MONDO_0011438"
date: "2026-07-08"
step: "0 (Open Targets 廣度入口)"
ground_truth: "Mechanism of chronic inflammatory skin diseases.docx §1 Acne"
---

# A-Acne Step 0 — Open Targets 廣度掃描(痤瘡)

> 疾病錨點: **MONDO_0011438** (acne) | 關聯靶點總數: **1593**
> 來源: Open Targets Platform GraphQL v4,top 35 靶點

## 關鍵發現:Open Targets 的痤瘡地圖是「荷爾蒙/皮脂」導向,不是「免疫/cytokine」導向

痤瘡 top 靶點清一色是**荷爾蒙受體與基質酶**:AR(androgen receptor)、RARA/B/G(維甲酸受體)、ESR1(雌激素)、PGR(黃體素)、MMP1/7/8/13(基質金屬蛋白酶)。這反映痤瘡的**藥物地圖**(retinoids、抗雄激素)與**遺傳關聯**(MMP、follistatin),而**不是 Word §1 講的免疫機轉**(Th1/Th17、C. acnes/TLR-2、IL-12、IL-17、IL-1β)。

> **這是一個對 Task A 有意義的方法論發現**:Open Targets 是**靶點/藥物中心**的資料庫。對「藥物是荷爾蒙類」的疾病(痤瘡),它的高分靶點不會是免疫 cytokine。因此 **A-Acne 的紅海組不能靠 Open Targets 排序取得,必須由文獻軌道承擔**——這與 A-PsO(乾癬藥就是 IL-23/IL-17 生物製劑,Open Targets 直接吐出免疫軸)恰成對比。
>
> 對照 [A-PsO](../20260708_psoriasis-immunopathology/step0_opentargets_landscape.md):乾癬 Open Targets 精準命中 IL-23/IL-17 免疫軸;痤瘡則命中荷爾蒙軸。**Open Targets 漏斗入口對免疫驅動+已有生物製劑的疾病最有效,對荷爾蒙驅動疾病則需文獻補位。**

## 深探對象選擇(紅海組改由 Word §1 + 文獻定義)

### 🔴 紅海組(測目標 2:對得上 Word §1 acne)
Word §1 痤瘡的免疫機轉軸(非來自 Open Targets 排序,而是疾病免疫學共識):

| 軸 | 標的 cytokine/機制 | Word §1 依據 |
|---|---|---|
| Th1 軸 | IL-12 → STAT4 → IFN-γ(C. acnes 經 TLR-2 誘導單核球產 IL-12) | Word「Th1 effector IFN-γ、T-bet、IL-12」 |
| Th17 軸 | 皮脂細胞經 IL-6/TGF-β/IL-1β 驅動 Th17;IL-17⁺ 細胞近 PSU | Word「sebocytes drive Th17 via IL-6/TGF-β/IL-1β」 |
| 先天免疫 | C. acnes 活化 TLR-2/TLR-4 → keratinocyte 產 IL-8/IL-6/IL-1α/TNF-α/GM-CSF/MMP-9 | Word「TLR-2/4 → 發炎介質」 |

### 🟢 白地/佐證組(Open Targets 有據的痤瘡靶點)
Open Targets 高分且遺傳有據,Word §1 未強調,可能是更優解:

| 靶點 | 遺傳 | 為何列入 |
|---|---|---|
| **MMP1/13/8** | — | Open Targets 痤瘡最高分;Word 僅提 MMP-9,MMP 家族其餘未談 |
| **FST (follistatin)** | 0.656 | 遺傳有據,調控 TGF-β/activin,Word 未提 |
| **TGFB2** | 0.557 | TGF-β 家族,與 Th17 分化+皮脂相關,Word 提 TGF-β 但未指亞型 |
| **AR (androgen receptor)** | — | 皮脂生成上游驅動,連結荷爾蒙↔發炎,Word §1 未納入 |

## 下一步

Step 1 — init:PICO 鎖痤瘡病灶細胞×cytokine。因 Open Targets 不供免疫軸,**Q3 機制查詢要特別強**(Th1/Th17、C. acnes/TLR-2、sebocyte cytokine),文獻軌道承擔紅海重建。
