---
session_id: "20260714_taskB_herbs_moa"
batch: 0
date: "2026-07-14"
status: "complete"
---

# Batch 0 — Config:Task B 六味藥完整化

> 承接 [PLAN_taskAB_execution.md](../PLAN_taskAB_execution.md) 階段三 Task B。
> 命名承接:檔名格式已由原本沿用 [20260708_baizhi-phellopterin-moa](../20260708_baizhi-phellopterin-moa/) 的 step0–step6,統一改為與同日另兩份 session(`20260714_ad-pathogenesis-batch`、`20260714_ad-moa-batch`)一致的 batch0-batch7 格式(2026-07-15 補記時同步更名);內容仍是給前端 human-in-the-loop 用的不同交付物之外、獨立的六味藥文獻回顧管線,與該二 session 無關,僅檔名前綴一致。

## 這個 Session 要做什麼

Task B 原訂五味藥(白芷/白朮/白芨/白蘞/白茯苓),2026-07-08 只有白芷跑完整 pipeline(44%/78% recall);其餘四味僅摘要層(75% recall,合併計算)。另外白附子/細辛當時被判定「純賦形劑」未跑。

本次:
1. **白朮/白芨/白蘞/白茯苓**:升級到白芷同等深度的完整 pipeline(search→screen→export→fulltext→sota),把之前 12 條 ⚠️ 部分命中盡量轉 ✅
2. **白附子/細辛**:重新查證後確認「純賦形劑」站不住腳(兩者皆有真實抗發炎機制文獻,細辛甚至有直接 AD 動物模型證據),補做完整 pipeline

白芷已完成,不重跑。

## 六味藥清單

| 藥材 | 化合物(PICO Intervention) | 之前深度 | GT 來源 |
|---|---|---|---|
| 白朮 | Atractylenolide III | 摘要層 | Word §2 有列 |
| 白芨 | coelonin / militarine | 摘要層 | Word §2 有列 |
| 白蘞 | gallic acid / catechin / Ampelopsis 萃取(EEAJ) | 摘要層 | Word §2 有列 |
| 白茯苓 | Pachymic acid | 摘要層 | Word §2 有列 |
| 白附子 | 待查(禹白附/关白附兩品種皆查) | 未跑(誤判) | Word §2 未列,本次為➕新增探索 |
| 細辛 | 待查(methyleugenol 等已知成分) | 未跑(誤判) | Word §2 未列,本次為➕新增探索 |

## 白附子/細辛重新查證結果(2026-07-14)

**結論:「純賦形劑,無藥理活性」不成立**。

- **白附子**:藥典正式標準是禹白附(Typhonium giganteum),歷史上关白附(Aconitum coreanum)亦稱白附子但已非現行標準品種,本次兩者皆查。禹白附有一般性抗發炎/鎮痛證據(PMID 30204379),但其凝集素成分在巨噬細胞中反而促發炎(PMC5618208)——方向不單純。关白附的多醣 KMPS-2E 有明確抗發炎機制(PMID 24927178:抑制 LPS 誘導 TNF-α/IL-1β/IL-6/iNOS)。**兩者皆無 AD/角質細胞特異性文獻**。
- **細辛**:有真實 AD 相關證據——與桔梗、肉桂複方外用萃取物顯著降低 AD 動物模型皮膚炎評分、肥大細胞浸潤、IgE、IL-4、IL-17、TSLP(PMC11117881,2024)。但這是**複方**證據,非細辛單獨。

**⚠️ 毒性但書(必須保留,不可只呈現正面機制)**:白附子含烏頭鹼類(心臟/神經毒性)或凝集素刺激性毒性,需炮製;細辛含 safrole(肝毒性/致癌性,PMID 19657200)與部分批次檢出馬兜鈴酸類似物,傳統劑量上限「不過錢」。低劑量使用很可能是毒性考量,不代表藥效不重要,也不代表可以放心提高劑量。

## PICO 模板(六味藥共用結構,Intervention 各自代入化合物)

| PICO | 填法 |
|---|---|
| Population | Keratinocytes, mast cells, murine AD/inflammatory skin models |
| Intervention | 各藥材的**化合物名**(非藥材名本身)——這是 Task B 方法論的關鍵,用藥材名會搜到藥典綜述而非分子機制論文 |
| Comparison | Vehicle / untreated control |
| Outcome | 分子標的 + 方向(抑制/活化)+ 下游路徑 + 影響的 cytokine |
| Setting | In-vitro + in-vivo(mouse) |
| Timeframe | 2010–2026 |

## 下一步

Batch 1–2:對六味藥分別搜尋機制文獻(比照白芷 5 條 query 的設計邏輯)。
