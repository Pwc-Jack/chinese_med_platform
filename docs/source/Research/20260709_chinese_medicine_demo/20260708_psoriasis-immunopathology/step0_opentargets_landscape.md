---
session_id: "20260708b"
topic: "Immunopathology of psoriasis — Task A A-PsO"
disease_id: "MONDO_0005083"
date: "2026-07-08"
step: "0 (Open Targets 廣度入口)"
role: "階段二 Task A 第一病;產出乾癬紅海/白地深探對象"
ground_truth: "Mechanism of chronic inflammatory skin diseases.docx §1 Psoriasis"
---

# A-PsO Step 0 — Open Targets 廣度掃描(乾癬)

> 疾病錨點: **MONDO_0005083** (psoriasis) | 關聯靶點總數: **7146**
> 來源: Open Targets Platform GraphQL v4,top 40 靶點(overallScore 排序)
> 目的: 從 7146 靶點科學選出深探對象——**紅海組測 recall,白地組測更優解**

## Top 靶點速覽(overallScore + 遺傳分數)

IL-23/IL-17 軸與 TNF 軸如預期霸榜,證明它們是 Word §1 乾癬列講的主流機轉(紅海);高遺傳但機制敘述少的靶點浮現為白地候選。

| 軸 | 靶點 | Score | 遺傳 | 是否 Word §1 乾癬列主流 |
|---|---|---|---|---|
| IL-23/IL-17 | IL12B, IL23A, IL23R, IL12A | 0.57–0.80 | 高(0.4–0.97) | ✅ Word 核心(IL-23 軸) |
| IL-23/IL-17 | IL17A, IL17RA, IL17F | 0.60–0.68 | 中 | ✅ Word 核心(IL-17 軸) |
| JAK-STAT | TYK2 | 0.745 | 0.936 | ✅(Word 提 IL-23→IL-17 下游訊號) |
| TNF | TNF, TNFAIP3, NFKBIA | 0.53–0.64 | 中高 | ✅ Word 提 TNF-α |
| 上游調控 | CARD14, IL36RN, TRAF3IP2 | 0.67–0.83 | 極高(0.89–0.94) | 🟡 部分(CARD14 遺傳龍頭,Word 未深談) |

## 深探對象選擇

### 🔴 紅海組(測目標 2:對得上 Word §1)
深探這些的機轉,應與 Word §1 乾癬列逐條對得上:

| 靶點 | 選入理由 |
|---|---|
| **IL23A / IL12B** | IL-23 軸核心;Word「IL-23(p19+p40)是 IL-17⁺ T 細胞最重要刺激者」 |
| **IL17A** | IL-17 軸效應細胞激素;Word「IL-17⁺ T 細胞(Th17/Tc17)中央機制」 |
| **TYK2** | IL-23 下游訊號;現代乾癬藥靶(deucravacitinib) |

### 🟢 白地組(測目標 3:找更優解)
高遺傳但 Word §1 未深談,深探可能挖出 Word 沒寫的機轉:

| 靶點 | 遺傳 | 為何是白地 |
|---|---|---|
| **CARD14** | 0.922 | 乾癬遺傳龍頭(caspase recruitment domain);上游角質細胞 NF-κB 活化,Word §1 未提 |
| **IL36RN** | 0.895 | IL-36 軸(膿疱型乾癬關鍵);Word §1 完全未涵蓋 IL-36 軸 |
| **TRAF3IP2 (Act1)** | 0.937 | IL-17 訊號接頭蛋白;遺傳極強但機制敘述少 |

## 下一步

Step 1 — init:PICO 鎖乾癬病灶細胞×cytokine(Population=細胞非病人)。
5 條 query 的 Q3(機制)指向紅海軸的細胞來源;另設 query 掃白地軸(CARD14/IL-36)。
